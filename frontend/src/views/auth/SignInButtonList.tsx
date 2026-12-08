import { cn } from "cn"
import { useState } from "react"
import { useTranslation } from "react-i18next"

import { ArrowRightIcon, ArrowUpRightIcon, KeyRoundIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

import { DingTalkIcon } from '@/assets/icon'
import { commonI18Key } from "@/constants"


export type SignInType = typeof commonI18Key.welcome
    | typeof commonI18Key.signInPassword
    | typeof commonI18Key.signInDingtalk


const signInBtns = [
    { label: commonI18Key.signInPassword, icon: KeyRoundIcon, iconClass: "text-indigo-500", btnIcon: ArrowRightIcon },
    { label: commonI18Key.signInDingtalk, icon: DingTalkIcon, iconClass: "text-blue-500", btnIcon: ArrowUpRightIcon },
] as const

export default function SignInButtonList({ onClick }: {
    onClick: (vale: SignInType) => void
}) {
    const { t } = useTranslation()
    const [clickedBtn, setClickedBtn] = useState<SignInType | null>(null)

    function selectType(btn: SignInType) {
        setClickedBtn(btn)
        switch (btn) {
            case commonI18Key.signInPassword:
                onClick(btn)
                break;
            case commonI18Key.signInDingtalk:
                break;
            default:
                break;
        }
    }

    return (
        <div className="flex flex-col gap-4">
            {signInBtns.map(btn => (
                <Button
                    key={btn.label}
                    variant={"outline"}
                    className={"h-12 justify-start gap-4 px-4"}
                    onClick={() => { selectType(btn.label) }}
                >
                    <btn.icon className={cn("shrink-0", btn.iconClass)} />
                    <span>{t(btn.label)}</span>
                    <div className='ml-auto'>
                        {clickedBtn === btn.label ? (<Spinner />) : (<btn.btnIcon />)}
                    </div>
                </Button>
            ))}

        </div>
    )
}