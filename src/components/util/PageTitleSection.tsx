import React from 'react';
import PageTitle from "@/components/batteryGroup/PageTitle";
import RegisterBatteryTrigger from "@/components/batteryGroup/batteryRegister/RegisterBatteryTrigger";

type props = {
    title: string
    cName: string
    hName: string
    id: string
}
const PageTitleSection = ({title, cName, hName, id}: props) => {
    return (
        <div className="page-title-wrap mt-6">
            <div className="level">
                <PageTitle title={title} cName={cName} hName={hName}/>
                <div className="level-end items-center">
                    <RegisterBatteryTrigger id={id}/>
                </div>
            </div>
        </div>
    );
};

export default PageTitleSection;