import React from 'react';

type props = {
    children: React.ReactNode;
}
const SensorTableTopContainer = ({children}: props) => {
    return (
        <div className="table-top">
            <div className="sm:level block mt-3">
                {children}
            </div>
        </div>
    );
};

export default SensorTableTopContainer;