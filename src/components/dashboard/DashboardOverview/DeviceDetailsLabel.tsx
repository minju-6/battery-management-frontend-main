import React from 'react';

type DeviceInfoLabelProps = {
    label: string
}
const DeviceDetailsLabel = ({label}: DeviceInfoLabelProps) => {
    return (
        <span className="ml-1">{label}</span>
    );
};

export default DeviceDetailsLabel;