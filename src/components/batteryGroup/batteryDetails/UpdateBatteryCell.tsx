import React from 'react';
import {BatteryData} from "@/model/BatteryData";
import UpdateBatteryModal from "@/components/batteryGroup/batteryDetails/UpdateBatteryModal";

type props = {
    isOpen: boolean;
    onClose: () => void;
    battery: BatteryData
};

const UpdateBatteryCell = ({isOpen, onClose, battery}: props) => {
    return (
        <UpdateBatteryModal isOpen={isOpen} onClose={onClose} battery={battery}/>
    );
};

export default UpdateBatteryCell;