import React from 'react';
import UserTableHeader from "@/components/user/UserTableHeader";
import UserTableBody from "@/components/user/UserTableBody";

const UserTable = () => {
    return (
        <div className="table-body">
            <table className="table  table-thline table-center">
                <caption>데이타이벤트관리</caption>
                <UserTableHeader/>
                <UserTableBody/>
            </table>
        </div>
    );
};

export default UserTable;