'use client';

import React, {ChangeEvent, useState} from 'react';
import BatteryGroupSidebar from "@/components/batteryGroup/sidebar/BatteryGroupSidebar";
import BatteryGroupTableContainer from "@/components/batteryGroup/batteryGroupTable/BatteryGroupTableContainer";
import useBatteryGroupListFetch from "@/components/hooks/useBatteryGroupListFetch";
import useBatteryListFetch from "@/components/hooks/useBatteryListFetch";
import {BatteryData} from "@/model/BatteryData";

interface BatteryGroupPageContainerProps {
    id: string
}

const BatteryGroupPageContainer = ({id}: BatteryGroupPageContainerProps) => {
    const { data: category } = useBatteryGroupListFetch();
    const { data: battery } = useBatteryListFetch();

    const [currentPage, setCurrentPage] = useState(0);
    const [search, setSearch] = useState("");

    const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
        setSearch(e.target.value);
    }

    const handlePageChange = (page: number) => {
        if (page >= 0 && page < totalPage) {
            setCurrentPage(page);
        }
    }

    if (!category || !battery) return null;

    const selectedGroup = parseInt(id)

    const filteredBattery = battery.body.filter((batteries: BatteryData) => batteries.deviceCategory === selectedGroup)
    const totalPage = battery.body.totalPages || 1;

    return (
        <div className="flex flex-col mt-1">
            <div className="w-full flex sm:flex-row flex-col">
                <BatteryGroupSidebar id={id} selectedGroup={selectedGroup}/>
                <BatteryGroupTableContainer
                    id={id}
                    currentPage={currentPage}
                    totalPage={totalPage}
                    onPageChange={handlePageChange}
                    filteredBattery={filteredBattery}
                    search={search}
                    onChange={handleSearchChange}
                />
            </div>
        </div>
    );
};

export default BatteryGroupPageContainer;
