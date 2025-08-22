'use client'

import React from 'react';
import BatteryGroupContainer from "@/components/batteryGroup/sidebar/BatteryGroupContainer";
import EditButtonGroup from "@/components/button/EditButtonGroup";

type Props = {
    isActive: boolean;
    groupName: string;
    onClick: () => void;
    onDelClick: () => void;
    groupId: string;
}

const BatteryGroupBody = ({ isActive, groupName, onClick, onDelClick, groupId }: Props) => {
    const activeStyle = isActive ? "active": ""

    return (
        <li className={`group-list-li ${activeStyle}`} onClick={onClick}>
                <BatteryGroupContainer groupName={groupName}/>
            <EditButtonGroup id={groupId} onDelClick={onDelClick}/>
        </li>
    );
};

export default BatteryGroupBody;
