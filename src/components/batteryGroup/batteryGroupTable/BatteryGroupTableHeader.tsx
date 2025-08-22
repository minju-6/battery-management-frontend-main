import React from 'react';
import DataResultContainer from "@/components/batteryGroup/batteryGroupTable/DataResultContainer";
import BatteryGroupDataCnt from "@/components/batteryGroup/batteryGroupTable/BatteryGroupDataCnt";
import BatteryGroupSearch from "@/components/batteryGroup/batteryGroupTable/BatteryGroupSearch";
import {BatteryData} from "@/model/BatteryData";

type props = {
    filteredBattery: BatteryData[];
    search: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

const BatteryGroupTableHeader = ({filteredBattery, search, onChange}: props) => {
    return (
        <div className="table-top">
            <div className="sm:level block mt-3">
                <DataResultContainer>
                    <BatteryGroupDataCnt
                        filteredBattery={filteredBattery}
                        search={search}
                    />
                </DataResultContainer>
                <BatteryGroupSearch search={search} onChange={onChange}/>
            </div>
        </div>
    );
};

export default BatteryGroupTableHeader;
