'use client';

import React from 'react';
import useBatteryGroupListFetch from "@/components/hooks/useBatteryGroupListFetch";
import SearchOption from "@/components/util/SearchOption";
import {BatteryZone} from "@/model/BatteryData";

type SensorSearchOptionProps = {
    cName?: string;
    selectedStatus: string;
    setSelectedStatus: (status: string) => void;
    selectedZone: number;
    setSelectedZone: (zone: number) => void;
};

const SensorSearchOption = ({ selectedStatus,
                                setSelectedStatus, selectedZone, setSelectedZone, cName}: SensorSearchOptionProps) => {
    const { data } = useBatteryGroupListFetch();
    const category = data ? data.body : [];

    const handleStatusChange = (status: string) => {
        const value = status === '경고' ? 'FAIL' : status === '정상' ? 'NORMAL' : status === '주의' ? 'WARNING' : '';
        setSelectedStatus(value);
    };

    const handleCategoryChange = (selectedCategory: string) => {
        const categoryId = data.body.find((category: BatteryZone) => category.name === selectedCategory)?.id || null;
        setSelectedZone(categoryId);
    };

    return (
        <div className={`${cName} flex items-center`}>
            <SearchOption
                label="상태"
                options={['전체', '정상', '주의', '경고']}
                sName="select-sm"
                selected={selectedStatus === 'FAIL' ? '경고' : selectedStatus === 'NORMAL' ? '정상' : selectedStatus === 'WARNING' ? '주의' : '전체'}
                handleSelected={(e) => handleStatusChange(e.target.value)}
            />
            <SearchOption
                label="구역"
                options={['전체', ...category.map((cat: BatteryZone) => cat.name)]}
                sName="select-sm"
                selected={selectedZone !== null ? category.find((cat: BatteryZone) => cat.id === selectedZone)?.name || '전체' : '전체'}
                handleSelected={(e) => handleCategoryChange(e.target.value)}
            />
        </div>
    );
};

export default SensorSearchOption;
