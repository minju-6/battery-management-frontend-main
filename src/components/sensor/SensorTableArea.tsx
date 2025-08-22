'use client'

import React, {ChangeEvent, useState} from 'react';
import SensorTableTop from "@/components/sensor/SensorTableTop";
import TableContainer from "@/components/sensor/TableContainer";
import SensorTable from "@/components/sensor/SensorTable";
import PaginationContainer from "@/components/sensor/PaginationContainer";
import useBatteryLogListFiltered from "@/components/hooks/useBatteryLogListFiltered";
import {useDebounce} from "@/components/hooks/useDebounce";
import DownloadButton from "@/components/button/DownloadButton";
import {hostUrl} from "@/components/util/envConfig";
import {notification} from "@/components/util/notification";

const SensorTableArea = () => {
    const [selectedStatus, setSelectedStatus] = useState<string>("");
    const [selectedZone, setSelectedZone] = useState<number>(0);
    const [currentPage, setCurrentPage] = useState(0);
    const [search, setSearch] = useState("");
    const [startDate, setStartDate] = useState<string>('');
    const [endDate, setEndDate] = useState<string>('');

    const searchText = useDebounce(search, 500);

    const {data} =
        useBatteryLogListFiltered(currentPage, startDate, endDate, searchText, selectedStatus, selectedZone)

    if(!data) return null;
    const filteredData = data.body.content

    const handleDownload = async () => {
        const response = await fetch(`${hostUrl}/api/v1/device-messages/export?page=${currentPage}&startDate=${startDate}&endDate=${endDate}&eui=${searchText}&status=${selectedStatus}&categoryId=${selectedZone}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('access-token')}`,
                'Content-Type': 'application/octet-stream',
            },
        });

        if (response.ok) {
            const blob = await response.blob();
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'device_messages.xlsx');
            document.body.appendChild(link);
            link.click();
            link.parentNode?.removeChild(link);
        } else {
            notification('다운로드에 실패하였습니다.', 'error')
        }
    };

    return (
        <>
            <div className="table-area">
                <SensorTableTop
                    selectedStatus={selectedStatus}
                    setSelectedStatus={setSelectedStatus}
                    selectedZone={selectedZone}
                    setSelectedZone={setSelectedZone}
                    search={search}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
                    startDate={startDate}
                    endDate={endDate}
                    onChangeStartDate={(e: ChangeEvent<HTMLInputElement>) => {
                        setStartDate(e.target.value);
                    }}
                    onChangeEndDate={(e: ChangeEvent<HTMLInputElement>) => {
                        setEndDate(e.target.value);
                    }}
                />
                <TableContainer>
                    <SensorTable filteredData={filteredData}/>
                </TableContainer>
                <PaginationContainer
                    currentPage={currentPage}
                    totalPage={data.body.totalPages || 1}
                    onPageChange={(page: number) => setCurrentPage(page)}
                />

            </div>
            <div className="table-btm">
                <DownloadButton onClick={handleDownload}/>
            </div>
        </>
    );
};

export default SensorTableArea;