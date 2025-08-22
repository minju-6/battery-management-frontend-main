'use client'

import {useQuery} from "@tanstack/react-query";
import {fetchFromApi} from "@/components/util/fetchFromApi";

const UseBatteryGroupListFetch = () => {
    return useQuery({
        queryKey: ['batteryZone'],
        queryFn: async () => {
            const endPoint = `/api/v1/battery-zone`;
            return await fetchFromApi(endPoint);
        }
    })
};

export default UseBatteryGroupListFetch;