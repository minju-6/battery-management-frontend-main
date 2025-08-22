'use client'

import React from 'react';
import dayjs from "dayjs";
import DeviceDetailsStatus from "@/components/dashboard/DashboardOverview/DeviceDetailsStatus";
import {useRecoilValue} from "recoil";
import {BatteryDataList} from "@/atoms/batteryDataList";
import {BatteryLog, BatteryZone} from "@/model/BatteryData";
import useBatteryGroupListFetch from "@/components/hooks/useBatteryGroupListFetch";

type SensorTableBodyProps = {
    filteredData: BatteryLog[];
};

const SensorTableBody = ({filteredData}: SensorTableBodyProps) => {
    const batteryDataList = useRecoilValue(BatteryDataList);
    const {data} = useBatteryGroupListFetch();
    if(!data) return null;

    return (
        <>
            {filteredData?.map((sensorData: BatteryLog, idx: number) => {
                const cell = batteryDataList.get(sensorData.eui);
                return (
                    <tbody key={idx}>
                    <tr>
                        <td><span className="m-text-gray"></span>{idx + 1}</td>
                        <td><span
                            className="m-text-gray"></span>{dayjs(sensorData.createdDate).format('YYYY-MM-DD HH:mm:ss')}
                        </td>
                        <td><span className="m-text-gray"></span>
                            {data.body.find((zone: BatteryZone) => zone.id === cell?.deviceCategory)?.name || 'null'}</td>
                        <td><span className="m-text-gray"></span><span className="font-bold">{sensorData.eui}</span>
                        </td>
                        <td>
                            <span className="m-text-gray"></span>
                            <DeviceDetailsStatus statusType={sensorData?.status === 'FAIL' ? '경고' : sensorData?.status === 'WARNING' ? '주의' : '정상'}/>
                        </td>
                        <td><span className="m-text-gray"></span>{sensorData.temp}</td>
                        <td><span className="m-text-gray"></span>{sensorData.current}</td>
                        <td><span className="m-text-gray"></span>{sensorData.voltage}</td>
                        <td><span className="m-text-gray"></span>{sensorData.impedance}</td>
                    </tr>
                    </tbody>
                );
            })}
        </>
    );
};

export default SensorTableBody;
