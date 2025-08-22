import React, {ChangeEvent} from 'react';
import SearchIcon from "@/components/dashboard/content/SearchIcon";

type props = {
    search: string
    onChange: (e: ChangeEvent<HTMLInputElement>) => void
}
const BatterySearch = ({search, onChange}: props) => {
    return (
        <div className="battery-schbox">
            <div className="h-full flex items-center">
                <div className="form-group">
                    <div className="input-group">
                        <input
                            id="batterySearch"
                            type="text"
                            className="input input-lg"
                            placeholder="검색"
                            value={search}
                            onChange={onChange}
                        />
                        <SearchIcon/>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BatterySearch;