import React from 'react';
import BatteryTableHeader from "@/components/sensor/SensorTableHeader";
import SensorTableBody from "@/components/sensor/SensorTableBody";
import {BatteryLog} from "@/model/BatteryData";

type SensorTableProps = {
    filteredData: BatteryLog[]
};

const SensorTable = ({filteredData}: SensorTableProps) => {
    return (
        <>
            <BatteryTableHeader/>
            <SensorTableBody filteredData={filteredData}/>
        </>
    );
};

export default SensorTable;
