import React from 'react';
import useBatteryListFetch from "@/components/hooks/useBatteryListFetch";
import {BatteryData} from "@/model/BatteryData";
import DataStatus from "@/components/dashboard/content/DataStatus";

type DataResultProps = {
    categoryId: number
    search: string
}

const DashBoardDataCnt = ({categoryId, search}: DataResultProps) => {
    const {data, error, isLoading} = useBatteryListFetch();
    if(!data) return null;
    if(isLoading) return <div>Loading...</div>;
    if(error) return <div>Error: {error.message}</div>;

    const filteredData = data.body
        .filter((battery: BatteryData) => battery.deviceCategory === categoryId)
        .filter((battery: BatteryData) => battery.eui.toLowerCase().includes(search.toLowerCase()))
        .sort((a: BatteryData, b: BatteryData) => a.status.localeCompare(b.status) || a.name.localeCompare(b.name));


    let criticalCnt = 0;
    let warnCnt = 0;
    let totalCnt = filteredData ? filteredData.length : 0;

    filteredData.forEach((log: BatteryData) => {
        if (log.status === 'WARNING') {
            warnCnt += 1;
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
            <DataStatus label="정상 : " status="text-blue-600" cnt={totalCnt - criticalCnt - warnCnt}/> /
            <DataStatus label="주의 : " status="text-green-600" cnt={warnCnt}/> /
            <DataStatus label="경고 : " status="text-danger" cnt={criticalCnt}/>
        </div>

    );
};

export default DashBoardDataCnt;