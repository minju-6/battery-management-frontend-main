import React from 'react';
import {DeviceCommand} from "@/model/DeviceCommand";
import dayjs from "dayjs";

type props = {
    filteredData: DeviceCommand[];
}
const CommandTable = ({filteredData}: props) => {
    const getCommandLabel = (command: string) => {
        if (command.startsWith('PULSE_START')) return '황산염 제거 시작';
        if (command.startsWith('PULSE_STOP')) return '황산염 제거 중지';
        if (command.startsWith('CELL_BALANCING_START')) return '셀 밸런싱 시작';
        if (command.startsWith('CELL_BALANCING_STOP')) return '셀 밸런싱 중지';
        return command;
    }

    const getActionLabel = (action: string) => {
        if (action.includes('PROCESSED')) return 'PROCESSED';
        if (action.includes('REQUEST')) return 'REQUEST'
        return '';
    }

    const getActionClass = (action: string) => {
        if(action === 'PROCESSED') return 'badge-lightblue'
        if (action === 'REQUEST') return 'badge-lightpink';
        return '';
    }
    
    return (
        <>
            {filteredData?.map((device: DeviceCommand, idx: number) => {
                const commandLabel = getCommandLabel(device.command);
                const actionLabel = getActionLabel(device.command);
                return (
                    <tbody key={idx}>
                    <tr>
                        <td><span className="m-text-gray"></span>{idx + 1}</td>
                        <td><span
                            className="m-text-gray"></span>{dayjs(device.createdDate).format('YYYY-MM-DD HH:mm:ss')}
                        </td>
                        <td><span className="m-text-gray"></span><span
                            className="font-bold">{device.eui}</span></td>
                        <td><span className="m-text-gray"></span>
                            <span className={`font-bold`}>
                                        {commandLabel}</span></td>
                        <td><span className="m-text-gray"></span>
                            <span
                                className={`badge badge-lg ${getActionClass(actionLabel)} font-bold`}>
                                        {actionLabel}</span></td>
                    </tr>
                    </tbody>
                );
            })}
        </>

    );
};

export default CommandTable;