'use client'

import React from 'react';

type props = {
    onClick: () => void
}
const DownloadButton = ({onClick} : props) => {
    return (
        <button type="button" className="btn btn-outline-blue" onClick={onClick}>
            <span><i className="fas fa-download"></i></span> 다운로드
        </button>
    );
};

export default DownloadButton;
