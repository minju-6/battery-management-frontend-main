import React from 'react';
import SearchOptionsLabel from "@/components/sensor/SearchOptionsLabel";
import SearchOptionList from "@/components/util/SearchOptionList";

type SearchOptionProps = {
    label?: string
    options?: string[]
    sName?: string
    selected?: string
    handleSelected?: (e: React.ChangeEvent<HTMLSelectElement>) => void
}

const SearchOption = ({ label, options = ['전체'], sName, selected, handleSelected }: SearchOptionProps) => {
    return (
        <SearchOptionsLabel label={label}>
            <SearchOptionList
                options={options}
                cName="ml-2"
                sName={sName}
                selected={selected}
                handleSelected={handleSelected}
            />
        </SearchOptionsLabel>
    );
};

export default SearchOption;
