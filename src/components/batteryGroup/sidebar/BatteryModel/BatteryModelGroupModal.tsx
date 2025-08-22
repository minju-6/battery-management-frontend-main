import React, {ChangeEvent} from 'react';
import ModalHeader from "@/components/modal/ModalHeader";
import ModalCloseButton from "@/components/modal/ModalCloseButton";
import BatteryModelGroupForm from "@/components/batteryGroup/sidebar/BatteryModel/BatteryModelGroupForm";

type ModalProps = {
    isOpen: boolean;
    onClose: () => void;
    search: string
    onChange: (e: ChangeEvent<HTMLInputElement>) => void
};

const BatteryModelGroupModal = ({isOpen, onClose, search, onChange}: ModalProps) => {
    if (!isOpen) return null;

    return (
        <div className="modal-bg" onClick={onClose}>
            <div className="modal modal-md" onClick={(e) => e.stopPropagation()}>
                <div className="modal-box h-2/3 p-3">
                    <ModalHeader label="배터리 품목 리스트"/>
                    <BatteryModelGroupForm onClose={onClose} search={search} onChange={onChange}/>
                    <ModalCloseButton onClose={onClose}/>
                </div>
            </div>
        </div>
    );
};

export default BatteryModelGroupModal;