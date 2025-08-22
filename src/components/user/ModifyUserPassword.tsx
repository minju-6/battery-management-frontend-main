import React from 'react';
import {UserData} from "@/model/UserData";
import ModifyPasswordModal from "@/components/user/ModifyPasswordModal";

type props = {
    isOpen: boolean;
    onClose: () => void;
    user: UserData
}
const ModifyUserPassword = ({isOpen, onClose, user}: props) => {
    return (
        <ModifyPasswordModal isOpen={isOpen} onClose={onClose} user={user}/>
    );
};

export default ModifyUserPassword;