'use client'

import React from 'react';
import {z} from "zod";
import dayjs from "dayjs";
import {BatteryData, BatteryZone} from "@/model/BatteryData";
import useUpdateBattery from "@/components/hooks/useUpdateBattery";
import {SubmitHandler, useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {notification} from "@/components/util/notification";
import CaptionMsg from "@/components/batteryGroup/sidebar/CaptionMsg";
import FormLabel from "@/components/util/FormLabel";
import useBatteryGroupListFetch from "@/components/hooks/useBatteryGroupListFetch";
import ModalBottom from "@/components/modal/ModalBottom";
import useBatteryListFetch from "@/components/hooks/useBatteryListFetch";
import {useRouter} from "next/navigation";

const schema = z.object({
    batteryZone: z.string(),
    eui: z.string().length(16, { message: 'EUI 는 16자리여야 합니다.' }),
    installDate: z.string()
        .min(1, { message: '등록일자는 필수입니다.' })
        .default(dayjs().format('YYYY-MM-DD')),
    status: z.string().optional(),
})

type Battery = z.infer<typeof schema>

type props = {
    msg: string
    battery: BatteryData
    onClose: () => void
}

const UpdateBatteryForm = ({msg, battery, onClose}: props) => {
    const updateBattery = useUpdateBattery();
    const {data: batteryZone} = useBatteryGroupListFetch()
    const {data: batteryList} = useBatteryListFetch();
    const router = useRouter();

    const category = batteryZone.body.find((category: BatteryZone) => category.id === battery.deviceCategory)?.name;
    const createdDate = dayjs(battery.createdDate).format('YYYY-MM-DD')

    const {register, formState: {errors}, handleSubmit} = useForm<Battery>({
        resolver: zodResolver(schema),
        defaultValues: {
            batteryZone: category,
            eui: battery.eui,
            installDate: createdDate,
        }
    });

    if (!batteryZone || !batteryList) return null;

    const getClassName = (type: string) => {
        switch (type) {
            case 'FAIL':
                return 'badge-lightpink'
            case 'WARNING':
                return 'badge-lightgreen'
            case 'NORMAL':
                return 'badge-lightblue'
        }
    }

    const onSubmit: SubmitHandler<Battery> = (data) => {
        const newZoneBatteries = batteryZone.body.find((category: BatteryZone) => category.name === data.batteryZone ? category.id : Number(data.batteryZone));

        if (battery.deviceCategory != newZoneBatteries.id) {
            updateBattery.mutate({
                id: battery.id,
                name: battery.name,
                deviceCategory: newZoneBatteries.id,
                eui: data.eui,
                createdDate: dayjs(data.installDate).format('YYYY-MM-DDTHH:mm:ss.SSSSSS')
            }, {
                onSuccess: () => {
                    notification("수정을 완료하였습니다.", "success");
                    router.push(`/bms-manager/battery/group/${newZoneBatteries.id}`)
                    onClose()
                },
                onError: () => {
                    notification('수정에 실패하였습니다.', 'error')
                    onClose()
                }
            });
        } else {
            updateBattery.mutate({
                id: battery.id,
                name: battery.name,
                deviceCategory: newZoneBatteries.id,
                eui: data.eui,
                createdDate: dayjs(data.installDate).format('YYYY-MM-DDTHH:mm:ss.SSSSSS'),
            }, {
                onSuccess: () => {
                    notification("수정을 완료하였습니다.", "success");
                    router.push(`/bms-manager/battery/group/${newZoneBatteries.id}`)
                    onClose()
                },
                onError: () => {
                    notification('수정에 실패하였습니다,', 'error')
                    onClose()
                }
            });
        }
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
                            <FormLabel cName="form-tit" label="배터리 설치구역" htmlFor="batteryZone"/>
                            <div className="form-conts">
                                <select
                                    id="batteryZone"
                                    className={`form-select`}
                                    {...register('batteryZone')}
                                >
                                    {batteryZone?.body.map((option: BatteryZone, index: number) => (
                                        <option key={index} value={option.name}>{option.name}</option>
                                    ))}
                                </select>
                            </div>
                            {errors.batteryZone &&
                                <p className="text-red-600 mt-1">{errors.batteryZone.message}</p>}
                        </div>
                        <div className="form-group">
                            <FormLabel cName="form-tit" label="배터리 번호" htmlFor="eui"/>
                            <div className="form-conts">
                                <input
                                    id="eui"
                                    type="text"
                                    className="input value"
                                    placeholder="내용을 입력하세요"
                                    maxLength={16}
                                    {...register('eui')}
                                />
                            </div>
                            {errors.eui && <p className="text-red-600 mt-1">{errors.eui.message}</p>}
                        </div>
                        <div className="form-group">
                            <FormLabel cName="form-tit" label="등록 일자" htmlFor="installDate"/>
                            <div className="form-conts">
                                <input
                                    id="installDate"
                                    type="date"
                                    className="input"
                                    {...register('installDate')}
                                />
                            </div>
                            {errors.installDate &&
                                <p className="text-red-600 mt-1">{errors.installDate.message}</p>}
                        </div>
                        <div className="form-group">
                            <FormLabel cName="form-tit" label="연결 상태" htmlFor="status"/>
                            <div className="form-conts">
                                <input id="status" hidden/>
                                <span
                                    className={`badge badge-lg ${getClassName(battery.status)} ml-2 mt-2 font-bold`}
                                >{battery.status === 'FAIL' ? '경고' : battery.status === 'WARNING' ? '주의' : '정상'}
                                    </span>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
            <ModalBottom onClick={onClose} onSubmit={handleSubmit(onSubmit)}/>
        </>
    );
};

export default UpdateBatteryForm;