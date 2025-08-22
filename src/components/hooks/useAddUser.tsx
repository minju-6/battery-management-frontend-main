import {useMutation, useQueryClient} from "@tanstack/react-query";
import {postFromApi} from "@/components/util/mutationApi";

type props = {
    nickname: string
    username: string
    password: string
    phone: string
}

const UseAddUser = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (payload: props) => {
            const endPoint = `/api/v1/user/add`;
            return await postFromApi(endPoint, payload);
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({queryKey: ['users']});
        }
    })
};

export default UseAddUser;