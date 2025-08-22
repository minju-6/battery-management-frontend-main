import React from 'react';

type props = {
    styleName?: string;
    selectedDate?: string;
    onChangeDate?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    minDate: string
}
const EndDatePicker = ({minDate, styleName, onChangeDate, selectedDate}: props) => {
    return (
        <input
            className={`input input-sm ${styleName}`}
            type="date"
            onChange={onChangeDate}
            min={minDate}
            defaultValue={selectedDate}
        />
    );
};

export default EndDatePicker;