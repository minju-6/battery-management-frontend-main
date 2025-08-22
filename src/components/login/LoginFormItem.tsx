import React from 'react';

type props ={
    cName: string
    label: string
    iName: string
    onChange: (formValue: string) => void
    value: string
    type?: 'text' | 'password'

}
const LoginFormItem = ({cName, label, iName, onChange, value, type='text'}: props) => {
    return (
        <div className={cName}>
            <label className="mb-1 text-xs font-bold">{label}
            <input
                id={type}
                type={type}
                placeholder={iName}
                className="input login-input"
                onChange={e => onChange(e.target.value)}
                autoComplete="off"
                defaultValue={value}
            /></label>
        </div>
    );
};

export default LoginFormItem;