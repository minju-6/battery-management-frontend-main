import {useMutation, useQueryClient} from "@tanstack/react-query";
import {delFromApi} from "@/components/util/mutationApi";

const UseDeleteBatteryModel = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (id: string) => {
            const endPoint = `/api/v1/battery-models/${id}`;
            return await delFromApi(endPoint);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['batteryModel']});
        },
    });
};

export default UseDeleteBatteryModel;