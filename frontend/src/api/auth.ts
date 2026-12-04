import { apiGet, apiPost } from "@/lib/axios";
import { encryptPassword } from "@/lib/utils";

// 账密登录请求数据
export interface ReqPasswordSignIn {
    account: string
    password: string
}

// 登录响应数据
export interface RspSignIn {
    access_token: string
}

// 账号资料获取响应数据
export interface RspProfile {
    account: string
    nickname: string
    avatar_url: string
}

export class AuthAPI {
    static async encryptPassword(password: string): Promise<string> {
        const publicKeyPem = await apiGet<string>("/auth/public-key")
        return await encryptPassword(password, publicKeyPem)
    }

    static async signIn(data: ReqPasswordSignIn): Promise<RspSignIn> {
        const passwordEncrypted = await AuthAPI.encryptPassword(data.password)
        const req = {
            account: data.account,
            password_encrypted: passwordEncrypted
        }
        return await apiPost("/auth/sign-in", req)

    }

    static async profile(): Promise<RspProfile> {
        return await apiGet("/auth/profile")
    }
}