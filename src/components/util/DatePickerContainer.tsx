import React from 'react';

type props = {
    children: React.ReactNode
}
const DatePickerContainer = ({children}: props) => {
    return (
        <div className="sm:level-start block">
            <div className="flex items-center gap-x-3">
                {children}
            </div>
        </div>
    );
};

export default DatePickerContainer;