import React from 'react';
import PageTitle from "@/components/batteryGroup/PageTitle";
import CommandTableArea from "@/components/command/CommandTableArea";

const Page = () => {
    return (
        <>
            <div className="page-title-wrap mt-6">
                <div className="level">
                    <PageTitle title="pulse 관리" cName="level-start" hName="header-sm"/>
                    <div className="level-end items-center"></div>
                </div>
            </div>
            <CommandTableArea/>
        </>
    );
};

export default Page;