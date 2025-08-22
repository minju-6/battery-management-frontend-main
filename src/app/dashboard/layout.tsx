import BatteryDataProvider from "@/components/util/BatteryDataProvider";
import React from "react";

type dashboardProps = {
    children?: React.ReactNode;
}

const DashboardLayout= ({children}: dashboardProps) => {
    return (
        <>
            <BatteryDataProvider>
            {children}
            </BatteryDataProvider>
        </>

    );
}
export default DashboardLayout;