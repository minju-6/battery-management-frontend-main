'use client';

import React from 'react';
import ModifyModal from "@/components/user/ModifyModal";
import {UserData} from "@/model/UserData";

type AddUserProps = {
    isOpen: boolean;
    onClose: () => void;
    user: UserData
};

const ModifyUser = ({ isOpen, onClose, user}: AddUserProps) => {
    return (
        <ModifyModal user={user} isOpen={isOpen} onClose={onClose} />
    );
};

export default ModifyUser;
