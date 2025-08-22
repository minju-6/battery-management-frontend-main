'use client'

import React, {useEffect, useState} from 'react';
import CategoryButton from "@/components/dashboard/content/CategoryButton";
import useBatteryGroupListFetch from "@/components/hooks/useBatteryGroupListFetch";
import {BatteryZone} from "@/model/BatteryData";

type CategoryListProps = {
    categoryId: number
    onCategoryChange: (deviceCategory: number) => void
}

const CategoryList = ({onCategoryChange}: CategoryListProps) => {
    const {data, error, isLoading} = useBatteryGroupListFetch();

    const [selectedCategory, setSelectedCategory] = useState<number | undefined>(undefined);

    useEffect(() => {
        if (data && data.body.length > 0) {
            setSelectedCategory(data.body[0].id);
        }
    }, [data]);

    if (isLoading) return <div>Loading...</div>;
    if (error) return <div>Error: {error.message}</div>;


    const handleClick = (deviceCategory: number) => {
        setSelectedCategory(deviceCategory)
        onCategoryChange(deviceCategory)
    }


    return (
        <>
            {data.body.map((group: BatteryZone, idx: number) => (
                <React.Fragment key={idx}>
                    <CategoryButton
                        isActive={selectedCategory === group.id ? "active" : ""}
                        dataClass={`tab${idx+1}`}
                        label={group.name}
                        onClick={() => handleClick(group.id)}
                    />
                </React.Fragment>
            ))}
        </>

    );
};

export default CategoryList;
