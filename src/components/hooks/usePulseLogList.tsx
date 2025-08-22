import {useQuery} from "@tanstack/react-query";
import {fetchFromApi} from "@/components/util/fetchFromApi";

const UsePulseLogList = (page?: number, startDate?: string, endDate?: string, eui?: string,
                         category?: string, actions?: string) => {
    return useQuery({
        queryKey: ['deviceCommands', page, startDate, endDate, eui, category, actions],
        queryFn: async () => {
            const endpoint = `/api/v1/device-commands?page=${page}&eui=${eui || ""}&startDate=${startDate}&endDate=${endDate}&commandCategory=${category || ''}&commandAction=${actions}`;
            return await fetchFromApi(endpoint);
        },
        staleTime: 0,

    })
};

export default UsePulseLogList;