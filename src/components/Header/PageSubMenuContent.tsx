import React from 'react';
import User from "@/components/Header/User";
import Link from "next/link";
import MonitorThemeMode from "@/components/Header/MonitorThemeMode";
import Logout from "@/components/login/Logout";

type PageSubMenuProps = {
    targetLink: string
    iconClass: string
    isActive?: boolean
}

const PageSubMenuContent = ({targetLink, iconClass, isActive}: PageSubMenuProps) => {
    return (
        <div className="member-box">
            <User/>
            <Link className="i-btn-blue" href={targetLink}>
                <i className={`fas ${iconClass}`}></i></Link>
            <Logout/>
            <div className="smember-line"></div>
            <MonitorThemeMode isActive={isActive}/>
        </div>
    );
};

export default PageSubMenuContent;