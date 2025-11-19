import { ShopApi } from "@/api/ShopApi"
import type { AuthResponse } from "../interfaces/auth.response";


export const loginAction = async (email: string, password: string): Promise<AuthResponse> => {

    try {
        const { data } = await ShopApi.post<AuthResponse>('/auth/login', {
            email: email,
            password: password,
        });
        //console.log(data);
        return data
    } catch (e) {
        console.log(e);
        throw e;
    }
}