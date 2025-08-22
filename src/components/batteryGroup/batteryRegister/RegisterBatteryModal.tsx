import React from 'react';
import ModalHeader from "@/components/modal/ModalHeader";
import ModalCloseButton from "@/components/modal/ModalCloseButton";
import RegisterBatteryForm from "@/components/batteryGroup/batteryRegister/RegisterBatteryForm";

type ModalProps = {
    isOpen: boolean;
    onClose: () => void;
    id: string
};

const RegisterBatteryModal = ({isOpen, onClose, id}: ModalProps) => {
    if (!isOpen) return null;

    return (
        <div className="modal-bg" onClick={onClose}>
            <div className="modal modal-md" onClick={(e) => e.stopPropagation()}>
                <div className="modal-box">
                    <ModalHeader label="배터리 등록"/>
                    <RegisterBatteryForm msg="새로운 배터리를 등록합니다." onClose={onClose} id={id}/>
                    <ModalCloseButton onClose={onClose}/>
                </div>
            </div>
        </div>
    );
};

export default RegisterBatteryModal;