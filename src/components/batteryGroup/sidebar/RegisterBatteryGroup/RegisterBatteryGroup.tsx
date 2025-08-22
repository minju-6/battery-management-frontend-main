import React from 'react';
import RegisterBatteryGroupModal
    from "@/components/batteryGroup/sidebar/RegisterBatteryGroup/RegisterBatteryGroupModal";

type Props = {
    isOpen: boolean;
    onClose: () => void;
};

const RegisterBatteryGroup = ({isOpen, onClose}: Props) => {
    return (
        <RegisterBatteryGroupModal isOpen={isOpen} onClose={onClose}/>
    );
};

export default RegisterBatteryGroup;