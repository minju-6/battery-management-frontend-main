import React from 'react';

const BatteryTableHeader = () => {
    const columns = [' ', '순번', '배터리번호', '연결상태', '등록일자', '상세정보']

    return (
        <>
            <colgroup>
                <col className="sm:w-[10%]"/>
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
    )
        ;
};

export default BatteryTableHeader;