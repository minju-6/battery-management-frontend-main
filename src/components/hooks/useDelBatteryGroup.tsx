import { useMutation, useQueryClient } from '@tanstack/react-query';
import {delFromApi, putFromApi} from '@/components/util/mutationApi';

type Props = {
    id: number | null;
};

const useDelBatteryGroup = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ id }: Props) => {
            const endPoint = `/api/v1/battery-zone/${id}`;
            return await delFromApi(endPoint);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['batteryZone']});
        }
    });
};

export default useDelBatteryGroup;
