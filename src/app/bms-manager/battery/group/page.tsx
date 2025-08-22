import React from 'react';
import BatteryGroupPageContainer from "@/components/batteryGroup/sidebar/BatteryGroupPageContainer";
import PageTitle from "@/components/batteryGroup/PageTitle";

const Page = ({ params }: { params: { id: string }}) => {
    const {id} = params
    return (
        <>
            <div className="page-title-wrap mt-6">
                <div className="level">
                    <PageTitle title="배터리 관리" cName="level-start" hName="header-sm"/>
                </div>
            </div>
            <BatteryGroupPageContainer id={id}/>
        </>
    );
};

export default Page;