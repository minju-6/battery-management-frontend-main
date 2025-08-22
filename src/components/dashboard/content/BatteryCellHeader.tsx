import React from 'react';

type BatteryCellHeaderProps = {
    name: string
}

const BatteryCellHeader = ({name}: BatteryCellHeaderProps) => {
    return (
        <div className="level">
            <div className="level-start title-md">{name}</div>
            <div className="level-end text-gray-300">
                <a><i className="fas fa-angle-right"></i><span></span></a>
            </div>
        </div>
    );
};

export default BatteryCellHeader;