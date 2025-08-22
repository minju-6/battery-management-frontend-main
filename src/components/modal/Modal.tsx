import React from 'react';
import ModalHeader from "@/components/modal/ModalHeader";
import ModalCloseButton from "@/components/modal/ModalCloseButton";
import UserForm from "@/components/user/UserForm";

type ModalProps = {
    isOpen: boolean;
    onClose: () => void;
};

const Modal = ({ isOpen, onClose }: ModalProps) => {
    if (!isOpen) return null;

    return (
        <div className="modal-bg" onClick={onClose}>
            <div className="modal modal-md" onClick={(e) => e.stopPropagation()}>
                <div className="modal-box">
                    <ModalHeader label="사용자 추가"/>
                    <UserForm msg="새로운 사용자를 추가합니다." onClose={onClose}/>
                    <ModalCloseButton onClose={onClose}/>
                </div>
            </div>
        </div>
    );
};

export default Modal;
