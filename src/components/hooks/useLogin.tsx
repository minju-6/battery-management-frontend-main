import {useMutation} from "@tanstack/react-query";
import {postFromApi} from "@/components/util/mutationApi";

type props = {
    username: string
    password: string
}

const UseLogin = () => {
    return useMutation({
        mutationFn: async (payload: props) => {
            const endPoint = `/authenticate`;
            return await postFromApi(endPoint, payload, true)
        }
    })
};

export default UseLogin;