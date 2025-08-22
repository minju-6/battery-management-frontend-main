import React from 'react';
import SearchInputBox from "@/components/util/SearchInputBox";

type Props = {
    search: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

const BatteryGroupSearch = ({ search, onChange }: Props) => {
    return (
        <div className="sm:level-end block sm:mt-0">
            <div className="flex items-center">
                <SearchInputBox
                    tClass="text"
                    cName="relative flex items-center text-center sm:w-[200px] w-full"
                    iName="input-sm ml-4"
                    hName="검색"
                    value={search}
                    onChange={onChange}
                />
                {/*<SearchButton/>*/}
            </div>
        </div>
    );
};

export default BatteryGroupSearch;
