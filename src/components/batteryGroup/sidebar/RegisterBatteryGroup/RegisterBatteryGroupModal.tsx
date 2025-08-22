import React from 'react';
import ModalHeader from "@/components/modal/ModalHeader";
import ModalCloseButton from "@/components/modal/ModalCloseButton";
import RegisterBatteryGroupForm from "@/components/batteryGroup/sidebar/RegisterBatteryGroup/RegisterBatteryGroupForm";

type ModalProps = {
    isOpen: boolean;
    onClose: () => void;
};

const RegisterBatteryGroupModal = ({isOpen, onClose}: ModalProps) => {
    if (!isOpen) return null;

    return (
        <div className="modal-bg" onClick={onClose}>
            <div className="modal modal-md" onClick={(e) => e.stopPropagation()}>
                <div className="modal-box">
                    <ModalHeader label="그룹 추가"/>
                    <RegisterBatteryGroupForm msg="새로운 그룹을 등록합니다." onClose={onClose}/>
                    <ModalCloseButton onClose={onClose}/>
                </div>
            </div>
        </div>
    );
};

export default RegisterBatteryGroupModal;