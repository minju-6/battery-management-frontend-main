import React from 'react';
import Link from "next/link";

type MenuItemProps = {
    href: string;
    label: string;
    isActive?: string;
    onClick?: () => void;
}
const SubMenuItem = ({href, label, isActive, onClick}: MenuItemProps) => {
    return (
        <li><Link className={`sub-menu ${isActive}`} href={href} onClick={onClick}>{label}</Link></li>

    );
};

export default SubMenuItem;