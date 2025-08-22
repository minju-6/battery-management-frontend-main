import React from 'react';

type props = {
    children: React.ReactNode;
}
const LoginFormContainer = ({children}: props) => {
    return (
        <div className="level-2-item relative">
            <div className="login-box">
                {children}
            </div>
        </div>
    );
};

export default LoginFormContainer;