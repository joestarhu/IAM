import { useTranslation } from "react-i18next"

import { useMutation } from "@tanstack/react-query"
import { Alert, AlertDescription, AlertTitle, } from "@/components/ui/alert"
import { ConfirmDialog, type ConfirmDialogProps } from "@/components/dialog-wrap"

import { AccountAPI, type RspAccountListItem, type ReqSetAccountStatus } from "@/api/account"
import { iamI18Key } from "@/constants"

type Props = Pick<ConfirmDialogProps, "open" | "onOpenChange" | "contentProps"> & {
    actionData: RspAccountListItem
    onSuccess?: () => void | Promise<void>
}

export default function SetAccountStatusDialog({
    actionData,
    onSuccess,
    ...props
}: Props) {
    const { t } = useTranslation()

    const title = actionData.account_status === 0 ? iamI18Key.disableAccount : iamI18Key.enableAccount
    const desc = actionData.account_status === 0 ? iamI18Key.disableAccountDesc : iamI18Key.enableAccountDesc
    const setStatusFunc = actionData.account_status === 0 ? AccountAPI.disable : AccountAPI.enable

    const mutation = useMutation({
        mutationFn: async () => {
            const req: ReqSetAccountStatus = { account_uuid: actionData.account_uuid }
            return await setStatusFunc(req)
        },

        onSuccess: async () => {
            await onSuccess?.()
        },
    })

    return (
        <ConfirmDialog
            {...props}
            title={title}
            loading={mutation.isPending}
            confirmBtnLabel={title}
            onConfirm={mutation.mutateAsync}
        >
            <Alert className="border-0 mx-0 py-0">
                <AlertTitle>
                    {actionData.nickname}
                </AlertTitle>
                <AlertDescription>
                    {t(desc)}
                </AlertDescription>
            </Alert>
        </ConfirmDialog >
    )
}
