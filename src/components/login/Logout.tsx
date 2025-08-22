import React from 'react';
import {useRouter} from "next/navigation";

const Logout = () => {
    const router = useRouter()
    const handleLogout = () => {
        localStorage.removeItem('access-token');
        localStorage.removeItem('username');
        router.push('/login');
    }
    return (
        <a className="i-btn-blue" onClick={handleLogout}>
            <i className="fas fa-sign-out-alt"></i>
        </a>
    );
};

export default Logout;