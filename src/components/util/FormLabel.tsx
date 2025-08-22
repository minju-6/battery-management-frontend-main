import React from 'react';

type props = {
    cName: string,
    label: string
    htmlFor: string
}
const FormLabel = ({cName, label, htmlFor}: props) => {
    return (
        <>
            <label className={cName} htmlFor={htmlFor}>
                {label}
            </label>
        </>
    );
};

export default FormLabel;