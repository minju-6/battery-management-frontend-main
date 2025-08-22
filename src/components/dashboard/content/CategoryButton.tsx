import React from 'react';

type CategoryButtonProps = {
    isActive: string
    dataClass: string
    label: string
    onClick: () => void
}

const CategoryButton = ({isActive, dataClass, label, onClick}: CategoryButtonProps) => {
    return (
        <button className={`tab-button ${isActive}`} data-tab={dataClass} onClick={onClick}>
            {label}
        </button>
    );
};

export default CategoryButton;