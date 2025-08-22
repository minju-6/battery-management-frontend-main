import React, {ChangeEvent} from 'react';
import BatteryModelGroupModal from "@/components/batteryGroup/sidebar/BatteryModel/BatteryModelGroupModal";

type Props = {
    isOpen: boolean;
    onClose: () => void;
    search: string;
    onChange: (e: ChangeEvent<HTMLInputElement>) => void
};

const BatteryModelGroup = ({isOpen, onClose, search, onChange}: Props) => {
    return (
        <BatteryModelGroupModal isOpen={isOpen} onClose={onClose} search={search} onChange={onChange}/>
    );
};

export default BatteryModelGroup;