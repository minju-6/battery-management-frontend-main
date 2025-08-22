'use client'

import React from 'react';
import SearchIcon from "@/components/dashboard/content/SearchIcon";

type Props = {
    cName?: string;
    iName?: string;
    hName?: string;
    tClass: string;
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

const SearchInputBox = ({ cName, iName, hName, tClass, onChange, value}: Props) => {
    return (
        <div className={cName}>
            <input
                id="searchInput"
                type={tClass}
                placeholder={hName}
                className={`input ${iName}`}
                value={value}
                onChange={onChange}
            />
            <SearchIcon/>
        </div>
    );
};

export default SearchInputBox;