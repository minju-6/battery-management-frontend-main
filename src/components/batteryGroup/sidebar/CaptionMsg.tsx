import React from 'react';

type props = {
    cName: string
    msg: string
}
const CaptionMsg = ({cName, msg}:props) => {
    return (
        <div className={cName}>{msg}</div>
    );
};

export default CaptionMsg;