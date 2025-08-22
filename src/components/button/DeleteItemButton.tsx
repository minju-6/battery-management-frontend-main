import React from 'react';

type props = {
    onClick?: () => void
    onDelClick?: () => void
}
const DeleteItemButton = ({onClick, onDelClick}: props) => {
    return (
        <div className="table-btm">
            <button type="button"
                    className="btn btn-outline-blue ml-2"
                    onClick={onDelClick}
            >전체삭제
            </button>
            <button type="button"
                    className="btn btn-outline-blue ml-2"
                    onClick={onClick}
            >선택삭제
            </button>
        </div>
    );
};

export default DeleteItemButton;