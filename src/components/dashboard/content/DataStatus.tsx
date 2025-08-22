'use client'

import React from 'react';

type DataStatusProps = {
    label: string
    status: string
    cnt: number
}

const DataStatus = ({label, status, cnt}: DataStatusProps) => {
    return (
        <>
            <span className="ml-4">{label}</span>
            <a className={`${status} result-link`}>{cnt}개</a>
        </>
    );
};

export default DataStatus;