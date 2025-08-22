import React from 'react';
import SelectDate from "@/components/dashboard/DashboardOverview/SelectDate";
import EventLogTitle from "@/components/dashboard/DashboardOverview/EventLogTitle";

type props = {
    startDate: string
    endDate: string
    onChangeStartDate: (e: React.ChangeEvent<HTMLInputElement>) => void
    onChangeEndDate: (e: React.ChangeEvent<HTMLInputElement>) => void
}

const EventLogHeader = ({startDate, endDate, onChangeStartDate, onChangeEndDate}: props) => {
    return (
        <div className="table-top">
            <div className="sm:level block">
                <EventLogTitle/>
                <SelectDate
                    startDate={startDate}
                    endDate={endDate}
                    onChangeStartDate={onChangeStartDate}
                    onChangeEndDate={onChangeEndDate}
                />
            </div>
        </div>
    );
};

export default EventLogHeader;