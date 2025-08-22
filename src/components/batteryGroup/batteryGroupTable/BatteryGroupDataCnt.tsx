'use client'

import React from 'react';
import DataStatus from "@/components/dashboard/content/DataStatus";
import {BatteryData} from "@/model/BatteryData";

type DataResultProps = {
    filteredBattery?: BatteryData[]
    search: string
}

const BatteryGroupDataCnt = ({filteredBattery, search}: DataResultProps) => {
    if(!filteredBattery) return null
    const filteredData = filteredBattery.filter((battery) => battery.eui.toLowerCase().includes(search.toLowerCase()))

    let criticalCnt = 0;
    let warnCnt = 0;
    let totalCnt = filteredData.length

    filteredData?.forEach((log) => {
        if (log.status === 'WARNING') {
            warnCnt +=1;
        }
        if (log.status === 'FAIL') {
            criticalCnt += 1;
        }
    });

    return (
        <div className="result-txtbox">
         <span>총 <a className="result-link"/>
             <a className="text-black result-link dark:text-white">{totalCnt}개</a>
         </span>
            <DataStatus label="정상 : " status="text-blue-600" cnt={totalCnt - criticalCnt- warnCnt}/> /
            <DataStatus label="주의 : " status="text-green-600" cnt={warnCnt}/> /
            <DataStatus label="경고 : " status="text-danger" cnt={criticalCnt}/>
        </div>
    );
};

export default BatteryGroupDataCnt;
