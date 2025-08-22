import React from 'react';
import CaptionMsg from "@/components/batteryGroup/sidebar/CaptionMsg";
import BatteryGroupList from "@/components/batteryGroup/sidebar/BatteryGroupList";

type props = {
    id: string
    selectedGroup: number
};

const BatteryGroupSidebar = ({ id, selectedGroup }: props) => {
    return (
        <div className="sm:w-3/12 w-full sm:mx-0 mx-2">
            <div className="w-full">
                <CaptionMsg
                    cName="text-xs py-2 text-secondary"
                    msg="새로운 배터리 그룹을 추가하거나 기존 그룹을 선택하여 관리하세요."
                />
                <BatteryGroupList
                    id={id}
                    selectedGroup={selectedGroup}
                />
            </div>
        </div>
    );
};

export default BatteryGroupSidebar;
