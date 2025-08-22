import React from 'react';

const BatteryTableHeader = () => {
    const columns = ['순번', '시간', '구역명', '배터리번호', '상태', '온도', '전류', '전압', '임피던스']

    return (
        <>
            <colgroup>
                <col className="sm:w-[5%]"/>
                <col className="sm:w-[15%]"/>
                <col className="sm:w-[15%]"/>
                <col className="sm:w-[15%]"/>
                <col className="sm:w-[10%]"/>
                <col className="sm:w-[10%]"/>
                <col className="sm:w-[10%]"/>
                <col className="sm:w-[10%]"/>
                <col className="sm:w-[10%]"/>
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