import React from 'react';
import ModalHeader from "@/components/modal/ModalHeader";
import ModalCloseButton from "@/components/modal/ModalCloseButton";
import {BatteryData} from "@/model/BatteryData";
import UpdateBatteryForm from "@/components/batteryGroup/batteryDetails/UpdateBatteryForm";

type ModalProps = {
    isOpen: boolean;
    onClose: () => void;
    battery: BatteryData
};

const UpdateBatteryModal = ({isOpen, onClose, battery}: ModalProps) => {
    if (!isOpen) return null;

    return (
        <div className="modal-bg" onClick={onClose}>
            <div className="modal modal-md" onClick={(e) => e.stopPropagation()}>
                <div className="modal-box">
                    <ModalHeader label="배터리 수정"/>
                    <UpdateBatteryForm battery={battery} msg="배터리 정보를 수정합니다." onClose={onClose}/>
                    <ModalCloseButton onClose={onClose}/>
                </div>
            </div>
        </div>
    );
};

export default UpdateBatteryModal;