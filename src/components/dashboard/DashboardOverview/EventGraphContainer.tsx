import React from 'react';
import VoltageImpedanceGraph from "@/components/dashboard/DashboardOverview/VoltageImpedanceGraph";
import TempCurrentGraph from "@/components/dashboard/DashboardOverview/TempCurrentGraph";
import {BatteryLog} from "@/model/BatteryData";

type props = {
    filteredLogs: BatteryLog[]
}

const EventGraphContainer = ({filteredLogs}: props) => {
    return (
        <div className="inner">
            <div className="flex flex-col gap-6 sm:flex-row">
                <TempCurrentGraph filteredLogs={filteredLogs}/>
                <VoltageImpedanceGraph filteredLogs={filteredLogs}/>
            </div>
        </div>
    );
};

export default EventGraphContainer;