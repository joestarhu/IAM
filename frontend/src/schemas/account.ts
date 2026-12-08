import * as z from "zod"
import { iamI18Key, commonI18Key } from "@/constants"

// 账号状态
export const accountStatusOpts = [
    {
        value: 0, label: iamI18Key.accountStatusEnable,
        tag: { class: "bg-green-400/10", textClass: "text-green-500", borderClass: "bg-green-500" },
        btn: { class: "bg-green-400/10,text-green-500" },
    },
    {
        value: 1, label: iamI18Key.accountStatusDisable,
        tag: { class: "bg-rose-400/10", textClass: "text-rose-500", borderClass: "bg-rose-500" },
        btn: { class: "bg-rose-400/10,text-rose-500" },
    },
] as const



// 字段
export const AccountFields = {
    account: { name: "account", label: iamI18Key.account, minLength: 3, maxLength: 32, },
    nickname: { name: "nickname", label: iamI18Key.nickname, maxLength: 24, },
    password: { name: "password", label: iamI18Key.password, minLength: 6, maxLength: 24 },
    passwordAgain: { name: "passwordAgain", label: iamI18Key.passwordAgain, minLength: 6, maxLength: 24 },
    phone: { name: "phone", label: iamI18Key.phone, maxLength: 11 },
    email: { name: "email", label: iamI18Key.email, maxLength: 300 },
    accountStatus: { name: "account_status", label: iamI18Key.accountStatus, },
} as const




const accountInput = z.string().trim().regex(/^[a-zA-Z0-9_]{3,32}$/, iamI18Key.accountInputDesc)
const nicknameInput = z.string().trim().min(1, commonI18Key.pleaseEnter).max(AccountFields.nickname.maxLength, commonI18Key.maxCharacters)
const passwordInput = z.string()
    .min(AccountFields.password.minLength, commonI18Key.minCharacters)
    .max(AccountFields.password.maxLength, commonI18Key.maxCharacters)
const phoneInput = z.string().trim().regex(/^(?:1[3-9]\d{9})?$/, iamI18Key.errPhoneValue)
const emailInput = z.string().trim().pipe(z.union([z.email(iamI18Key.errEmailValue), z.literal("")]))


export const schemaAccountCreate = z.object({
    account: accountInput,
    nickname: nicknameInput,
    password: passwordInput,
    passwordAgain: passwordInput,
    phone: phoneInput,
    email: emailInput,
}).refine(
    values => values.password === values.passwordAgain, {
    message: iamI18Key.errPasswordAgain,
    path: ["passwordAgain"]
})

export const schemaAccountEdit = z.object({
    nickname: nicknameInput,
    phone: phoneInput,
    email: emailInput,
})


export const schemaResetPassword = z.object({
    password: passwordInput,
    passwordAgain: passwordInput,
}).refine(
    values => values.password === values.passwordAgain, {
    message: iamI18Key.errPasswordAgain,
    path: ["passwordAgain"]
})


const passwordFields = {
    password: passwordInput,
    passwordAgain: passwordInput,
}

export const schemaAccount = schemaAccountEdit.extend({ account: accountInput, ...passwordFields }).refine(values => values.password === values.passwordAgain, {
    message: iamI18Key.passwordAgain,
    path: ["passwordAgain"]
})
