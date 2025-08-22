'use client'

import React, {useState} from 'react';
import UpdateBatteryGroup from "@/components/batteryGroup/sidebar/UpdateBatteryGroup/UpdateBatteryGroup";

type Props = {
    id: string
}

const UpdateBatteryGroupTrigger = ({id}: Props) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);

    return (
        <>
            <a className="i-btn-warning" onClick={openModal}>
                <i className="fas fa-pencil-alt"></i>
            </a>
            <UpdateBatteryGroup id={id} isOpen={isModalOpen} onClose={closeModal}/>
        </>
    );
};

export default UpdateBatteryGroupTrigger;