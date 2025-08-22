import React from 'react';

type DeviceDetailsStatusProps = {
    statusType: string
}
const DeviceDetailsStatus = ({statusType}: DeviceDetailsStatusProps) => {
    const getClassName = (type: string) => {
        switch (type) {
            case '경고':
                return 'badge-lightpink'
            case '주의':
                return 'badge-lightgreen'
            case '정상':
                return 'badge-lightblue'
        }
    }
    return (
        <>
            <span className={`badge badge-lg ${getClassName(statusType)} font-bold`}>{statusType}</span>
        </>
    );
};

export default DeviceDetailsStatus;