import {useMutation, useQueryClient} from "@tanstack/react-query";
import {delFromApi} from "@/components/util/mutationApi";

type Props = {
    id: number;
};

const useDelBatteryCell = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ id }: Props) => {
            const endPoint = `/api/v1/battery-cells/${id}`;
            return await delFromApi(endPoint);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['batteryCells']});
        }
    });
};

export default useDelBatteryCell;