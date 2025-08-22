'use client'

import React, {ChangeEvent, useState} from 'react';
import PaginationContainer from "@/components/sensor/PaginationContainer";
import usePulseLogList from "@/components/hooks/usePulseLogList";
import CommandTableHeader from "@/components/command/CommandTableHeader";
import TableContainer from "@/components/sensor/TableContainer";
import CommandTable from "@/components/command/CommandTable";
import DownloadButton from "@/components/button/DownloadButton";
import {hostUrl} from "@/components/util/envConfig";
import {DeviceCommand} from "@/model/DeviceCommand";
import {notification} from "@/components/util/notification";
import CommandTableTop from "@/components/command/CommandTableTop";
import {useDebounce} from "@/components/hooks/useDebounce";

const CommandTableArea = () => {
    const [currentPage, setCurrentPage] = useState(0);
    const [selectedCommandType, setSelectedCommandType] = useState<string>('');
    const [selectedAction, setSelectedActions] = useState<string>('');
    const [search, setSearch] = useState("");
    const [startDate, setStartDate] = useState<string>('');
    const [endDate, setEndDate] = useState<string>('');

    const searchText = useDebounce(search, 500);
    const {data: deviceCommand} = usePulseLogList(currentPage, startDate, endDate, searchText, selectedCommandType, selectedAction)

    if(!deviceCommand) return null;

    const filteredDeviceCommand: DeviceCommand[] = deviceCommand.body.content;

    const handleDownload = async () => {
        const response = await fetch(`${hostUrl}/api/v1/device-commands/export`, {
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
            link.setAttribute('download', 'device_commands.xlsx');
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
                <CommandTableTop
                    selectedCommandType={selectedCommandType}
                    setSelectedCommandType={setSelectedCommandType}
                    selectedActions={selectedAction}
                    setSelectedActions={setSelectedActions}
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
                    <CommandTableHeader/>
                    <CommandTable filteredData={filteredDeviceCommand}/>
                </TableContainer>
                <PaginationContainer
                    currentPage={currentPage}
                    totalPage={deviceCommand.body.totalPages || 1}
                    onPageChange={(page: number) => setCurrentPage(page)}
                />
            </div>
            <div className="table-btm">
                <DownloadButton onClick={handleDownload}/>
            </div>
        </>
    );
};

export default CommandTableArea;