'use client';

import React, { useState } from 'react';
import AddUser from "@/components/user/AddUser";

const AddUserTrigger = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);

    return (
        <>
            <button className="btn btn-secondary" onClick={openModal}>
                <i className="fas fa-user"></i> 사용자 등록
            </button>
            <AddUser isOpen={isModalOpen} onClose={closeModal} />
        </>
    );
};

export default AddUserTrigger;