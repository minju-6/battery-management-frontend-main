'use client'

import React from 'react';
import DeviceDetailsHeader from "@/components/dashboard/DashboardOverview/DeviceDetailsHeader";
import DeviceDetailsLocation from "@/components/dashboard/DashboardOverview/DeviceDetailsLocation";
import DeviceDetailsSection from "@/components/dashboard/DashboardOverview/DeviceDetailsSection";

type DeviceDetailsProps = {
    eui: string
}

const DeviceDetails = ({eui}: DeviceDetailsProps) => {
    return (
        <>
            <div className="inner">
                <DeviceDetailsHeader data={eui}/>
                <div className="contsbox-area">
                    <div className="main-text-area">
                        <DeviceDetailsLocation locateClass="flex flex-col gap-3 ">
                            <DeviceDetailsSection iconClass="fas fa-tablet-alt" label="장비 연결 : " eui={eui}/>
                            <DeviceDetailsSection iconClass="fas fa-building" label="설치 구역 : " eui={eui}/>
                            <DeviceDetailsSection iconClass="fas fa-calendar-check" label="설치 일자 : " eui={eui}/>
                        </DeviceDetailsLocation>
                        <DeviceDetailsLocation locateClass="flex flex-col gap-3 sm:ml-0">
                            <DeviceDetailsSection iconClass="fas fa-thermometer-empty" label="온도 : " eui={eui}/>
                            <DeviceDetailsSection iconClass="fas fa-code-branch" label="전류 : " eui={eui}/>
                            <DeviceDetailsSection iconClass="fas fa-bolt" label="전압 : " eui={eui}/>
                        </DeviceDetailsLocation>
                        <DeviceDetailsLocation locateClass="flex flex-col gap-3 mt-3 sm:mt-0">
                            <DeviceDetailsSection iconClass="fas fa-exchange-alt" label="임피던스 저항값 : " eui={eui} textClass="text-warning"/>
                        </DeviceDetailsLocation>
                    </div>
                </div>
            </div>
        </>
    );
};

export default DeviceDetails;