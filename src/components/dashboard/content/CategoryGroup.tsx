import React, {ChangeEvent} from 'react';
import CategoryHeader from "@/components/dashboard/content/CategoryHeader";
import CategoryContent from "@/components/dashboard/content/CategoryContent";

type CategoryGroupProps = {
    categoryId: number
    selectedEui: string
    onEuiSelected: (eui: string) => void;
    onCategoryChange: (deviceCategory: number) => void;
    search: string
    onChange: (e: ChangeEvent<HTMLInputElement>) => void
};

const CategoryGroup = ({categoryId, selectedEui, onEuiSelected, onCategoryChange, onChange, search}: CategoryGroupProps) => {
    return (
        <div className="main-group-area">
            <div className="inner">
                <div>
                    <div className="tabs-line">
                        <CategoryHeader
                            categoryId={categoryId}
                            onCategoryChange={onCategoryChange}
                            search={search}
                            onChange={onChange}
                        />
                        <CategoryContent
                            categoryId={categoryId}
                            isActive="active"
                            id="tab1"
                            selectedEui={selectedEui}
                            onEuiSelected={onEuiSelected}
                            search={search}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CategoryGroup;