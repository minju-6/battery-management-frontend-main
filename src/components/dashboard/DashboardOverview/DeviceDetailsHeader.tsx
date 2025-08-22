import React from 'react';

type props = {
    data: string
}

const DeviceDetailsHeader = ({data}: props) => {
    return (
        <h4 className="title-xl mt-7 text-primary dark:text-k-gray-50">{data}</h4>
    );
};

export default DeviceDetailsHeader;