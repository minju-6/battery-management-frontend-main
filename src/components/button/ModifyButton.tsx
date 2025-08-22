import React, {ChangeEvent} from 'react';

type Props = {
    defaultValue?: string;
    onClick?: () => void
    onEditClick?: () => void
}

const ModifyButton = ({onEditClick}: Props) => {
    const handleClick = (e: ChangeEvent<any>) => {
        e.preventDefault();
        if(onEditClick) onEditClick();
    }
    return (
        <a className="i-btn-warning" onClick={handleClick}>
            <i className="fas fa-pencil-alt"></i>
        </a>
    );
};

export default ModifyButton;
