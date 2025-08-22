import {useMutation, useQueryClient} from "@tanstack/react-query";
import {postFromApi} from "@/components/util/mutationApi";

type props = {
    euiList: string[]
    commandType: string
}
const UseDeviceCommand = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (payload: props) => {
            const endPoint = `/api/v1/device-commands`;
            return await postFromApi(endPoint, payload);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['deviceCommands']});
        }
    })
};

export default UseDeviceCommand;