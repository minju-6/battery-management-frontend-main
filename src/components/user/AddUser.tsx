'use client';

import React from 'react';
import Modal from "@/components/modal/Modal";

type AddUserProps = {
    isOpen: boolean;
    onClose: () => void;
};

const AddUser = ({ isOpen, onClose }: AddUserProps) => {
    return (
        <Modal isOpen={isOpen} onClose={onClose} />
    );
};

export default AddUser;
