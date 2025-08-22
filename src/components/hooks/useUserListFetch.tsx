'use client'

import {useQuery} from "@tanstack/react-query";
import {fetchFromApi} from "@/components/util/fetchFromApi";

const UseUserListFetch = () => {
    return useQuery({
        queryKey: ['users'],
        queryFn: async () => {
            const endpoint = `/api/v1/user`;
            return await fetchFromApi(endpoint);
        }
    })
};

export default UseUserListFetch;