import { apiPost, apiGet, type PageData } from "@/lib/axios";


export interface ReqAccountList {
    nickname?: string
    account_status?: number
    page_num?: number
    page_size?: number
}


export interface RspAccountListItem {
    account_uuid: string
    account: string
    nickname: string
    account_status: number
    avatar_url: string
    phone_enc: string
    email: string
    created_at: Date
    phone_masked: string
}


export interface ReqCreateAccount {
    account: string
    nickname: string
    avatar_url: string
    email: string
    phone: string
    password_encrypted: string
}


export interface ReqSetAccountStatus {
    account_uuid: string
}

export type RspAccountDetail = Pick<RspAccountListItem, "nickname" | "email"> & {
    phone: string
}

export interface ReqEditAccount {
    account_uuid: string
    nickname?: string
    email?: string
    phone?: string
}


export interface ReqResetPassword {
    account_uuid: string
    password_encrypted: string
}





export class AccountAPI {
    static async getList(data: ReqAccountList) {
        return await apiGet<PageData<RspAccountListItem>>("/account/list", { ...data })
    }

    static async create(data: ReqCreateAccount) {
        return await apiPost("/account/create", data)
    }

    static async enable(data: ReqSetAccountStatus) {
        return await apiPost("/account/enable", data)
    }

    static async disable(data: ReqSetAccountStatus) {
        return await apiPost("/account/disable", data)
    }

    static async resetPassword(data: ReqResetPassword) {
        console.log(data)
    }

    static async getDetail(account_uuid: string) {
        return await apiGet<RspAccountDetail>("/account/detail", { account_uuid })
    }

    static async edit(data: ReqEditAccount) {
        return await apiPost("/account/edit", data)
    }

}
