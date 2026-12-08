import type { ComponentProps } from "react"
import { useTranslation } from "react-i18next"
import * as z from 'zod'
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm, type FieldPath } from "react-hook-form"
import { useMutation } from "@tanstack/react-query"

import { SubmitDialog, type SubmitDialogProps } from "@/components/dialog-wrap"
import { FieldInput } from "@/components/input-wrap"

import { iamI18Key, commonI18Key } from "@/constants"
import { schemaAccountCreate as schema, AccountFields } from "@/schemas/account"
import { AccountAPI } from "@/api/account"
import { AuthAPI } from "@/api/auth"

type Props = Pick<SubmitDialogProps, "open" | "onOpenChange"> & {
    onSuccess?: () => void | Promise<void>
}

type AccountFieldConfig = {
    name: FieldPath<z.input<typeof schema>>
    label: string
} & Pick<ComponentProps<typeof FieldInput>, "type" | "required" | "minLength" | "maxLength" | "description">

export default function CreateAccountDialog({
    onSuccess,
    ...props
}: Props) {
    const { t } = useTranslation()

    const form = useForm<z.infer<typeof schema>>({
        resolver: zodResolver(schema),
        defaultValues: {
            account: "",
            nickname: "",
            password: "",
            passwordAgain: "",
            phone: "",
            email: "",
        }
    })

    const mutation = useMutation({
        mutationFn: async (data: z.infer<typeof schema>) => {
            const password_encrypted = await AuthAPI.encryptPassword(data.password)
            await AccountAPI.create({
                account: data.account,
                nickname: data.nickname,
                avatar_url: "",
                email: data.email,
                phone: data.phone,
                password_encrypted: password_encrypted
            })
        },

        onSuccess: () => {
            onSuccess?.()
        }
    })


    const fields: readonly AccountFieldConfig[] = [
        { ...AccountFields.account, required: true },
        { ...AccountFields.nickname, required: true },
        { ...AccountFields.password, required: true, type: "password" },
        { ...AccountFields.passwordAgain, required: true, type: "password" },
        AccountFields.phone,
        AccountFields.email,
    ] as const


    function handleOpenChange() {
        form.reset()
        props.onOpenChange(false)
    }

    return (
        <SubmitDialog
            {...props}
            title={iamI18Key.createAccountTitle}
            loading={mutation.isPending}
            onOpenChange={handleOpenChange}
            onSubmit={form.handleSubmit(async values => {
                await mutation.mutateAsync(values)
                handleOpenChange()
            })}
        >
            {fields.map(item => (
                <Controller key={item.name} name={item.name} control={form.control} render={
                    ({ field, fieldState }) => (
                        <FieldInput
                            {...field}
                            {...item}
                            label={t(item.label)}
                            autoComplete="off"
                            placeholder={t(commonI18Key.pleaseEnter)}
                            aria-invalid={fieldState.invalid}
                            errorMessage={fieldState.error?.message}
                            errorParams={fieldState.error?.message === commonI18Key.maxCharacters && item.maxLength !== undefined
                                ? { count: item.maxLength }
                                : fieldState.error?.message === commonI18Key.minCharacters && item.minLength !== undefined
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
