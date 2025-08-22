import {useMutation, useQueryClient} from "@tanstack/react-query";
import {delFromApi} from "@/components/util/mutationApi";

const UseDelBatteryList = (categoryId?: number) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async () => {
            const endPoint = `/api/v1/battery-cells/category/${categoryId}`;
            return await delFromApi(endPoint);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['batteryCells']});
        }
    });
};

export default UseDelBatteryList;