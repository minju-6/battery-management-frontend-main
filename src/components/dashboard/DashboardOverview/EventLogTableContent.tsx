import React from 'react';
import EventLogItem from "@/components/dashboard/DashboardOverview/EventLogItem";
import {BatteryLog} from "@/model/BatteryData";

type props = {
    filteredLogs: BatteryLog[]
}
const EventLogTableContent = ({filteredLogs}: props) => {
    return (
        <tbody>
        <EventLogItem filteredLogs={filteredLogs}/>
        </tbody>
    );
};

export default EventLogTableContent;