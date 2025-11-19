import { ShopApi } from "@/api/ShopApi"
import type { AuthResponse } from "../interfaces/auth.response";


export const registerAction = async (email: string, password: string, fullName: string): Promise<AuthResponse> => {

    try {
        const { data } = await ShopApi.post<AuthResponse>('/auth/register', {
            email: email,
            password: password,
            fullName: fullName,
        });
        //console.log(data);
        return data
    } catch (e) {
        console.log(e);
        throw e;
    }
}