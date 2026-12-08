import { useTranslation } from "react-i18next"
import * as z from 'zod'
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { useMutation } from "@tanstack/react-query"

import { SubmitDialog, type SubmitDialogProps } from "@/components/dialog-wrap"
import { FieldInput } from "@/components/input-wrap"

import { AuthAPI } from "@/api/auth"
import { AccountAPI, type RspAccountListItem } from "@/api/account"
import { commonI18Key } from "@/constants"
import { schemaResetPassword as schema, AccountFields } from "@/schemas/account"


export type ResetPasswordDialog = Pick<SubmitDialogProps, "open" | "onOpenChange"> & {
    actionData: RspAccountListItem
    onSuccess?: () => void | Promise<void>
}

export default function ResetPasswordDialog({
    actionData,
    onSuccess,
    ...props
}: ResetPasswordDialog
) {
    const { t } = useTranslation()

    const mutation = useMutation({
        mutationFn: async (data: z.infer<typeof schema>) => {
            const password_encrypted = await AuthAPI.encryptPassword(data.password)
            await AccountAPI.resetPassword({
                account_uuid: actionData.account_uuid,
                password_encrypted: password_encrypted
            })
        },

        onSuccess: async () => {
            onSuccess?.()
        },
    })

    const form = useForm<z.infer<typeof schema>>({
        resolver: zodResolver(schema),
        defaultValues: {
            password: "",
            passwordAgain: "",
        }
    })

    const fileds = [
        AccountFields.password,
        AccountFields.passwordAgain,
    ] as const


    function handleOpenChange() {
        form.reset()
        props.onOpenChange(false)
    }

    return (
        <SubmitDialog
            {...props}
            title={commonI18Key.resetPassword}
            loading={mutation.isPending}
            onOpenChange={handleOpenChange}
            onSubmit={form.handleSubmit(async values => {
                await mutation.mutateAsync(values)
            })}
        >
            {fileds.map(item => (
                <Controller key={item.name} name={item.name} control={form.control} render={
                    ({ field, fieldState }) => (
                        <FieldInput
                            {...field}
                            {...item}
                            required={true}
                            type="password"
                            label={t(item.label)}
                            autoComplete="off"
                            placeholder={t(commonI18Key.pleaseEnter)}
                            aria-invalid={fieldState.invalid}
                            errorMessage={fieldState.error?.message}
                            errorParams={fieldState.error?.message === commonI18Key.maxCharacters
                                ? { count: item.maxLength }
                                : fieldState.error?.message === commonI18Key.minCharacters
                                    ? { count: item.minLength }
                                    : undefined}
                            disabled={mutation.isPending}
                        />
                    )
                } />
            ))}
        </SubmitDialog>
    )
}