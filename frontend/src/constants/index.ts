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


// 通用i18Key
export const commonI18Key = {
    "action": "action",
    "all": "all",
    "apply": "apply",
    "back": "back",
    "backToHome": "backToHome",
    "cancel": "cancel",
    "create": "create",
    "createdAt": "createdAt",
    "currentLanguage": "currentLanguage",
    "delete": "delete",
    "edit": "edit",
    "errSerivceUnavailable": "errSerivceUnavailable",
    "maxCharacters": "maxCharacters",
    "minCharacters": "minCharacters",
    "new": "new",
    "no": "no",
    "noData": "noData",
    "pleaseEnter": "pleaseEnter",
    "pleaseEnterKeyword": "pleaseEnterKeyword",
    "reset": "reset",
    "resetPassword": "resetPassword",
    "rowsPerPage": "rowsPerPage",
    "save": "save",
    "send": "send",
    "signIn": "signIn",
    "signInDingtalk": "signInDingtalk",
    "signInPassword": "signInPassword",
    "signInPhone": "signInPhone",
    "signOut": "signOut",
    "smsVerificationCode": "smsVerificationCode",
    "submit": "submit",
    "succeed": "succeed",
    "themeDark": "themeDark",
    "themeLight": "themeLight",
    "themeSystem": "themeSystem",
    "totalItems_one": "totalItems_one",
    "totalItems_other": "totalItems_other",
    "updatedAt": "updatedAt",
    "view": "view",
    "welcome": "welcome",
    "yes": "yes"
} as const


// IAM的i18key
export const iamI18Key = {
    "1001": "iam:1001",
    "1002": "iam:1002",
    "account": "iam:account",
    "accountInputDesc": "iam:accountInputDesc",
    "accountManagerDesc": "iam:accountManagerDesc",
    "accountStatus": "iam:accountStatus",
    "accountStatusDisable": "iam:accountStatusDisable",
    "accountStatusEnable": "iam:accountStatusEnable",
    "createAccountTitle": "iam:createAccountTitle",
    "deleteAccountTitle": "iam:deleteAccountTitle",
    "disableAccount": "iam:disableAccount",
    "disableAccountDesc": "iam:disableAccountDesc",
    "editAccountTitle": "iam:editAccountTitle",
    "email": "iam:email",
    "enableAccount": "iam:enableAccount",
    "enableAccountDesc": "iam:enableAccountDesc",
    "errEmailValue": "iam:errEmailValue",
    "errPasswordAgain": "iam:errPasswordAgain",
    "errPhoneValue": "iam:errPhoneValue",
    "nickname": "iam:nickname",
    "password": "iam:password",
    "passwordAgain": "iam:passwordAgain",
    "phone": "iam:phone",
    "profile": "iam:profile"
} as const

export const resetButtonProps = {
    Icon: RotateCcwIcon,
    label: commonI18Key.reset,
} as const

export const newButtonProps = {
    Icon: PlusIcon,
    label: commonI18Key.new,
} as const

