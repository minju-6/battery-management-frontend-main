import React from 'react';

type props = {
    onSubmit?: () => void
}

const ConfirmButton = ({onSubmit}: props) => {
    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        if (onSubmit) {
            onSubmit();
        }
    };

    return (
        <button type="button" className="btn btn-primary" onClick={handleClick}>확인</button>
    );
};

export default ConfirmButton;