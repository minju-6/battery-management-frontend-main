'use client'

import React from 'react';
import useBatteryListFetch from "@/components/hooks/useBatteryListFetch";
import BatteryCell from "@/components/dashboard/content/BatteryCell";
import {BatteryData} from "@/model/BatteryData";

type BatteryListProps = {
    categoryId: number
    selectedEui: string
    onEuiSelected: (eui: string) => void
    search: string
}

const BatteryList = ({categoryId, selectedEui, onEuiSelected, search}: BatteryListProps) => {
    const {data, error, isLoading} = useBatteryListFetch();
    if (!data) return null;
    if (isLoading) return <div>Loading...</div>;
    if (error) return <div>Error: {error.message}</div>;

    const filteredData = data.body
        .filter((battery: BatteryData) => battery.deviceCategory === categoryId)
        .filter((battery: BatteryData)  => {
            if (search) {
                return battery.eui.toLowerCase().includes(search.toLowerCase())
                    || battery.name.includes(search)
            }
            return true
        })
        .sort((a: BatteryData, b: BatteryData) => a.status.localeCompare(b.status) || (a.eui).toLowerCase().localeCompare(b.eui));

    return (
        <div className="battery-area">
            <div className="battery-list">
                {filteredData && filteredData?.map((log: BatteryData) => {
                    return (
                        <BatteryCell
                            key={log.eui}
                            cell={log}
                            onClick={() => onEuiSelected(log.eui)}
                            isSelected={log.eui===selectedEui}
                        />
                    );
                })}
            </div>
        </div>
    );
};

export default BatteryList;