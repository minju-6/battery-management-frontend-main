import React from 'react';

type props = {
    children: React.ReactNode;
}
const SubMenuContainer = ({children}: props) => {
    return (
        <div className="submenu-area">
            <div className="inner">
                {children}
            </div>
        </div>
    );
};

export default SubMenuContainer;