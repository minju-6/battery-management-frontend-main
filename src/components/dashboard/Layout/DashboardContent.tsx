import React, {ChangeEvent} from 'react';
import CategoryGroup from "@/components/dashboard/content/CategoryGroup";

type DashboardContentProps = {
    categoryId: number
    selectedEui: string
    onEuiSelected: (eui: string) => void;
    onCategoryChange: (deviceCategory: number) => void;
    search: string
    onChange: (e: ChangeEvent<HTMLInputElement>) => void
};

const DashboardContent = ({categoryId, selectedEui, onEuiSelected, onCategoryChange, onChange, search}: DashboardContentProps) => {
    return (
        <>
            <CategoryGroup
                categoryId={categoryId}
                selectedEui={selectedEui}
                onEuiSelected={onEuiSelected}
                onCategoryChange={onCategoryChange}
                search={search}
                onChange={onChange}
            />
        </>
    );
};

export default DashboardContent;