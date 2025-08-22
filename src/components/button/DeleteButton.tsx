import React from 'react';

type props = {
    onDelClick?: () => void
}
const DeleteButton = ({onDelClick}: props) => {
    return (
        <a className="i-btn-gray" onClick={onDelClick}>
            <i className="fas fa-trash-alt"></i>
        </a>
    );
};

export default DeleteButton;