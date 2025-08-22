import React from 'react';

type props ={
    children: React.ReactNode;
}
const HeaderContainer = ({children}: props) => {
    return (
        <header className="header">
            <div className="inner">
                <div className="header-body">
                    {children}
                </div>
            </div>
        </header>
    );
};

export default HeaderContainer;