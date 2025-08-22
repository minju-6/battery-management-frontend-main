import React from 'react';

type props = {
    styleName?: string;
    selectedDate?: string;
    onChangeDate?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    maxDate: string
}
const SelectDatePicker = ({maxDate, styleName, onChangeDate, selectedDate}: props) => {
    return (
        <input
            className={`input input-sm ${styleName}`}
            type="date"
            onChange={onChangeDate}
            defaultValue={selectedDate}
            max={maxDate}
        />
    );
};

export default SelectDatePicker;