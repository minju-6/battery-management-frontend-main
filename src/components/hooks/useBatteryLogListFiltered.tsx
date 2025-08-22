import {useQuery} from "@tanstack/react-query";
import {fetchFromApi} from "@/components/util/fetchFromApi";

const useBatteryLogListFiltered = (page?: number, startDate?: string,
                                   endDate?: string, eui?: string,
                                   status?: string, categoryId?: number
) => {
    return useQuery({
        queryKey: ['batteryLog', page, startDate, endDate, eui, status, categoryId],
        queryFn: async () => {
            const endpoint = `/api/v1/device-messages?&page=${page}&eui=${eui || ""}&startDate=${startDate}&endDate=${endDate}&status=${status || ""}&categoryId=${categoryId? categoryId : ""}`;
            return await fetchFromApi(endpoint);
        },
        staleTime: 0,

    })
};

export default useBatteryLogListFiltered;