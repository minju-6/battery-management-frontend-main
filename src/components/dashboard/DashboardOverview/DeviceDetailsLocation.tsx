import React from 'react';

type Props = {
    locateClass: string
    children: React.ReactNode
}
const DeviceDetailsLocation = ({children,locateClass}: Props) => {
    return (
        <div className={locateClass}>
            {children}
        </div>
    );
};

export default DeviceDetailsLocation;