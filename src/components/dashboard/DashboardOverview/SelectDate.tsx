import React from 'react';
import DatePicker from "@/components/util/DatePicker";

type props = {
    startDate: string
    endDate: string
    onChangeStartDate: (e: React.ChangeEvent<HTMLInputElement>) => void
    onChangeEndDate: (e: React.ChangeEvent<HTMLInputElement>) => void
}

const SelectDate = ({startDate, endDate, onChangeStartDate, onChangeEndDate}: props) => {
    return (
        <div className="sm:level-end block sm:mt-0 mt-3">
            <div className="flex items-center">
                <DatePicker
                    styleName="w-24 sm:w-full"
                    startDate={startDate}
                    endDate={endDate}
                    onChangeStartDate={onChangeStartDate}
                    onChangeEndDate={onChangeEndDate}
                />
            </div>
        </div>
    );
};

export default SelectDate;