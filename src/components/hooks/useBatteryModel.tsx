import {useQuery} from "@tanstack/react-query";
import {fetchFromApi} from "@/components/util/fetchFromApi";

const UseBatteryModel = (name: string) => {
    return useQuery({
        queryKey: ['batteryModel', name],
        queryFn: async () => {
            const endpoint = `/api/v1/battery-models/find?modelName=${name}`;
            return await fetchFromApi(endpoint);
        },
    })
};

export default UseBatteryModel;