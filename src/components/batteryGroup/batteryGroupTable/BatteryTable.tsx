import React from 'react';
import BatteryTableHeader from "@/components/batteryGroup/batteryGroupTable/BatteryTableHeader";
import BatteryTableBody from "@/components/batteryGroup/batteryGroupTable/BatteryTableBody";
import {BatteryData} from "@/model/BatteryData";

type Props = {
    filteredBattery: BatteryData[]
    search: string
    id: string
    selectedItems: { id: number; eui: string }[]
    onSelect: (id: number, eui: string) => void
};

const BatteryTable = ({filteredBattery, search, id, selectedItems, onSelect}: Props) => {

    return (
        <div className="table-body">
            <table className="table table-thline table-center">
                <BatteryTableHeader/>
                <BatteryTableBody
                    id={id}
                    filteredBattery={filteredBattery}
                    search={search}
                    selectedItems={selectedItems}
                    onSelect={onSelect}
                />
            </table>
        </div>
    );
};

export default BatteryTable;
