import { useState } from "react"
import { useTranslation } from "react-i18next"
import { ArrowRightIcon, ArrowUpRightIcon, KeyRoundIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

import { DingTalkIcon } from '@/assets/icon'
import { commonI18Key } from "@/constants"
import { cn } from "cn"


export type SignInType = typeof commonI18Key.welcome | typeof commonI18Key.signInPassword | typeof commonI18Key.signInDingtalk


export default function SignInButtonList({
    onClick
}: {
    onClick: (value: SignInType) => void
}
) {
    const { t } = useTranslation()

    const [clicked, setClicked] = useState<SignInType | null>(null)

    const signInButtons = [
        { id: commonI18Key.signInPassword, logo: KeyRoundIcon, logoClass: "text-indigo-500", btnIcon: ArrowRightIcon, },
        { id: commonI18Key.signInDingtalk, logo: DingTalkIcon, logoClass: "text-blue-500", btnIcon: ArrowUpRightIcon },
    ]

    function selectSignInType(id: SignInType) {
        setClicked(id)
        switch (id) {
            case commonI18Key.signInPassword:
                onClick(id)
                break;
            case commonI18Key.signInDingtalk:
                // TODO:钉钉三方登录
                break;
            default:
                break;
        }
    }


    return (
        <div className='flex flex-col gap-4'>
            {signInButtons.map(btn => (
                <Button
                    key={btn.id}
                    className='h-12 justify-start gap-4 px-4'
                    variant='outline'
                    onClick={() => selectSignInType(btn.id)}
                // disabled={loginMutation.isPending}
                >
                    <btn.logo className={cn("shrink-0", btn?.logoClass)} />
                    <span>{t(btn.id)}</span>
                    <div className='ml-auto'>
                        {clicked === btn.id ? (<Spinner />) : (<btn.btnIcon />)}
                    </div>
                </Button>
            ))}
        </div>
    )

}