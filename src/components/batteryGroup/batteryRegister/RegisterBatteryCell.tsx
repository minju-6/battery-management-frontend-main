import React from 'react';
import RegisterBatteryModal from "@/components/batteryGroup/batteryRegister/RegisterBatteryModal";

type props = {
    isOpen: boolean;
    onClose: () => void;
    id: string
};

const RegisterBatteryCell = ({isOpen, onClose, id}: props) => {
    return (
        <RegisterBatteryModal isOpen={isOpen} onClose={onClose} id={id}/>
    );
};

export default RegisterBatteryCell;