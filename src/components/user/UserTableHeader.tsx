import React from 'react';

const UserTableHeader = () => {
    const columns = ['순번', '이름', '아이디', '연락처', '관리']

    return (
        <>
            <colgroup>
                <col className="sm:w-[20%]"/>
                <col className="sm:w-[20%]"/>
                <col className="sm:w-[20%]"/>
                <col className="sm:w-[20%]"/>
                <col className="sm:w-[20%]"/>
            </colgroup>

            <thead>
            <tr>
                {columns.map((column, index) => (
                    <th key={index} scope="col" className="thline ">
                        {column}
                    </th>
                ))}
            </tr>
            </thead>
        </>
    );
};

export default UserTableHeader;