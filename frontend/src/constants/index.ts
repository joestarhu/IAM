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

// 默认防抖延迟输入时间,0.8秒
export const DEBOUNCE_WAIT_TIME_MS = 800


// LocalStorge Key
export const LocalStorageKey = {
    language: "language",
    accessToken: "accessToken",
} as const

export const commonI18Key = {
    // 通用i18Key
    all: "all",
    welcome: "welcome",
    signInPassword: "signInPassword",
    signInDingtalk: "signInDingtalk",
    reset: "reset",
    new: "new",
    pleaseEnter: "pleaseEnter",
    pleaseEnterKeyword: "pleaseEnterKeyword",
    signIn: "signIn",
    signOut: "signOut",
    delete: "delete",
    view: "view",
    action: "action",
    createdAt: "createdAt",
    edit: "edit",
    succeed: "succeed",
    cancel: "cancel",
} as const


export const accountI18Key = {
    // 账户i18Key
    account: "account",
    password: "password",
    passwordAgain: "passwordAgain",
    nickname: "nickname",
    accountStatus: "accountStatus",
    accountStatusEnable: "accountStatusEnable",
    accountStatusDisable: "accountStatusDisable",
    phone: "phone",
    email: "email",
    resetPassword: "resetPassword",

    accountManagerDesc: "iam:accountManagerDesc",
    enableAccount: "iam:enableAccount",
    disableAccount: "iam:disableAccount",
    enableAccountDesc: "iam:enableAccountDesc",
    disableAccountDesc: "iam:disableAccountDesc",

    accountInputDesc: "iam:accountInputDesc",
} as const



export const errorI18Key = {
    // 异常文案key
    email: "err:email",
    phone: "err:phone",
    maxCharacters: "err:maxCharacters",
    minCharacters: "err:minCharacters",
    passwordAgain: "err:passwordAgain",
}




export const resetButtonProps = {
    Icon: RotateCcwIcon,
    label: commonI18Key.reset,
} as const

export const newButtonProps = {
    Icon: PlusIcon,
    label: commonI18Key.new,
} as const

