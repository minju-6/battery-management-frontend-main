import React from 'react';

type DeviceInfoIconProps = {
    iconClass: string
}
const DeviceDetailsIcon = ({iconClass}: DeviceInfoIconProps) => {
    return (
        <span className="text-xs"><i className={iconClass}></i></span>
    );
};

export default DeviceDetailsIcon;