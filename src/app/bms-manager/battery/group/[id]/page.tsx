import React from 'react';
import BatteryGroupPageContainer from "@/components/batteryGroup/sidebar/BatteryGroupPageContainer";
import PageTitleSection from "@/components/util/PageTitleSection";

const Page = ({ params }: { params: { id: string }}) => {
    const {id} = params
    return (
        <>
            <PageTitleSection title="배터리 관리" cName="level-start" hName="header-sm" id={id}/>
            <BatteryGroupPageContainer id={id}/>
        </>
    );
};

export default Page;