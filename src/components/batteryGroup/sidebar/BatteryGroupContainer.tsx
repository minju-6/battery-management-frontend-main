import React from 'react';
import BatteryGroupIcon from "@/components/batteryGroup/sidebar/BatteryGroupIcon";
import BatteryGroupName from "@/components/batteryGroup/sidebar/BatteryGroupName";

type props = {
    groupName: string
}
const BatteryGroupContainer = ({groupName}: props) => {
    return (
        <div className="flex items-center">
            <BatteryGroupIcon/>
            <BatteryGroupName groupName={groupName}/>
        </div>
    );
};

export default BatteryGroupContainer;