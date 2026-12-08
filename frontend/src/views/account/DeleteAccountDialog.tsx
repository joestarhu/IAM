// import { useTranslation } from "react-i18next"

import { useMutation } from "@tanstack/react-query"
import { Alert, AlertDescription, AlertTitle, } from "@/components/ui/alert"
import { ConfirmDialog, type ConfirmDialogProps } from "@/components/dialog-wrap"

import { type RspAccountListItem } from "@/api/account"
import { iamI18Key } from "@/constants"


type Props = Pick<ConfirmDialogProps, "open" | "onOpenChange" | "contentProps"> & {
    actionData: RspAccountListItem
    onSuccess?: () => void | Promise<void>
}

export default function DeleteAccountDialog({
    actionData,
    onSuccess,
    ...props
}: Props) {

    const mutation = useMutation({
        mutationFn: async () => {
            // const req: ReqSetAccountStatus = { account_uuid: actionData.account_uuid }
            // return await setStatusFunc(req)
        },

        onSuccess: async () => {
            await onSuccess?.()
        },
    })

    return (
        <ConfirmDialog
            {...props}
            title={iamI18Key.deleteAccountTitle}
            loading={mutation.isPending}
            confirmBtnLabel={iamI18Key.deleteAccountTitle}
            confirmBtnProps={{ variant: "destructive" }}
            onConfirm={mutation.mutateAsync}
        >
            <Alert className="border-0 mx-0 py-0">
                <AlertTitle>
                    {actionData.nickname}
                </AlertTitle>
                <AlertDescription>
                    {/* {t(desc)} */}
                </AlertDescription>
            </Alert>
        </ConfirmDialog >
    )
}
