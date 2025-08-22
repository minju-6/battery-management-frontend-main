'use client'
import React from 'react';
import {RecoilRoot} from "recoil";

type props = {
    children: React.ReactNode
}
const RootContainer = ({children}: props) => {
    return (
        <RecoilRoot>
            {children}
        </RecoilRoot>
    );
};

export default RootContainer;