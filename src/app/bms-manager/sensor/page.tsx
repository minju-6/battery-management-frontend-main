import React from 'react';
import PageTitle from "@/components/batteryGroup/PageTitle";
import SensorTableArea from "@/components/sensor/SensorTableArea";

const Page = () => {
    return (
        <>
            <div className="page-title-wrap mt-6">
                <div className="level">
                    <PageTitle title="데이터 관리" cName="level-start" hName="header-sm"/>
                    <div className="level-end items-center"></div>
                </div>
            </div>
            <SensorTableArea/>
        </>
    );
};

export default Page;