'use client'

import React, {ChangeEvent, useEffect, useState} from 'react';
import DashboardContent from "@/components/dashboard/Layout/DashboardContent";
import useBatteryGroupListFetch from "@/components/hooks/useBatteryGroupListFetch";
import Header from "@/components/Header/Header";
import useBatteryListFetch from "@/components/hooks/useBatteryListFetch";
import {BatteryData} from "@/model/BatteryData";
import DashboardOverview from "@/components/dashboard/Layout/DashboardOverview";

const DashBoard = () => {
    const {data: batteryGroup, error, isLoading} = useBatteryGroupListFetch()
    const {data: batteryList} = useBatteryListFetch();

    const [selectedEui, setSelectedEui] = useState<string>('');
    const [categoryId, setCategoryId] = useState<number>(0);
    const [search, setSearch] = useState<string>('');

    const defaultEui = batteryList?.body
        .filter((battery: BatteryData) => battery.deviceCategory === categoryId)
        .sort((a: BatteryData, b: BatteryData) => a.id - b.id)[0]?.eui || null;

    useEffect(() => {
        if (batteryGroup && batteryGroup.body.length > 0) {
            setCategoryId(batteryGroup.body[0].id);
        }
    }, [batteryGroup]);

    useEffect(() => {
        setSearch("")
        setSelectedEui(defaultEui)
    }, [categoryId, defaultEui]);

    if(!batteryGroup || !batteryList) return null;
    if(isLoading) return <div>Loading...</div>;
    if(error) return <div>Error: {error.message}</div>;

    const defaultLink = batteryGroup.body.length > 0
        ? `bms-manager/battery/group/${batteryGroup.body[0].id}`
        : `bms-manager/battery/group/`

    return (
        <>
            <Header title="Dashboard" link={defaultLink} targetLink={defaultLink} iconClass="fas fa-cog"
                    isActive={true}/>
            <div className="main-wrap">
            <DashboardContent
                categoryId={categoryId}
                selectedEui={selectedEui}
                onEuiSelected={setSelectedEui}
                onCategoryChange={setCategoryId}
                search={search}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
            />
            <DashboardOverview categoryId={categoryId} eui={selectedEui}/>
            </div>
        </>
    );
};

export default DashBoard;