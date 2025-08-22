import React from 'react';
import ModalHeader from "@/components/modal/ModalHeader";
import ModalCloseButton from "@/components/modal/ModalCloseButton";
import {UserData} from "@/model/UserData";
import UserUpdateForm from "@/components/user/UserUpdateForm";

type ModalProps = {
    isOpen: boolean;
    onClose: () => void;
    user: UserData
};

const ModifyModal = ({ isOpen, onClose, user }: ModalProps) => {
    if (!isOpen) return null;

    return (
        <div className="modal-bg" onClick={onClose}>
            <div className="modal modal-md" onClick={(e) => e.stopPropagation()}>
                <div className="modal-box">
                    <ModalHeader label="사용자 수정"/>
                    <UserUpdateForm user={user} msg="사용자 정보를 수정합니다." onClose={onClose}/>
                    <ModalCloseButton onClose={onClose} />
                </div>
            </div>
        </div>
    );
};

export default ModifyModal;
