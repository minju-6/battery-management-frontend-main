import React from 'react';
import CheckBox from "@/components/batteryGroup/batteryGroupTable/CheckBox";
import DeviceDetailsStatus from "@/components/dashboard/DashboardOverview/DeviceDetailsStatus";
import {BatteryData} from "@/model/BatteryData";
import UpdateBatteryTrigger from "@/components/batteryGroup/batteryDetails/UpdateBatteryTrigger";

type Props = {
    filteredBattery: BatteryData[]
    search: string
    id: string
    selectedItems: { id: number; eui: string }[]
    onSelect: (id: number, eui: string) => void
};

const BatteryTableBody = ({ filteredBattery, search, onSelect, selectedItems }: Props) => {
    const filteredData = filteredBattery.filter(battery =>
        battery.eui.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <tbody>
        {filteredData.map((battery) => (
            <tr key={battery.id}>
                <CheckBox
                    idx={battery.id}
                    cValue="mt-1"
                    onChange={() => onSelect(battery.id, battery.eui)}
                    checked={selectedItems.some(item => item.id === battery.id)}
                />
                <td>{filteredData.indexOf(battery) + 1}</td>
                <td><a><span className="font-bold">{battery.eui}</span></a></td>
                <td><DeviceDetailsStatus statusType={battery.status === 'FAIL' ? '경고' : battery.status === 'WARNING' ? '주의' : '정상'} /></td>
                <td className="m-hidden">{battery.createdDate ? battery.createdDate.split('T')[0] : ''}</td>
                <td>
                    <UpdateBatteryTrigger battery={battery}/>
                </td>
            </tr>
        ))}
        </tbody>
    );
};

export default BatteryTableBody;