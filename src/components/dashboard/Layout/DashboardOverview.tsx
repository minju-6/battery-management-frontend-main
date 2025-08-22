import React, {ChangeEvent, useEffect, useState} from 'react';
import DeviceDetails from "@/components/dashboard/DashboardOverview/DeviceDetails";
import EventLog from "@/components/dashboard/DashboardOverview/EventLog";
import EventGraphContainer from "@/components/dashboard/DashboardOverview/EventGraphContainer";
import useBatteryLogListFiltered from "@/components/hooks/useBatteryLogListFiltered";
import useBatteryModelList from "@/components/hooks/useBatteryModelList";

type props = {
    eui: string
    categoryId: number

}

const DashboardOverview = ({eui, categoryId}: props) => {
    const [currentPage, setCurrentPage] = useState(0);
    const [startDate, setStartDate] = useState<string>('');
    const [endDate, setEndDate] = useState<string>('');

    const {data, error, isLoading} = useBatteryLogListFiltered(currentPage, startDate, endDate, eui, '', categoryId);
    useEffect(() => {
        setCurrentPage(0);
    }, [eui]);

    if(!data) return null;
    if(isLoading) return <div>Loading...</div>;
    if(error) return <div>Error: {error.message}</div>;
    const totalPages = data.body.totalPages || 1;
    const filteredLogs = data.body.content

    const handlePageChange = (page: number) => {
        if (page >= 0 && page < totalPages) {
            setCurrentPage(page);
        }
    }
    if(!filteredLogs) return null;

    return (
        <div className="contents-area">
            <DeviceDetails eui={eui}/>
            <EventGraphContainer filteredLogs={filteredLogs}/>
            <EventLog filteredLogs={filteredLogs} startDate={startDate} endDate={endDate}
                      onChangeStartDate={(e: ChangeEvent<HTMLInputElement>) => setStartDate(e.target.value)}
                      onChangeEndDate={(e: ChangeEvent<HTMLInputElement>) => setEndDate(e.target.value)}
                      currentPage={currentPage} totalPage={totalPages} limitPage={7} onChangePage={handlePageChange}
            />
        </div>
    );

};

export default DashboardOverview;