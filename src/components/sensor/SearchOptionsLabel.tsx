import React from 'react';

type props = {
    children: React.ReactNode;
    label?: string
}
const SearchOptionsLabel = ({label, children}: props) => {
    return (
        <div className="form-conts">
            <label className="label font-bold m-hidden ml-5">{label}
                <a id={label}/>
                {children}
            </label>
        </div>
    );
};

export default SearchOptionsLabel;