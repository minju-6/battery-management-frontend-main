'use client'

import React from 'react';
import ModifyUserTrigger from "@/components/user/ModifyUserTrigger";
import useUserListFetch from "@/components/hooks/useUserListFetch";
import {UserData} from "@/model/UserData";
import DeleteUserButton from "@/components/button/DeleteUserButton";

const UserTableBody = () => {
    const {data, error, isLoading} = useUserListFetch();

    if(!data) return null;
    if(isLoading) return <div>Loading...</div>;
    if(error) return <div>Error: {error.message}</div>;

    const filteredData = data.content
    if(!filteredData) return null;

    return (
        <tbody>
        {filteredData.map((user: UserData, idx: number) => (
            <tr key={idx}>
                <td>{idx + 1}</td>
                <td>{user.nickname}</td>
                <td>{user.username}</td>
                <td className="m-hidden">{user.phone}</td>
                <td>
                    <ModifyUserTrigger user={user}/>
                    <DeleteUserButton user={user}/>
                </td>
            </tr>
        ))}
        </tbody>
    );
};

export default UserTableBody;