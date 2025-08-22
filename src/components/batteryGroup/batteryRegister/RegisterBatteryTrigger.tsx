'use client'

import React, {useState} from 'react';
import RegisterBatteryCell from "@/components/batteryGroup/batteryRegister/RegisterBatteryCell";

type props = {
    id: string
}

const RegisterBatteryTrigger = ({id}: props) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);

    return (
        <>
            <button className="btn btn-secondary" onClick={openModal}>
                <i className="fas fa-window-maximize"/>배터리 등록
            </button>
            <RegisterBatteryCell id={id} isOpen={isModalOpen} onClose={closeModal}/>
        </>
    );
};

export default RegisterBatteryTrigger;