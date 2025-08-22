import React from 'react';

type PageTitleProps = {
    title: string
    cName: string
    hName: string
}
const PageTitle = ({title, cName, hName}: PageTitleProps) => {
    return (
        <div className={cName}>
            <h2 className={hName}>{title}</h2>
        </div>
    );
};

export default PageTitle;