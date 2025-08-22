import React, {useState} from 'react';
import {BatteryData} from "@/model/BatteryData";
import UpdateBatteryCell from "@/components/batteryGroup/batteryDetails/UpdateBatteryCell";

type props = {
    battery: BatteryData
}

const UpdateBatteryTrigger = ({battery}: props) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);

    return (
        <>
            <button className="i-btn-primary" onClick={openModal}>
                <i className="fas fa-search"></i>
            </button>
            <UpdateBatteryCell battery={battery} isOpen={isModalOpen} onClose={closeModal}/>
        </>
    );
};

export default UpdateBatteryTrigger;