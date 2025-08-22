import React from 'react';

type props = {
    onClose: () => void;
}
const ModalCloseButton = ({onClose}: props) => {
    return (
        <div className="modal-close">
            <button type="button" className="btn-close-sm" onClick={onClose}/>
        </div>
    );
};

export default ModalCloseButton;