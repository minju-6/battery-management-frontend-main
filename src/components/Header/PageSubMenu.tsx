import React from 'react';
import PageSubMenuContent from "@/components/Header/PageSubMenuContent";
import PageSubMenuContainer from "@/components/Header/PageSubMenuContainer";

type PageSubMenuProps = {
    targetLink: string
    iconClass: string
    isActive?: boolean
}

const PageSubMenu = ({targetLink, iconClass, isActive}: PageSubMenuProps) => {
    return (
        <PageSubMenuContainer>
            <PageSubMenuContent targetLink={targetLink} iconClass={iconClass} isActive={isActive}/>
        </PageSubMenuContainer>
    );
};

export default PageSubMenu;