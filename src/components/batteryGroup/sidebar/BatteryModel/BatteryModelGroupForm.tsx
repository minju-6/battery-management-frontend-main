import useBatteryModelList from "@/components/hooks/useBatteryModelList";
import React, {ChangeEvent, useEffect, useState} from "react";
import {z} from "zod";
import {SubmitHandler, useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {BatteryModelGroup} from "@/model/BatteryModelGroup";
import FormLabel from "@/components/util/FormLabel";
import useUpdateBatteryModel from "@/components/hooks/useUpdateBatteryModel";
import {notification} from "@/components/util/notification";
import useDeleteBatteryModel from "@/components/hooks/useDeleteBatteryModel";
import SearchIcon from "@/components/dashboard/content/SearchIcon";
import AddBatteryModelForm from "@/components/batteryGroup/sidebar/BatteryModel/AddBatteryModelForm";

const schema = z.object({
    modelName: z.string().min(1, {message: '배터리 품명은 필수입니다.'}),
    tempLow: z.number({ invalid_type_error: '필수 입력' }).optional(),
    tempHigh: z.number({ invalid_type_error: '필수 입력' }).optional(),
    currentLow: z.number({ invalid_type_error: '필수 입력' }).optional(),
    currentHigh: z.number({ invalid_type_error: '필수 입력' }).optional(),
    voltageLow: z.number({ invalid_type_error: '필수 입력' }).optional(),
    voltageHigh: z.number({ invalid_type_error: '필수 입력' }).optional(),
    impedanceThreshold: z.number({ invalid_type_error: '필수 입력' }).optional(),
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
    search: string
    onChange: (e: ChangeEvent<HTMLInputElement>) => void
};

const BatteryModelGroupForm = ({onClose, search, onChange}: Props) => {
    const { data: batteryModels } = useBatteryModelList();
    const [filteredModel, setFilteredModel] = useState<BatteryModelGroup[]>([]);
    const [selectedModel, setSelectedModel] = useState<BatteryModelGroup | null>(null);
    const [expandedModel, setExpandedModel] = useState<string | null>(null);
    const [isAddModel, setIsAddModel] = useState(false)
    const updateBatteryModel = useUpdateBatteryModel(selectedModel?.id);
    const { mutate: delBatteryModel } = useDeleteBatteryModel();

    const { register, formState: { errors }, handleSubmit, setValue } = useForm<BatteryModel>({
        resolver: zodResolver(schema),
    });

    const handleModelToggle = (id: string) => {
        setExpandedModel(expandedModel === id ? null : id);
        setIsAddModel(false)
    };
    const handleModelChange = (model: BatteryModelGroup) => {
        setSelectedModel(model);
        setIsAddModel(false)
    };

    const handleAddClick = () => {
        setExpandedModel(null)
        isAddModel ? setIsAddModel(false) : setIsAddModel(true)
        setSelectedModel(null);
    };

    const handleCancelClick = () => {
        setIsAddModel(false)
    }

    useEffect(() => {
        if (selectedModel) {
            setValue("modelName", selectedModel.modelName);
            setValue("tempLow", selectedModel.tempLow);
            setValue("tempHigh", selectedModel.tempHigh);
            setValue("currentLow", selectedModel.currentLow);
            setValue("currentHigh", selectedModel.currentHigh);
            setValue("voltageLow", selectedModel.voltageLow);
            setValue("voltageHigh", selectedModel.voltageHigh);
            setValue("impedanceThreshold", selectedModel.impedanceThreshold);
        }
    }, [selectedModel, setValue]);

    useEffect(() => {
        if (batteryModels) {
            const filtered = batteryModels.filter((model: BatteryModelGroup) =>
                model.modelName.includes(search || '')
            );
            setFilteredModel(filtered);
        }
    }, [search, batteryModels]);

    const onSubmit: SubmitHandler<BatteryModel> = (data) => {
        if (window.confirm('수정하시겠습니까?')) {
            updateBatteryModel.mutate({
                modelName: selectedModel?.modelName,
                tempLow: data.tempLow,
                tempHigh: data.tempHigh,
                currentLow: data.currentLow,
                currentHigh: data.currentHigh,
                voltageLow: data.voltageLow,
                voltageHigh: data.voltageHigh,
                impedanceThreshold: data.impedanceThreshold
            }, {
                onSuccess: () => {
                    notification("수정을 완료하였습니다.", "success");
                    onClose();
                },
                onError: () => {
                    notification('수정에 실패하였습니다.', 'error');
                    onClose();
                }
            });
        }
    };

    const handleDelete = (id: string) => {
        if (confirm('삭제하시겠습니까?')) {
            delBatteryModel(id, {
                onSuccess: () => {
                    notification('삭제되었습니다.', 'success');
                    onClose();
                },
                onError: () => {
                    notification("해당 배터리 모델을 사용 중인 구역이 삭제할 수 없습니다.", "error")
                }
            });
        }
    };
    return (
        <div className="modal-body">
            <div className="level-2 flex justify-between gap-2">
                <div className=" sm:w-[250px] sm:mt-0 mt-2 flex w-full ">
                    <div className="relative flex items-center text-center w-full">
                        <input
                            id="searchModelList"
                            type="text"
                            placeholder="검색"
                            className={`input input-sm`}
                            value={search}
                            onChange={onChange}
                        />
                        <SearchIcon/>
                    </div>
                </div>
                <button type="button" className="btn btn-primary"
                        onClick={handleAddClick}><i className="fas fa-window-maximize"/>추가
                </button>
            </div>
            {isAddModel && <AddBatteryModelForm onClose={onClose} onClick={handleCancelClick}/>}
            {filteredModel && filteredModel.length > 0 ? (
                filteredModel.map((model: BatteryModelGroup) => (
                    <div key={model.id}>
                        <div
                            className="cursor-pointer border-b flex justify-between items-center py-2 px-4"
                            onClick={() => {
                                handleModelToggle(model.id ? model.id : '')
                                handleModelChange(model);
                            }}
                        >
                            <h3>{model.modelName}</h3>
                            <i className={`fa ${expandedModel === model.id ? 'fa-angle-up' : 'fa-angle-down'}`}/>
                        </div>
                        {expandedModel === model.id && (
                            <div className="p-4 bg-gray-100">
                                <form onSubmit={handleSubmit(onSubmit)}>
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
                                        <div className="modal-btm">
                                            <button type="button" onClick={() => handleDelete(model.id ? model.id : '')}
                                                    className="btn btn-outline">삭제
                                            </button>
                                            <button type="submit" className="btn btn-primary">수정</button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        )}
                    </div>
                ))
            ) : (
                <p>등록된 배터리 품목이 없습니다.</p>
            )}
        </div>
    );
};

export default BatteryModelGroupForm;

