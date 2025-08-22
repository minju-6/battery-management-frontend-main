import React, {ChangeEvent, useState} from 'react';
import RegisterBatteryGroup from "@/components/batteryGroup/sidebar/RegisterBatteryGroup/RegisterBatteryGroup";
import BatteryModelGroup from "@/components/batteryGroup/sidebar/BatteryModel/BatteryModelGroup";

const RegisterBatteryGroupTrigger = () => {
    const [isModelModalOpen, setIsModelModalOpen] = useState(false);
    const [isGroupModalOpen, setIsGroupModalOpen] = useState(false);
    const [search, setSearch] = useState("");


    const openModelModal = () => setIsModelModalOpen(true);
    const closeModelModal = () => {
        setIsModelModalOpen(false);
        setSearch("")
    }

    const openGroupModal = () => setIsGroupModalOpen(true);
    const closeGroupModal = () => setIsGroupModalOpen(false);

    return (
        <div className="flex">
            <li className="group-list-li w-3/5">
                <a className="btn btn-outline w-full text-center" onClick={openModelModal}>
                    <i className="fas fa-list mr-1"/>
                    배터리 품목 리스트
                </a>
                <BatteryModelGroup isOpen={isModelModalOpen} onClose={closeModelModal} search={search} onChange={(e: ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}/>
            </li>
            <li className="group-list-li w-2/5">
                <a className="btn btn-outline w-full text-center" onClick={openGroupModal}>
                    <i className="fas fa-plus-circle mr-1"/>
                    그룹추가
                </a>
                <RegisterBatteryGroup isOpen={isGroupModalOpen} onClose={closeGroupModal}/>
            </li>
        </div>
    );
};

export default RegisterBatteryGroupTrigger;