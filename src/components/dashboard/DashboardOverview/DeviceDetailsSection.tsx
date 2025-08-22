import React from 'react';
import DeviceDetailsIcon from "@/components/dashboard/DashboardOverview/DeviceDetailsIcon";
import DeviceDetailsLabel from "@/components/dashboard/DashboardOverview/DeviceDetailsLabel";
import dayjs from "dayjs";
import DeviceDetailsStatus from "@/components/dashboard/DashboardOverview/DeviceDetailsStatus";
import {BatteryZone} from "@/model/BatteryData";
import useBatteryGroupListFetch from "@/components/hooks/useBatteryGroupListFetch";
import {useRecoilValue} from "recoil";
import {BatteryDataList} from "@/atoms/batteryDataList";

type DeviceDetailInfoSectionProps = {
    iconClass: string
    label: string
    textClass?: string
    eui: string
};

const DeviceDetailsSection = ({iconClass, label, textClass, eui}: DeviceDetailInfoSectionProps) => {
    const {data: batteryGroup} = useBatteryGroupListFetch()
    const batteryDataList = useRecoilValue(BatteryDataList);
    if(!batteryGroup || !batteryDataList) return null;

    const cell = batteryDataList.get(eui);
    if(!cell) return null
    const zoneName = batteryGroup.body.find((battery:BatteryZone) => battery.id === cell?.deviceCategory)?.name
    const date = cell.createdDate ? dayjs(cell.createdDate).format('YYYY년 MM월 DD일') : ''

    const getData = () => {
        if(!cell) return null
        switch (label) {
            case '장비 연결 : ':
                return <DeviceDetailsStatus statusType={cell.status === 'FAIL' ? '경고' : cell.status === 'WARNING' ? '주의' : '정상'} />
            case '설치 구역 : ':
                return `${zoneName || "00구역"}`
            case '설치 일자 : ':
                return `${date}`
            case '온도 : ':
                return `${(cell?.temp.value || 0.0)}℃`
            case '전압 : ':
                return `${(cell?.voltage.value || 0.0)}V`
            case '전류 : ':
                return `${(cell?.current.value || 0.0)}A`
            case '임피던스 저항값 : ':
                return `${(cell?.impedance.value || 0.0)} Ω`
            default:
                return ''
        }
    }
    return (
        <p>
            <DeviceDetailsIcon iconClass={`fas ${iconClass}`}/>
            <DeviceDetailsLabel label={label}/>
            <span className={`m1-2 font-bold ${textClass}`}>
                {getData()}
            </span>
        </p>
)
    ;
};

export default DeviceDetailsSection;