import React from 'react';

const columns = ['순번', '측정시간', '배터리온도', '전류', '전압', '임피던스', '비고']
const EventLogTableHeader = () => {
    return (
        <>
            <caption>이벤트기록테이블</caption>
            <colgroup>
                {columns.map((index) => (
                    <col key={index} className="sm:w-[15%]">
                    </col>
                ))}
            </colgroup>
            <thead>
            <tr>
                {columns.map((column, index) => (
                    <th key={index} scope="col">
                        {column}
                    </th>
                ))}
            </tr>
            </thead>

        </>
    );
};

export default EventLogTableHeader;