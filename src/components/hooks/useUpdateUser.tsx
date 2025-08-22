import {useMutation, useQueryClient} from "@tanstack/react-query";
import {putFromApi} from "@/components/util/mutationApi";

type props = {
    nickname?: string
    username?: string
    password?: string
    phone?: string
}

const UseUpdateUser = (id: number) => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (payload: props) => {
            const endPoint = `/api/v1/user/${id}`;
            return await putFromApi(endPoint, payload);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['users']});
        }
    });
};

export default UseUpdateUser;