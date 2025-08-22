'use client'

import React, {ChangeEvent} from 'react';
import SensorTableTopContainer from "@/components/sensor/SensorTableTopContainer";
import DatePickerContainer from "@/components/util/DatePickerContainer";
import SensorSearchOption from "@/components/sensor/SensorSearchOption";
import SearchOptionInputContainer from "@/components/sensor/SearchOptionInputContainer";
import SensorTableDatePicker from "@/components/sensor/SensorTableDatePicker";

type SensorTableTopProps = {
    selectedStatus: string
    setSelectedStatus: (status: string) => void
    selectedZone: number
    setSelectedZone: (zone: number) => void
    search: string
    onChange: (e: ChangeEvent<HTMLInputElement>) => void
    startDate: string
    endDate: string
    onChangeStartDate: (e: React.ChangeEvent<HTMLInputElement>) => void
    onChangeEndDate: (e: React.ChangeEvent<HTMLInputElement>) => void
}

const SensorTableTop = ({
                            selectedStatus, setSelectedZone,
                            selectedZone, setSelectedStatus,
                            search, onChange, startDate, endDate,
                            onChangeStartDate, onChangeEndDate
}: SensorTableTopProps) => {
    return (
        <SensorTableTopContainer>
            <DatePickerContainer>
                <SensorTableDatePicker
                    className="flex justify-between"
                    styleName="flex-1 sm: "
                    startDate={startDate}
                    endDate={endDate}
                    onChangeStartDate={onChangeStartDate}
                    onChangeEndDate={onChangeEndDate}
                />
            </DatePickerContainer>
            <div className="sm:level-end sm:mt-0 mt-3 sm:gap-2">
                <SensorSearchOption
                    selectedStatus={selectedStatus}
                    setSelectedStatus={setSelectedStatus}
                    selectedZone={selectedZone}
                    setSelectedZone={setSelectedZone}
                    cName="sm:flex"/>
                <SearchOptionInputContainer
                    search={search}
                    onChange={onChange}
                />
            </div>
        </SensorTableTopContainer>
    );
};

export default SensorTableTop;