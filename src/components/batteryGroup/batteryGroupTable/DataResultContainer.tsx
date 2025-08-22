import React from 'react';

type props = {
    children: React.ReactNode;
}
const DataResultContainer = ({children}: props) => {
    return (
        <div className="level-start">
            <div className="flex items-center gap-x-3">
                {children}
            </div>
        </div>
    );
};

export default DataResultContainer;