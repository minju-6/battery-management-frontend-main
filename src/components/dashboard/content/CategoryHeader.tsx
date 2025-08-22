import React, {ChangeEvent} from 'react';
import CategoryList from "@/components/dashboard/content/CategoryList";
import BatterySearch from "@/components/dashboard/content/BatterySearch";

type CategoryHeaderProps = {
    categoryId: number
    onCategoryChange: (deviceCategory: number) => void
    search: string
    onChange: (e: ChangeEvent<HTMLInputElement>) => void
}

const CategoryHeader = ({categoryId, onCategoryChange, search, onChange}: CategoryHeaderProps) => {
    return (
        <div className="tabs-heard">
            <div className="sm:w-10/12 w-full">
                <div className="w-full overflow-x-auto">
                    <div className="tab-buttons">
                        <CategoryList categoryId={categoryId} onCategoryChange={onCategoryChange} />
                    </div>
                </div>
            </div>
            <BatterySearch
                search={search}
                onChange={onChange}
            />
        </div>

    );
};

export default CategoryHeader;