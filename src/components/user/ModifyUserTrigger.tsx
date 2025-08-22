'use client';

import React, {useState} from 'react';
import ModifyUser from "@/components/user/ModifyUser";
import {UserData} from "@/model/UserData";
import ModifyUserPassword from "@/components/user/ModifyUserPassword";

type props = {
    user: UserData
}
const ModifyUserTrigger = ({user}: props) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editPassword, setEditPassword] = useState(false);

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);
    const openEditPasswordModal = () => setEditPassword(true);
    const closeEditPasswordModal = () => setEditPassword(false);

    return (
        <>
            <button className="i-btn-warning" onClick={openModal}>
                <i className="fas fa-pencil-alt"></i>
            </button>
            <ModifyUser user={user} isOpen={isModalOpen} onClose={closeModal}/>
            <button className="i-btn-warning" onClick={openEditPasswordModal}>
                <i className="fas fa-solid fa-key" />
            </button>
            <ModifyUserPassword user={user} isOpen={editPassword} onClose={closeEditPasswordModal}/>
        </>
    );
};

export default ModifyUserTrigger;