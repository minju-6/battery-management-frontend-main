'use client'

import React from 'react';
import Header from "@/components/Header/Header";
import SubMenu from "@/components/batteryGroup/subHeader/SubMenu";
import BatteryDataProvider from "@/components/util/BatteryDataProvider";

type props = {
    children: React.ReactNode;
}
const Layout = ({children}: props) => {
    return (
        <>
            <BatteryDataProvider>
                <Header link="/dashboard" title="Admin page" targetLink="/dashboard" iconClass="fa-desktop" isActive={false}/>
                <SubMenu/>
                {children}
            </BatteryDataProvider>
        </>
    );
};

export default Layout;