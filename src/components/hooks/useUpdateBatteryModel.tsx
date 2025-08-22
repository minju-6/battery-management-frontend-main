import {useMutation, useQueryClient} from "@tanstack/react-query";
import {putFromApi} from "@/components/util/mutationApi";

type Props = {
    modelName?: string
    tempHigh?: number
    tempLow?: number
    currentHigh?: number
    currentLow?: number
    voltageHigh?: number
    voltageLow?: number
    impedanceThreshold?: number
}

const UseUpdateBatteryModel = (id?: string) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (payload: Props) => {
            const endPoint = `/api/v1/battery-models/${id}`;
            return await putFromApi(endPoint, payload);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['batteryModel', id]});
        }
    });
};

export default UseUpdateBatteryModel;