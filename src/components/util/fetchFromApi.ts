import {hostUrl} from "@/components/util/envConfig";

export const fetchFromApi = async (endPoint: string) => {
    const token = localStorage.getItem('access-token');
    const response = await fetch(`${hostUrl}${endPoint}`, {
        headers: {
            'Authorization': token ? `Bearer ${token}` : '',
        }
    });
    if (!response.ok) {
        throw new Error(`Could not fetch endpoint ${endPoint}`);
    }
    return await response.json();
}