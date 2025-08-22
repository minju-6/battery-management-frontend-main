import {useMutation, useQueryClient} from "@tanstack/react-query";
import {postFromApi} from "@/components/util/mutationApi";

type BatteryRegisterPayload = {
    deviceCategory: number
    createdDate: string
    eui: string
    batteryCount: number
    name?: string
    batteryModelId: number
};

const UseBatteryRegister = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (payload: BatteryRegisterPayload) => {
            const endPoint = `/api/v1/battery-cells/add`;
            return await postFromApi(endPoint, payload);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['batteryCells']});
        }
    })
};

export default UseBatteryRegister;