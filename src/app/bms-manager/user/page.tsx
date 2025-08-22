import React from 'react';
import UserTableSection from "@/components/user/UserTableSection";
import PageTitle from "@/components/batteryGroup/PageTitle";
import AddUserTrigger from "@/components/user/AddUserTrigger";

const Page = () => {
    return (
        <>
            <div className="page-title-wrap mt-6">
                <div className="level">
                    <PageTitle title="사용자 관리" cName="level-start" hName="header-sm"/>
                    <div className="level-end items-center">
                        <AddUserTrigger/>
                    </div>
                </div>
            </div>
            <UserTableSection/>
        </>
    );
};

export default Page;