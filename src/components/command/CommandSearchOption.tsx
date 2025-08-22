import React from 'react';
import SearchOption from "@/components/util/SearchOption";

type Props = {
    cName?: string;
    selectedCommandType: string
    setSelectedCommandType: (commandType: string) => void
    selectedActions: string
    setSelectedActions: (action: string) => void
}

const CommandSearchOption = ({cName, selectedCommandType, setSelectedCommandType, selectedActions, setSelectedActions}: Props) => {
    const getCommandLabel = (commandType: string) => {
        if (commandType.includes('PULSE_START')) return '황산염 제거 시작';
        if (commandType.includes('PULSE_STOP')) return '황산염 제거 중지';
        if (commandType.includes('CELL_BALANCING_START')) return '셀 밸런싱 시작';
        if (commandType.includes('CELL_BALANCING_STOP')) return '셀 밸런싱 중지';
        return '전체';
    };

    const handleCommandChange = (command: string) => {
        switch(command) {
            case '황산염 제거 시작':
                setSelectedCommandType('PULSE_START');
                break;
            case '황산염 제거 중지':
                setSelectedCommandType('PULSE_STOP');
                break;
            case '셀 밸런싱 시작':
                setSelectedCommandType('CELL_BALANCING_START');
                break;
            case '셀 밸런싱 중지':
                setSelectedCommandType('CELL_BALANCING_STOP');
                break;
            default:
                setSelectedCommandType('');
        }
    };

    const handleActionChange = (action: string) => {
        switch (action){
            case 'PROCESSED':
                setSelectedActions('PROCESSED')
                break;
            case '전체':
                setSelectedActions('')
                break;
            case 'REQUEST':
                setSelectedActions('REQUEST')
                break;
        }

    }

    return (
        <>
            <div className={`${cName} flex items-center`}>
                <SearchOption
                    label="명령"
                    options={['전체', '황산염 제거 시작', '황산염 제거 중지', '셀 밸런싱 시작', '셀 밸런싱 중지']}
                    sName="select-sm"
                    selected={getCommandLabel(selectedCommandType)}
                    handleSelected={(e) => handleCommandChange(e.target.value)}
                />
                <SearchOption
                    label="상태"
                    options={['전체', 'PROCESSED', 'REQUEST']}
                    sName="select-sm"
                    selected={selectedActions}
                    handleSelected={(e) => handleActionChange(e.target.value)}
                />
            </div>
        </>
    );
};

export default CommandSearchOption;