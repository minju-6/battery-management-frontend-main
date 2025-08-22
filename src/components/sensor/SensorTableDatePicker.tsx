import React from 'react';
import SelectDatePicker from "@/components/util/SelectDatePicker";
import EndDatePicker from "@/components/util/EndDatePicker";
import dayjs from "dayjs";

type props = {
    className?: string
    styleName?: string
    startDate: string
    endDate: string
    onChangeStartDate: (e: React.ChangeEvent<HTMLInputElement>) => void
    onChangeEndDate: (e: React.ChangeEvent<HTMLInputElement>) => void
}
const SensorTableDatePicker = ({className, styleName, startDate, endDate, onChangeStartDate, onChangeEndDate}: props) => {
    const maxDate = dayjs().format('YYYY-MM-DD');

    return (
        <div className="date-input">
            <div className={`flex ${className}`}>
                <SelectDatePicker
                    maxDate={maxDate}
                    styleName={styleName}
                    selectedDate={startDate}
                    onChangeDate={onChangeStartDate}
                />
                <span className="p-1">-</span>
                <EndDatePicker
                    minDate={startDate}
                    styleName={styleName}
                    selectedDate={endDate}
                    onChangeDate={onChangeEndDate}
                />
            </div>
        </div>
    );
};

export default SensorTableDatePicker;