import { useMutation, useQueryClient } from '@tanstack/react-query';
import { putFromApi } from '@/components/util/mutationApi';

type Props = {
    id: number | null;
    name: string;
};

const useEditBatteryGroupName = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ id, name }: Props) => {
            const endPoint = `/api/v1/battery-zone/${id}`;
            return await putFromApi(endPoint, {name});
        },
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['batteryZone']});
        }
    });
};

export default useEditBatteryGroupName;
