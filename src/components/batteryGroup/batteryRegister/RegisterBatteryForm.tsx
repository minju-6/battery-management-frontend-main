import React from 'react';
import {z} from "zod";
import dayjs from "dayjs";
import useBatteryRegister from "@/components/hooks/useBatteryRegister";
import useBatteryListFetch from "@/components/hooks/useBatteryListFetch";
import {useRouter} from "next/navigation";
import {SubmitHandler, useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {BatteryZone} from "@/model/BatteryData";
import {notification} from "@/components/util/notification";
import CaptionMsg from "@/components/batteryGroup/sidebar/CaptionMsg";
import FormLabel from "@/components/util/FormLabel";
import BatteryRegisterGroup from "@/components/batteryGroup/batteryRegister/BatteryRegisterGroup";
import ModalBottom from "@/components/modal/ModalBottom";
import useBatteryGroupListFetch from "@/components/hooks/useBatteryGroupListFetch";

const schema = z.object({
    installDate: z.string()
        .min(1, { message: '등록일자는 필수입니다.' })
        .default(dayjs().format('YYYY-MM-DD')),
    modelName: z.string().min(1, {message: '배터리 품명은 필수입니다.'}),
    eui: z.string().length(16, { message: 'EUI 는 16자리여야 합니다.' }),
    batteryCount: z.number({invalid_type_error: '배터리 개수는 1 이상이어야 합니다.'}).min(1, { message: '배터리 개수는 1 이상이어야 합니다.' }),
})

type Battery = z.infer<typeof schema>

type props = {
    id: string
    msg: string
    onClose: () => void
}

const RegisterBatteryForm = ({id, msg, onClose}: props) => {
    const addBattery = useBatteryRegister();
    const {data: batteryCell} = useBatteryListFetch();
    const {data: batteryZone} = useBatteryGroupListFetch();
    const router = useRouter();
    const {register, formState: {errors}, handleSubmit} = useForm<Battery>({
        resolver: zodResolver(schema),
    });

    if(!batteryZone || !batteryCell) return null;
    const selectedZone = batteryZone.body.find((zone: BatteryZone) => zone.id === Number(id))
    if(!selectedZone) return null;
    const defaultZone = selectedZone.name
    const defaultModel = selectedZone.batteryModel.modelName

    const onSubmit: SubmitHandler<Battery> = (data) => {
        const startEui = BigInt('0x' + data.eui).toString(16);
        const createdDate = dayjs(data.installDate).format('YYYY-MM-DDTHH:mm:ss.SSSSSS');

        addBattery.mutate({
            eui: startEui,
            createdDate: createdDate,
            deviceCategory: Number(id),
            batteryCount: data.batteryCount,
            batteryModelId: selectedZone.batteryModel.id
        }, {
            onSuccess: () => {
                notification("등록을 완료하였습니다.", "success");
                router.push(`/bms-manager/battery/group/${id}`)
                onClose()
            },
            onError: () => {
                notification('등록에 실패하였습니다.', 'error')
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
                            <FormLabel cName="form-tit" label="배터리 설치구역" htmlFor="zone"/>
                            <BatteryRegisterGroup value={defaultZone}/>
                        </div>
                        <div className="form-group">
                            <FormLabel cName="form-tit" label="배터리 품명" htmlFor="modelName"/>
                            <div className="form-conts">
                                <input
                                    id="modelName"
                                    type="input"
                                    className="input"
                                    defaultValue={defaultModel}
                                    readOnly={true}
                                    {...register('modelName')}
                                />
                            </div>
                            {errors.modelName &&
                                <p className="text-red-600 mt-1">{errors.modelName.message}</p>}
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
                        <div className="form-group">
                            <FormLabel cName="form-tit" label="EUI 시작 번호" htmlFor="eui"/>
                            <div className="form-conts">
                                <input
                                    id="eui"
                                    type="text"
                                    className="input"
                                    maxLength={16}
                                    {...register('eui')}
                                />
                            </div>
                            {errors.eui && <p className="text-red-600 mt-1">{errors.eui.message}</p>}
                        </div>
                        <div className="form-group">
                            <FormLabel cName="form-tit" label="배터리 개수" htmlFor="batteryCnt"/>
                            <div className="form-conts">
                                <input
                                    id="batteryCnt"
                                    type="number"
                                    className="input"
                                    {...register('batteryCount', {valueAsNumber: true})}
                                />
                            </div>
                            {errors.batteryCount &&
                                <p className="text-red-600 mt-1">{errors.batteryCount.message}</p>}
                        </div>
                    </div>
                </form>
            </div>
            <ModalBottom onClick={onClose} onSubmit={handleSubmit(onSubmit)}/>
        </>
    );
};

export default RegisterBatteryForm;