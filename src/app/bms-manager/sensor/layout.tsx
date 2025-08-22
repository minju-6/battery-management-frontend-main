import React from 'react';
import PageContainer from "@/components/batteryGroup/PageContainer";

type props = {
    children: React.ReactNode;
}
const Layout = ({children}: props) => {
    return (
        <PageContainer>
            {children}
        </PageContainer>
    );
};

export default Layout;