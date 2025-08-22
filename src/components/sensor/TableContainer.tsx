import React from 'react';

type props = {
    children: React.ReactNode;
}
const TableContainer = ({children}: props) => {
    return (
        <div className="table-body">
            <table className="table table-thline-2 table-center">
                {children}
            </table>
        </div>
    );
};

export default TableContainer;