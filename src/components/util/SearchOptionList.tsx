import React from 'react';

type props = {
    options?: string[]
    cName?: string
    sName?: string
    selected?: string
    handleSelected?: (e: React.ChangeEvent<HTMLSelectElement>) => void
}

const SearchOptionList = ({cName, options = ['전체'], sName, handleSelected, selected}: props) => {
    return (
        <div className={cName}>
            <select
                name={selected}
                className={`form-select ${sName}`}
                onChange={handleSelected}
                value={selected}
            >
                {options?.map((option, index) => (
                    <option key={index} value={option}>{option}</option>
                ))}
            </select>
        </div>
    );
};

export default SearchOptionList;