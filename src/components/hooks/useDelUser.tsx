import {useMutation, useQueryClient} from "@tanstack/react-query";
import {delFromApi} from "@/components/util/mutationApi";

const UseDelUser = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (userId: number) => {
            const endPoint = `/api/v1/user/${userId}`;
            return await delFromApi(endPoint);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['users']});
        }
    });
};

export default UseDelUser;