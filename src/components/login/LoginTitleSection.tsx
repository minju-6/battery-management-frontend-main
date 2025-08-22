import React from 'react';
import LoginIcon from "@/components/login/LoginIcon";
import LoginPageTitle from "@/components/login/LoginPageTitle";
import LoginPageCaption from "@/components/login/LoginPageCaption";

const LoginTitleSection = () => {
    return (
        <div className="level-2-item">
            <ul className="flex flex-col gap-6 mx-3 mt-5">
                <LoginIcon/>
                <LoginPageTitle/>
                <LoginPageCaption/>
            </ul>
        </div>
    );
};

export default LoginTitleSection;