import React from 'react';

type props ={
    children: React.ReactNode
}
const PageSubMenuContainer = ({children}: props) => {
    return (
        <div className="top-smenu">
            <div className="topnav-item">
                {children}
            </div>
        </div>
    );
};

export default PageSubMenuContainer;