import React from 'react';

type BatteryIconProps = {
    iconClass: string
    bgClass?: string
}

const BatteryIcon = ({ iconClass, bgClass }: BatteryIconProps) => {
    return (
        <div className={`i-box ${bgClass}`}>
            <i className={iconClass}></i>
        </div>
    );
};

export default BatteryIcon;
