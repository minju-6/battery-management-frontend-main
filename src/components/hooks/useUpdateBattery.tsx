import {useMutation, useQueryClient} from '@tanstack/react-query';
import {putFromApi} from '@/components/util/mutationApi';

type Props = {
    deviceCategory: number
    id: number
    eui: string
    createdDate: string
    name: string
};

const useUpdateBattery = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (payload: Props) => {
            const endPoint = `/api/v1/battery-cells/${payload.id}`;
            return await putFromApi(endPoint, payload);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['batteryCells']});
        }
    });
};

export default useUpdateBattery;