import React, {useEffect, useState} from 'react';

const User = () => {
    const [username, setUsername] = useState('');

    useEffect(() => {
        const stored = localStorage.getItem('username')
        if (stored) {
            setUsername(stored)
        }
    }, []);

    return (
        <>
            <span><i className="fas fa-user"></i></span>
            <span>{`${username} 님`}</span>
        </>
    );
};

export default User;