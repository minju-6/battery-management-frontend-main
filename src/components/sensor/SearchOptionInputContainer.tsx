import React, {ChangeEvent} from 'react';
import SearchInputBox from "@/components/util/SearchInputBox";

type props = {
    search: string
    onChange: (e: ChangeEvent<HTMLInputElement>) => void
}
const SearchOptionInputContainer = ({search, onChange}: props) => {
    return (
        <div className=" sm:w-[250px] sm:mt-0 mt-2 flex w-full ">
            <SearchInputBox
                tClass="text"
                cName="relative flex items-center text-center w-full"
                hName="검색"
                iName="input input-sm"
                value={search}
                onChange={onChange}
            />
        </div>
    );
};

export default SearchOptionInputContainer;