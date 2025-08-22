import React from 'react';
import EventLogTableHeader from "@/components/dashboard/DashboardOverview/EventLogTableHeader";
import EventLogTableContent from "@/components/dashboard/DashboardOverview/EventLogTableContent";
import {BatteryLog} from "@/model/BatteryData";

type props = {
    filteredLogs: BatteryLog[]
}

const EventLogTableContainer = ({filteredLogs}: props) => {
    return (
        <div className="table-body">
            <table className="table table-m table-center">
                <EventLogTableHeader/>
                <EventLogTableContent filteredLogs={filteredLogs}/>
            </table>
        </div>

    );
};

export default EventLogTableContainer;