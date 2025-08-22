import React from 'react';

type props = {
    children: React.ReactNode;
}
const Layout = ({children}: props) => {
    return (
        <div className="login-bg">
            <div className="login-wrap">
                <div className=" sm:level-2 level-1 sm:w-[1000px]">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default Layout;