import {useQuery} from "@tanstack/react-query";
import {fetchFromApi} from "@/components/util/fetchFromApi";

const UseBatteryModelList = () => {
    return useQuery({
        queryKey: ['batteryModelList'],
        queryFn: async () => {
            const endpoint = `/api/v1/battery-models`;
            return await fetchFromApi(endpoint);
        }
    })
}

export default UseBatteryModelList;