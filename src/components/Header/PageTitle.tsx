import React from 'react';

type HeaderProps = {
    link: string
    title: string
}

const PageTitle = ({link, title}: HeaderProps) => {
    return (
        <>
            <h1 className="logo">
                <a href={link}>
                    <span className="header-sm">BMS </span>
                    <span className="title-md text-gray-300 ml-3">{title}</span>
                </a>
            </h1>
        </>
    );
};

export default PageTitle;