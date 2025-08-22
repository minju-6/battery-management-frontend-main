import React from 'react';
import BatteryIcon from "@/components/dashboard/content/BatteryIcon";

type BatteryInfoProps = {
    iconClass: string
    label: string
    value: number
    bgClass: string
    containerClass: string
}

const BatteryInfo = ({iconClass, label, value, bgClass, containerClass}: BatteryInfoProps) => {
    return (
        <>
            <div className={containerClass}>
                <BatteryIcon iconClass={iconClass} bgClass={bgClass}/>
                <div>{label}</div>
                <div className="txt">{value}</div>
            </div>
        </>
    );
};

export default BatteryInfo;