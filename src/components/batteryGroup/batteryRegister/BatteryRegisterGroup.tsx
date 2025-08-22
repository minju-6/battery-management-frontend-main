import React from 'react';

type props = {
    value: string;
}
const BatteryRegisterGroup = ({value}: props) => {
    return (
        <div className="form-conts">
            <input type="text" id="zone" className="input" placeholder="내용을 입력하세요" defaultValue={value} readOnly/>
        </div>
    );
};

export default BatteryRegisterGroup;