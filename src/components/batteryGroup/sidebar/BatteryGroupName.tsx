import React from 'react';

type BatteryGroupNameProps = {
    groupName: string;
}
const BatteryGroupName = ({groupName}: BatteryGroupNameProps) => {
    return (
        <span className="ml-2">{groupName}</span>
    );
};

export default BatteryGroupName;