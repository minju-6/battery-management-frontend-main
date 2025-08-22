import React, {ChangeEvent, useEffect, useState} from 'react';
import dayjs from "dayjs";
import {SubmitHandler, useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import CaptionMsg from "@/components/batteryGroup/sidebar/CaptionMsg";
import FormLabel from "@/components/util/FormLabel";
import ModalBottom from "@/components/modal/ModalBottom";
import {notification} from "@/components/util/notification";
import useUpdateBatteryGroup from "@/components/hooks/useUpdateBatteryGroup";
import useBatteryGroupListFetch from "@/components/hooks/useBatteryGroupListFetch";
import {z} from "zod";
import useBatteryModelList from "@/components/hooks/useBatteryModel";

const schema = z.object({
    zone: z.string().min(1, {message: '설치 장소 입력은 필수입니다.'}),
    modelName: z.string().min(1, {message: '배터리 품명은 필수입니다.'}),
    installDate: z.string().default(dayjs().format('YYYY-MM-DD')).optional(),
    tempLow: z.number({invalid_type_error: '필수 입력'}).optional(),
    tempHigh: z.number({invalid_type_error: '필수 입력'}).optional(),
    currentLow: z.number({invalid_type_error: '필수 입력'}).optional(),
    currentHigh: z.number({invalid_type_error: '필수 입력'}).optional(),
    voltageLow: z.number({invalid_type_error: '필수 입력'}).optional(),
    voltageHigh: z.number({invalid_type_error: '필수 입력'}).optional(),
    impedanceThreshold: z.number({invalid_type_error: '필수 입력'}).optional(),
}).refine(
    (data) => !data.tempLow || !data.tempHigh || data.tempLow <= data.tempHigh,
    {
        message: "최저값이 최고값을 초과할 수 없습니다.",
        path: ["tempLow"]
    }
).refine(
    (data) => !data.currentLow || !data.currentHigh || data.currentLow <= data.currentHigh,
    {
        message: "최저값이 최고값을 초과할 수 없습니다.",
        path: ["currentLow"]
    }
).refine(
    (data) => !data.voltageLow || !data.voltageHigh || data.voltageLow <= data.voltageHigh,
    {
        message: "최저값이 최고값을 초과할 수 없습니다.",
        path: ["voltageLow"]
    }
);

type BatteryGroup = z.infer<typeof schema>

type props = {
    id: string
    msg: string
    onClose: () => void
}

const UpdateBatteryGroupForm = ({id, msg, onClose}: props) => {
    const updateBatteryGroup = useUpdateBatteryGroup(id);
    const [selectedModel, setSelectedModel] = useState('');
    const [isAddModel, setIsAddModel] = useState(false)
    const [existingModel, setExistingModel] = useState(false)
    const {data: batteryGroup} = useBatteryGroupListFetch();
    const {data: batteryModel} = useBatteryModelList(selectedModel);
    const {register, formState: {errors}, handleSubmit, setValue} = useForm<BatteryGroup>({
        resolver: zodResolver(schema),
    });
    const selectedZone = batteryGroup.body.find((zone:any) => zone.id === Number(id))
    const defaultZone = selectedZone?.name
    const defaultModel = selectedZone?.batteryModel

    const handleInputModel = (e: ChangeEvent<HTMLInputElement>) => {
        const inputModelName = e.target.value
        setSelectedModel(inputModelName)

        if (inputModelName === defaultModel.modelName) {
            setIsAddModel(false);
            setExistingModel(true);
        }
    }

    useEffect(() => {
        setExistingModel(true)
        setSelectedModel(defaultModel.modelName)
    }, [defaultModel]);

    const handleSelectModel = () => {
        setExistingModel(false)
        setIsAddModel(false)
    }

    const onSubmit: SubmitHandler<BatteryGroup> = (data) => {
        updateBatteryGroup.mutate({
            name: data.zone,
            modelName: batteryModel ? batteryModel.modelName : data.modelName,
            tempLow: batteryModel ? batteryModel.tempLow : data.tempLow,
            tempHigh: batteryModel ? batteryModel.tempHigh : data.tempHigh,
            currentLow: batteryModel ? batteryModel.currentLow : data.currentLow,
            currentHigh: batteryModel ? batteryModel.currentHigh : data.currentHigh,
            voltageLow: batteryModel ? batteryModel.voltageLow : data.voltageLow,
            voltageHigh: batteryModel ? batteryModel.voltageHigh : data.voltageHigh,
            impedanceThreshold: batteryModel ? batteryModel.impedanceThreshold : data.impedanceThreshold
        }, {
            onSuccess: () => {
                notification("수정을 완료하였습니다.", "success");
                onClose()
            },
            onError: () => {
                notification('수정에 실패하였습니다,', 'error')
                onClose()
            }
        });
    };

    return (
        <>
            <div className="modal-body">
                <CaptionMsg
                    cName="p-5 bg-secondary-100 text-md text-primary w-full rounded-md"
                    msg={msg}
                />
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="modal-list">
                        <div className="form-group">
                            <FormLabel cName="form-tit" label="설치 장소" htmlFor="zone"/>
                            <div className="form-conts">
                                <input
                                    id="zone"
                                    type="input"
                                    className="input"
                                    defaultValue={defaultZone}
                                    {...register('zone')}
                                />
                            </div>
                            {errors.zone &&
                                <p className="text-red-600 mt-1">{errors.zone.message}</p>}
                        </div>
                        <div className="form-group">
                            <FormLabel cName="form-tit" label="배터리 품명" htmlFor="modelName"/>
                            <div className="form-conts">
                                <input
                                    id="modelName"
                                    type="input"
                                    className="input"
                                    defaultValue={defaultModel.modelName}
                                    onInput={handleInputModel}
                                    {...register('modelName')}
                                />
                            </div>
                            {errors.modelName &&
                                <p className="text-red-600 mt-1">{errors.modelName.message}</p>}
                            {batteryModel && existingModel && defaultModel.modelName != selectedModel && (
                                <p className="text-bold text-blue-700 mt-1">등록된 배터리 정보가 있습니다. 불러오기 버튼을 클릭하세요.</p>
                            )}
                            {defaultModel.modelName !== selectedModel && (
                                <>
                                    {batteryModel ? (
                                        existingModel ? (
                                            <button type="button" className="btn btn-primary" onClick={handleSelectModel}>불러오기</button>
                                        ) : (
                                            <button type="button" className="btn btn-secondary" disabled>선택 완료</button>
                                        )
                                    ) : (
                                        <button type="button" className="btn btn-primary" onClick={() => setIsAddModel(true)}>추가</button>
                                    )}
                                </>
                            )}
                        </div>
                        <div className="form-group">
                        <FormLabel cName="form-tit" label="등록 일자" htmlFor="date"/>
                            <div className="form-conts">
                                <input
                                    id="date"
                                    type="date"
                                    className="input"
                                    defaultValue={dayjs().format('YYYY-MM-DD')}
                                    {...register('installDate')}
                                />
                            </div>
                            {errors.installDate &&
                                <p className="text-red-600 mt-1">{errors.installDate.message}</p>}
                        </div>
                        {isAddModel && (
                            <div className="p-4 bg-gray-100">
                                <div className="mt-4">
                                    <h4 className="text-lg font-bold mb-4">임계값</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="form-group">
                                            <FormLabel cName="form-tit" label="온도 (°C)" htmlFor="tempLow"/>
                                            <div className="form-conts">
                                                <input
                                                    id="tempLow"
                                                    type="number"
                                                    step="0.01"
                                                    className="input w-1/2"
                                                    {...register('tempLow', {valueAsNumber: true})}
                                                />
                                                <input
                                                    id="tempHigh"
                                                    type="number"
                                                    step="0.01"
                                                    className="input w-1/2"
                                                    {...register('tempHigh', {valueAsNumber: true})}
                                                />
                                            </div>
                                            {(errors.tempLow || errors.tempHigh) &&
                                                <p className="text-red-600 mt-1">{errors.tempLow?.message || errors.tempHigh?.message}</p>}
                                        </div>
                                        <div className="form-group">
                                            <FormLabel cName="form-tit" label="전류 (A)" htmlFor="currentLow"/>
                                            <div className="form-conts">
                                                <input
                                                    id="currentLow"
                                                    type="number"
                                                    step="0.01"
                                                    className="input w-1/2"
                                                    {...register('currentLow', {valueAsNumber: true})}
                                                />
                                                <input
                                                    id="currentHigh"
                                                    type="number"
                                                    step="0.01"
                                                    className="input w-1/2"
                                                    {...register('currentHigh', {valueAsNumber: true})}
                                                />
                                            </div>
                                            {(errors.currentLow || errors.currentHigh) &&
                                                <p className="text-red-600 mt-1">{errors.currentLow?.message || errors.currentHigh?.message}</p>}
                                        </div>
                                        <div className="form-group">
                                            <FormLabel cName="form-tit" label="전압 (V)" htmlFor="voltageLow"/>
                                            <div className="form-conts">
                                                <input
                                                    id="voltageLow"
                                                    type="number"
                                                    step="0.01"
                                                    className="input w-1/2"
                                                    {...register('voltageLow', {valueAsNumber: true})}
                                                />
                                                <input
                                                    id="voltageHigh"
                                                    type="number"
                                                    step="0.01"
                                                    className="input w-1/2"
                                                    {...register('voltageHigh', {valueAsNumber: true})}
                                                />
                                            </div>
                                            {(errors.voltageLow || errors.voltageHigh) &&
                                                <p className="text-red-600 mt-1">{errors.voltageLow?.message || errors.voltageHigh?.message}</p>}
                                        </div>
                                        <div className="form-group">
                                            <FormLabel cName="form-tit" label="임피던스 신품 기준치 (mΩ)"
                                                       htmlFor="impedanceThreshold"/>
                                            <input
                                                id="impedanceThreshold"
                                                type="number"
                                                step="0.01"
                                                className="input"
                                                {...register('impedanceThreshold', {valueAsNumber: true})}
                                            />
                                            {errors.impedanceThreshold &&
                                                <p className="text-red-600 mt-1">{errors.impedanceThreshold.message}</p>}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </form>
            </div>
            <ModalBottom onClick={onClose} onSubmit={handleSubmit(onSubmit)}/>
        </>
    );
};

export default UpdateBatteryGroupForm;