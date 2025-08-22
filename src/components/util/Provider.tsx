'use client'

import React, {useState} from 'react';
import {QueryClient} from "@tanstack/query-core";
import {QueryClientProvider} from "@tanstack/react-query";

const Providers = ({children}: {children: React.ReactNode}) => {
    const [queryClient] = useState(
        () =>
            new QueryClient({
                defaultOptions: {
                    // queries: {
                    //     staleTime: 60 * 1000,
                    // }
                }
            })
    )
    return (
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
};

export default Providers;