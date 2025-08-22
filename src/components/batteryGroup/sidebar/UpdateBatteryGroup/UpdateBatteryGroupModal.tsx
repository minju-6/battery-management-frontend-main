import React from 'react';
import ModalHeader from "@/components/modal/ModalHeader";
import ModalCloseButton from "@/components/modal/ModalCloseButton";
import UpdateBatteryGroupForm from "@/components/batteryGroup/sidebar/UpdateBatteryGroup/UpdateBatteryGroupForm";

type ModalProps = {
    id: string
    isOpen: boolean;
    onClose: () => void;
};

const UpdateBatteryGroupModal = ({id, isOpen, onClose}: ModalProps) => {
    if (!isOpen) return null;

    return (
        <div className="modal-bg" onClick={onClose}>
            <div className="modal modal-md" onClick={(e) => e.stopPropagation()}>
                <div className="modal-box">
                    <ModalHeader label="그룹 수정"/>
                    <UpdateBatteryGroupForm id={id} msg="그룹 정보를 수정합니다." onClose={onClose}/>
                    <ModalCloseButton onClose={onClose}/>
                </div>
            </div>
        </div>
    );
};

export default UpdateBatteryGroupModal;