'use client'

import React from 'react';
import EventLogHeader from "@/components/dashboard/DashboardOverview/EventLogHeader";
import EventLogTableContainer from "@/components/dashboard/DashboardOverview/EventLogTableContainer";
import Pagination from "@/components/util/Pagination";
import {BatteryLog} from "@/model/BatteryData";

type props = {
    filteredLogs: BatteryLog[]
    startDate: string
    endDate: string
    onChangeStartDate: (e: React.ChangeEvent<HTMLInputElement>) => void
    onChangeEndDate: (e: React.ChangeEvent<HTMLInputElement>) => void
    currentPage: number;
    totalPage: number;
    limitPage: number;
    onChangePage: (page: number) => void;
}

const EventLog = ({filteredLogs, startDate, endDate, onChangeStartDate, onChangeEndDate, currentPage, totalPage, limitPage, onChangePage}: props) => {
    return (
        <div className="inner">
            <div className="contsbox-area">
                <div className="table-wrap">
                    <EventLogHeader
                        startDate={startDate}
                        endDate={endDate}
                        onChangeStartDate={onChangeStartDate}
                        onChangeEndDate={onChangeEndDate}
                    />
                    <EventLogTableContainer filteredLogs={filteredLogs}/>
                    <Pagination
                        currentPage={currentPage}
                        totalPage={totalPage}
                        limitPage={7}
                        onChangePage={onChangePage}

                    />
                </div>
            </div>
        </div>
    );
};

export default EventLog;