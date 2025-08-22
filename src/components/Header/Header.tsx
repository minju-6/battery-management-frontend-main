import React from 'react';
import PageTitle from "@/components/Header/PageTitle";
import PageSubMenu from "@/components/Header/PageSubMenu";
import HeaderContainer from "@/components/Header/HeaderContainer";

type HeaderProps = {
    link: string
    title: string
    targetLink: string
    iconClass: string
    isActive?: boolean
}

const Header = ({link, title, targetLink, iconClass, isActive}:HeaderProps) => {
    return (
        <HeaderContainer>
            <PageTitle link={link} title={title}/>
            <PageSubMenu targetLink={targetLink} iconClass={iconClass} isActive={isActive}/>
        </HeaderContainer>
    );
};

export default Header;
