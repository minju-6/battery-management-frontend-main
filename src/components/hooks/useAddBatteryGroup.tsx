import {useMutation, useQueryClient} from "@tanstack/react-query";
import {postFromApi} from "@/components/util/mutationApi";

type Props = {
    name: string
    modelName: string
    tempHigh: number
    tempLow: number
    currentHigh: number
    currentLow: number
    voltageHigh: number
    voltageLow: number
    impedanceThreshold: number
}
const UseAddBatteryGroup = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (payload: Props) => {
            const endPoint = `/api/v1/battery-zone/add-with-model`;
            return await postFromApi(endPoint, payload);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [`batteryZone`]});
        }
    })
};

export default UseAddBatteryGroup;
