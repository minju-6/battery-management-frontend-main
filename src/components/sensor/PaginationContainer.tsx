import React from 'react';
import Pagination from "@/components/util/Pagination";

type PaginationContainerProps = {
    currentPage: number
    totalPage: number
    onPageChange: (page: number) => void
}

const PaginationContainer = ({currentPage, totalPage, onPageChange}: PaginationContainerProps) => {
    return (
        <div className="mt-8 mb-5">
            <Pagination
                currentPage={currentPage}
                totalPage={totalPage}
                limitPage={7}
                onChangePage={onPageChange}
            />
        </div>
    );
};

export default PaginationContainer;