'use client'

import React from 'react';
import dayjs from "dayjs";
import {BatteryLog} from "@/model/BatteryData";

type Props = {
    filteredLogs: BatteryLog[]
};

const EventLogItem = ({ filteredLogs }: Props) => {
    if(!filteredLogs) return null

    return (
        <>
            {filteredLogs.map((log: BatteryLog, idx: number) => (
                <tr key={log.id}>
                    <td className="m-td">{idx + 1}</td>
                    <td className="m-td">
                        <span className="text-primary-400">
                            {dayjs(log.createdDate).format('YYYY-MM-DD HH:mm:ss')}
                        </span>
                    </td>
                    <td className="m-td">{log.temp}</td>
                    <td className="m-td">{log.current}</td>
                    <td className="m-td">{log.voltage}</td>
                    <td className="m-td">{log.impedance}</td>
                    <td className="m-td"></td>
                    <td className="m-td"></td>
                </tr>
            ))}
        </>
    );
};

export default EventLogItem;
