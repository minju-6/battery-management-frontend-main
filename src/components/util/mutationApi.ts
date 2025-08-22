import {hostUrl} from "@/components/util/envConfig";

export const postFromApi = async (endPoint: string, payload: object, isLogin: boolean = false) => {
    const token = localStorage.getItem('access-token');

    const headers: any = {
        'Content-Type': 'application/json',
        //'Authorization': token ? `Bearer ${token}`: ''
    }
    if (!isLogin) {
        headers['Authorization'] = token ? `Bearer ${token}`: ''
    }

    const response = await fetch(`${hostUrl}${endPoint}`, {
        method: "POST",
        headers: headers,
        body: JSON.stringify(payload)
    });

    if(!response.ok){
        const errorText = await response.text();
        throw new Error(`${errorText}`);
    }

    if (isLogin) {
        const result = await response.json();
        if (result.body && result.body.jwt) {
            localStorage.setItem('access-token', result.body.jwt);
        }
        return result
    }

    return response.body;
}

export const putFromApi = async (endPoint: string, payload: object) => {
    const token = localStorage.getItem('access-token');

    const response = await fetch(`${hostUrl}${endPoint}`, {
        method: "PUT",
        headers: {
            'Content-Type': 'application/json',
            'Authorization': token ? `Bearer ${token}`: ''
        },
        body: JSON.stringify(payload)
    });

    if(!response.ok){
        const errorText = await response.text();
        throw new Error(`Error ${response.status}: ${errorText}`);
    }

    return response;
}

export const delFromApi = async (endPoint: string) => {
    const token = localStorage.getItem('access-token');

    const response = await fetch(`${hostUrl}${endPoint}`, {
        method: "DELETE",
        headers: {
            'Content-Type': 'application/json',
            'Authorization': token ? `Bearer ${token}`: ''
        },
    });

    if(!response.ok){
        const errorText = await response.text();
        throw new Error(`Error ${response.status}: ${errorText}`);
    }

    return response;
}