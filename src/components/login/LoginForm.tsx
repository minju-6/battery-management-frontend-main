'use client'

import React, {useState} from 'react';
import LoginFormHeader from "@/components/login/LoginFormHeader";
import LoginFormItem from "@/components/login/LoginFormItem";
import LoginButton from "@/components/login/LoginButton";
import LoginFormCaption from "@/components/login/LoginFormCaption";
import LoginFormContainer from "@/components/login/LoginFormContainer";
import useLogin from "@/components/hooks/useLogin";
import {useRouter} from "next/navigation";
import user from "@/components/Header/User";

const LoginForm = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    const login = useLogin();
    const router = useRouter()

    const handleLogin = () => {
        login.mutate({username, password}, {
            onSuccess: () => {
                localStorage.setItem('username', username)
                router.push('/dashboard');
            },
            onError: () => {
                setErrorMessage('등록된 사용자가 없습니다.')
            }
        })
    }

    return (
        <LoginFormContainer>
            <LoginFormHeader/>
            <form onSubmit={e => {
                e.preventDefault();
                handleLogin()
            }}>
                <LoginFormItem
                    cName="mt-6"
                    label="ID"
                    iName="MEMBER ID "
                    value={username}
                    onChange={(user) => setUsername(user)}
                />
                <LoginFormItem
                    type={'password'}
                    cName="mt-3"
                    label="PASSWORD"
                    iName="PASSWORD"
                    value={password}
                    onChange={(password) => setPassword(password)}
                />
                <LoginButton/>
            </form>
            {errorMessage &&
                <p className="text-red-600 mt-1">{errorMessage}</p>}
            <LoginFormCaption/>
        </LoginFormContainer>
    );
};

export default LoginForm;