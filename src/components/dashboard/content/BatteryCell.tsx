'use client'

import React from 'react';
import BatteryCellHeader from "@/components/dashboard/content/BatteryCellHeader";
import BatteryInfo from "@/components/dashboard/content/BatteryInfo";
import {BatteryData} from "@/model/BatteryData";

type BatteryCellProps = {
    cell: BatteryData
    onClick: () => void
    isSelected: boolean
}

const BatteryCell = ({cell, onClick, isSelected}: BatteryCellProps) => {
    const {temp, voltage, name, current, impedance, status} = cell;
    const getStatusClass = () => {
        if (status === 'WARNING') {
            return `battery-warning ${isSelected ? 'battery-warning-active' : ''}`;
        }
        if (status === 'FAIL') {
            return `battery-error ${isSelected ? 'battery-error-active' : ''}`;
        }
        return isSelected ? 'battery-active' : '';
    };

    return (
        <div className={`battery group ${getStatusClass()}`} onClick={onClick}>
            <div
                className="battery-toggle group-hover:bg-primary-50 dark:group-hover:bg-[#245D81]">
            </div>
            <BatteryCellHeader name={name}/>
            <div className="level mt-1">
                <BatteryInfo containerClass="battery-box-t" bgClass="" iconClass="fas fa-thermometer-empty" label="온도"
                             value={temp.value}/>
                <BatteryInfo containerClass="battery-box-a" bgClass=" " iconClass="fas fa-code-branch" label="전류"
                             value={current.value}/>
                <BatteryInfo containerClass="battery-box-v" bgClass="bg-warning" iconClass="fas fa-bolt" label="전압"
                             value={voltage.value}/>
            </div>
        </div>
    );
};

export default BatteryCell;