import React from 'react';

type Props = {
    idx: number;
    cName?: string;
    cValue?: string;
    onChange?: () => void;
    checked?: boolean;
};

const CheckBox = ({idx, cName, cValue, onChange, checked}: Props) => {
    return (
        <td className={cName}>
            <div className={cValue}>
                <div className="form-check">
                    <input
                        type="checkbox"
                        name={`chk_${idx}`}
                        id={`chk_${idx}`}
                        className="check-input"
                        onChange={onChange}
                        checked={checked}
                    />
                    <label htmlFor={`chk_${idx}`} className="check-label"></label>
                </div>
            </div>
        </td>
    );
};

export default CheckBox;