import { RotateCcwIcon, PlusIcon } from "lucide-react"

// 分页参数
export const DEFAULT_PAGE_NUM = 1
export const DEFAULT_PAGE_SIZE = 10
export const PAGE_SIZE_OPTIONS = [
    { value: 10, label: 10 },
    { value: 20, label: 20 },
    { value: 50, label: 50 },
    { value: 100, label: 100 },
] as const

// LocalStorge Key
export const LocalStorageKey = {
    language: "language",
    accessToken: "accessToken",
} as const

export const commonI18Key = {
    // 通用i18Key
    welcome: "welcome",
    signInPassword: "signInPassword",
    signInDingtalk: "signInDingtalk",
    reset: "reset",
    new: "new",
    pleaseEnter: "pleaseEnter",
    signIn: "signIn",
} as const


export const accountI18Key = {
    // 账户i18Key
    account: "account",
    password: "password",
} as const


export const resetButtonProps = {
    Icon: RotateCcwIcon,
    label: commonI18Key.reset,
} as const

export const newButtonProps = {
    Icon: PlusIcon,
    label: commonI18Key.new,
} as const

