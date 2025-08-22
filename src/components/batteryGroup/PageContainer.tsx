import React from 'react';

type props = {
    children: React.ReactNode;
}
const PageContainer = ({children}: props) => {
    return (
        <div className="sub-wrap">
            <div className="sub-inner">
                {children}
            </div>
        </div>
    );
};

export default PageContainer;