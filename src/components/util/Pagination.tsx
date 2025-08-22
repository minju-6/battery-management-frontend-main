'use client'

import React from 'react';

type PaginationProps = {
    currentPage: number;
    totalPage: number;
    limitPage: number;
    onChangePage: (page: number) => void;
};

const Pagination = ({ currentPage, totalPage, limitPage, onChangePage }: PaginationProps) => {
    const handleChangePage = (page: number) => {
        if (page >= 0 && page < totalPage) {
            onChangePage(page);
        }
    };

    let startPage = 0;
    let lastPage = 0;

    if (currentPage <= Math.floor(limitPage / 2)) {
        startPage = 0
    } else if(currentPage + Math.floor(limitPage / 2) >= totalPage){
        startPage = Math.max(totalPage - limitPage, 0);
    } else {
        startPage = currentPage - Math.floor(limitPage / 2);
    }

    lastPage = Math.min(startPage + limitPage - 1, totalPage - 1);

    if (lastPage - startPage < limitPage - 1 && lastPage < totalPage - 1) {
        lastPage = Math.min(lastPage + (limitPage - (lastPage - startPage + 1)), totalPage - 1);
    }

    return (
        <div className="table-btm">
            <div className="">
                <div className="pagination pagination-sm w-page">
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            handleChangePage(0);
                        }}
                    >&lt;&lt;
                    </button>
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            handleChangePage(currentPage - 1);
                        }}
                    >&lt;
                    </button>
                    <div className="page-links">
                        {Array.from({length: lastPage - startPage + 1}, (_, idx) => {
                            const pageNumber = startPage + idx;
                            return (
                                <a
                                    key={pageNumber}
                                    className={`page-link ${currentPage === pageNumber ? 'page-active' : ''}`}
                                    href="#"
                                    onClick={(event) => {
                                        event.preventDefault();
                                        handleChangePage(pageNumber);
                                    }}
                                >
                                    {pageNumber + 1}
                                </a>
                            );
                        })}
                    </div>
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            handleChangePage(currentPage + 1);
                        }}
                    >
                        &gt;
                    </button>
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            handleChangePage(totalPage - 1);
                        }}
                    >&gt;&gt;
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Pagination;
