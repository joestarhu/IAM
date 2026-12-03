import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { LocalStorageKey } from '@/constants'

import zhCommon from "./locales/zh-CN/common.json"
import zhError from "./locales/zh-CN/error.json"
import zhIAM from "./locales/zh-CN/iam.json"

import enCommon from "./locales/en-US/common.json"
import enError from "./locales/en-US/error.json"
import enIAM from "./locales/en-US/iam.json"

import jaCommon from "./locales/ja-JP/common.json"
import jaErr from "./locales/ja-JP/error.json"
import jaIAM from "./locales/ja-JP/iam.json"


i18n.use(initReactI18next).init({
    resources: {
        "zh-CN": {
            common: zhCommon,
            err: zhError,
            iam: zhIAM,
        },
        "en-US": {
            common: enCommon,
            err: enError,
            iam: enIAM,
        },
        "ja-JP": {
            common: jaCommon,
            err: jaErr,
            iam: jaIAM,
        }
    },
    // 默认使用
    lng: localStorage.getItem(LocalStorageKey.language) || "zh-CN",
    // 备用语言
    fallbackLng: "zh-CN",
    // 默认NameSpace
    defaultNS: "common",

    interpolation: {
        escapeValue: false,
    },
})

export default i18n
