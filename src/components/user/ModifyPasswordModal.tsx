import React from 'react';
import {UserData} from "@/model/UserData";
import ModalHeader from "@/components/modal/ModalHeader";
import ModalCloseButton from "@/components/modal/ModalCloseButton";
import ModifyPasswordForm from "@/components/user/ModifyPasswordForm";

type props = {
    isOpen: boolean;
    onClose: () => void;
    user: UserData
};

const ModifyPasswordModal = ({isOpen, onClose, user}: props) => {
    if (!isOpen) return null;
    return (
        <div className="modal-bg" onClick={onClose}>
            <div className="modal modal-md" onClick={(e) => e.stopPropagation()}>
                <div className="modal-box">
                    <ModalHeader label="비밀번호 수정"/>
                    <ModifyPasswordForm user={user} msg="비밀번호를 수정합니다." onClose={onClose}/>
                    <ModalCloseButton onClose={onClose}/>
                </div>
            </div>
        </div>
    );
};

export default ModifyPasswordModal;