import React from 'react';

type props = {
    cName?: string,
    onClick: () => void
}
const CancelButton = ({cName, onClick}: props) => {
    return (
        <button className={`btn btn-outline ${cName}`} onClick={onClick}>취소</button>
    );
};

export default CancelButton;