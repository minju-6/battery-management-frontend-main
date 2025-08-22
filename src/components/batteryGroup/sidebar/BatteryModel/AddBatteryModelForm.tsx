import React, {ChangeEvent, useState} from 'react';
import {z} from "zod";
import {BatteryModelGroup} from "@/model/BatteryModelGroup";
import {SubmitHandler, useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import useBatteryModelList from "@/components/hooks/useBatteryModelList";
import useAddBatteryModel from "@/components/hooks/useAddBatteryModel";
import {notification} from "@/components/util/notification";
import FormLabel from "@/components/util/FormLabel";

const schema = z.object({
    modelName: z.string().min(1, {message: '배터리 품명은 필수입니다.'}),
    tempLow: z.number({ invalid_type_error: '필수 입력' }),
    tempHigh: z.number({ invalid_type_error: '필수 입력' }),
    currentLow: z.number({ invalid_type_error: '필수 입력' }),
    currentHigh: z.number({ invalid_type_error: '필수 입력' }),
    voltageLow: z.number({ invalid_type_error: '필수 입력' }),
    voltageHigh: z.number({ invalid_type_error: '필수 입력' }),
    impedanceThreshold: z.number({ invalid_type_error: '필수 입력' }),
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

type BatteryModel = z.infer<typeof schema>;

type Props = {
    onClose: () => void;
    onClick: () => void
};

const AddBatteryModelForm = ({onClose, onClick}: Props) => {
    const { data: batteryModels } = useBatteryModelList();
    const addBatteryModel = useAddBatteryModel();
    const [isDuplicateName, setIsDuplicateName] = useState(false);
    const { register, formState: { errors }, handleSubmit, setValue } = useForm<BatteryModel>({
        resolver: zodResolver(schema),
    });

    const onSubmit: SubmitHandler<BatteryModel> = (data) => {
        if (isDuplicateName) {
            notification('이미 등록된 배터리 모델이 존재합니다.', 'error');
            close();
        } else {
            addBatteryModel.mutate({
                modelName: data.modelName,
                tempLow: data.tempLow,
                tempHigh: data.tempHigh,
                currentLow: data.currentLow,
                currentHigh: data.currentHigh,
                voltageLow: data.voltageLow,
                voltageHigh: data.voltageHigh,
                impedanceThreshold: data.impedanceThreshold,
            }, {
                onSuccess: () => {
                    notification("등록을 완료하였습니다.", "success");
                    onClose();
                },
                onError: () => {
                    notification('등록에 실패하였습니다.', 'error');
                    onClose();
                }
            });
        }
    };

    const handleModelNameChange = (e: ChangeEvent<HTMLInputElement>) => {
        const modelName = e.target.value;
        const isDuplicate = batteryModels?.some(
            (model: BatteryModelGroup) => model.modelName === modelName
        );
        setIsDuplicateName(isDuplicate);
    };

    return (
        <>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="p-4 bg-gray-100">
                    <div className="form-group">
                        <FormLabel cName="form-tit font-bold" label="배터리 품명" htmlFor="modelName"/>
                        <div className="form-conts">
                            <input
                                id="modelName"
                                type="input"
                                className="input"
                                {...register('modelName')}
                                onChange={(e) => {
                                    register('modelName').onChange(e).then(r =>
                                        handleModelNameChange(e));
                                }}
                            />
                        </div>
                        {errors.modelName &&
                            <p className="text-red-600 mb-4">{errors.modelName.message}</p>}
                        {isDuplicateName && (
                            <p className="text-bold text-red-600 mb-4">이미 등록된 배터리 모델이 존재합니다.</p>
                        )}
                    </div>
                    <div className="bg-gray-100">
                        <div className="mt-10">
                            <h4 className="form-tit font-bold mb-4">임계값</h4>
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
                                               htmlFor="impedance"/>
                                    <input
                                        id="impedance"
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
                </div>
                <div className="modal-btm">
                    <button type="button" onClick={onClick}
                            className="btn btn-outline">취소
                    </button>
                    <button type="submit" className="btn btn-primary">확인</button>
                </div>
            </form>
        </>
    );
};

export default AddBatteryModelForm;