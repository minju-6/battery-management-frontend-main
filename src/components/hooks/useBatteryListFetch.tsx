import {useQuery} from "@tanstack/react-query";
import {fetchFromApi} from "@/components/util/fetchFromApi";

const UseBatteryListFetch = () => {
    return useQuery({
        queryKey: ['batteryCells'],
        queryFn: async () => {
            const endpoint = `/api/v1/battery-cells`;
            return await fetchFromApi(endpoint);
        },
        refetchInterval: 3000,
        refetchOnWindowFocus: true
    })
};

export default UseBatteryListFetch;