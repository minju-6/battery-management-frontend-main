import React from 'react';

const CommandTableHeader = () => {
    const columns = ['순번', '시간', '배터리번호', '명령', '상태']

    return (
        <>
            <colgroup>
                <col className="sm:w-[10%]"/>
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

export default CommandTableHeader;