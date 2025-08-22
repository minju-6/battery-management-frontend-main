import React from 'react';
import UpdateBatteryGroupModal from "@/components/batteryGroup/sidebar/UpdateBatteryGroup/UpdateBatteryGroupModal";

type Props = {
    id: string
    isOpen: boolean;
    onClose: () => void;
};

const UpdateBatteryGroup = ({id, isOpen, onClose}: Props) => {
    return (
        <UpdateBatteryGroupModal id={id} isOpen={isOpen} onClose={onClose}/>
    );
};

export default UpdateBatteryGroup;