import React from 'react';

type props = {
    label: string;
}
const ModalHeader = ({label}: props) => {
    return (
        <div className="modal-header">
            <h2 id="tit_modal_tit" className="modal-title">
                {label}
            </h2>
        </div>
    );
};

export default ModalHeader;