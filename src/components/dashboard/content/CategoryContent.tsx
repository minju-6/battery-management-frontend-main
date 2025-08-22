import React from 'react';
import BatteryList from "@/components/dashboard/content/BatteryList";
import DashBoardDataCnt from "@/components/dashboard/content/DashBoardDataCnt";

type CategoryContentProps = {
    isActive: string
    id: string
    categoryId: number
    selectedEui: string
    onEuiSelected: (eui: string) => void;
    search: string
}

const CategoryContent = ({isActive, id, categoryId, selectedEui, onEuiSelected, search}: CategoryContentProps) => {
    return (
        <div className={`tab-content ${isActive}`} id={id}>
            <div>
                <DashBoardDataCnt
                    categoryId={categoryId}
                    search={search}
                />
                <BatteryList
                    categoryId={categoryId}
                    selectedEui={selectedEui}
                    onEuiSelected={onEuiSelected}
                    search={search}
                />
            </div>
        </div>
    );
};

export default CategoryContent;