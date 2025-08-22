import React, {ChangeEvent} from 'react';
import CommandSearchOption from "@/components/command/CommandSearchOption";
import DatePickerContainer from "@/components/util/DatePickerContainer";
import SensorTableDatePicker from "@/components/sensor/SensorTableDatePicker";
import SensorTableTopContainer from "@/components/sensor/SensorTableTopContainer";
import SearchOptionInputContainer from "@/components/sensor/SearchOptionInputContainer";

type Props = {
    selectedCommandType: string
    setSelectedCommandType: (commandType: string) => void
    selectedActions: string
    setSelectedActions: (action: string) => void
    search: string
    onChange: (e: ChangeEvent<HTMLInputElement>) => void
    startDate: string
    endDate: string
    onChangeStartDate: (e: React.ChangeEvent<HTMLInputElement>) => void
    onChangeEndDate: (e: React.ChangeEvent<HTMLInputElement>) => void
}

const CommandTableTop = ({selectedCommandType, setSelectedCommandType, selectedActions, setSelectedActions,
                         search, onChange, startDate, endDate, onChangeStartDate, onChangeEndDate}: Props) => {
    return (
        <>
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
            <CommandSearchOption
                selectedCommandType={selectedCommandType}
                setSelectedCommandType={setSelectedCommandType}
                selectedActions={selectedActions}
                setSelectedActions={setSelectedActions}
                cName="sm:flex"
            />
                    <SearchOptionInputContainer
                        search={search}
                        onChange={onChange}
                    />
                </div>
            </SensorTableTopContainer>
        </>
    );
};

export default CommandTableTop;