import React from 'react';
import CancelButton from "@/components/button/CancelButton";
import ConfirmButton from "@/components/button/ConfirmButton";

type props = {
    onSubmit: () => void
    onClick: () => void
}
const ModalBottom = ({onSubmit, onClick}: props) => {
    return (
        <div className="modal-btm">
            <CancelButton onClick={onClick}/>
            <ConfirmButton onSubmit={onSubmit} />
        </div>
    );
};

export default ModalBottom;