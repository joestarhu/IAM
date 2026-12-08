import { useEffect } from "react"
import { useTranslation } from "react-i18next"
import type * as z from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { useMutation, useQuery } from "@tanstack/react-query"

import { SubmitDialog, type SubmitDialogProps } from "@/components/dialog-wrap"
import { ErrorPanel } from "@/components/error-wrap"
import { FieldInput } from "@/components/input-wrap"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

import { AccountAPI, type ReqEditAccount, type RspAccountListItem } from "@/api/account"
import { schemaAccountEdit as schema, AccountFields } from "@/schemas/account"
import { iamI18Key, commonI18Key } from "@/constants"

type EditAccountDialogProps = Pick<SubmitDialogProps, "open" | "onOpenChange"> & {
    actionData: RspAccountListItem
    onSuccess?: () => void | Promise<void>
}

type FormValues = z.infer<typeof schema>

const fields = [
    { ...AccountFields.nickname, required: true },
    { ...AccountFields.phone, type: "tel" },
    { ...AccountFields.email, type: "email" },
] as const

export default function EditAccountDialog({ open, actionData, onOpenChange, onSuccess }: EditAccountDialogProps) {
    const { t } = useTranslation()
    const { account_uuid } = actionData
    const detail = useQuery({
        queryKey: ["account-detail", account_uuid],
        queryFn: () => AccountAPI.getDetail(account_uuid),
        enabled: Boolean(open && account_uuid),
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
        retry: false,
        staleTime: 0,
    })

    const { control, reset, handleSubmit, formState: { dirtyFields, isDirty } } = useForm<FormValues>({
        resolver: zodResolver(schema),
        defaultValues: { nickname: "", phone: "", email: "" },
    })

    const account = detail.data
    const ready = detail.isSuccess && !detail.isFetching

    useEffect(() => {
        if (open && ready && account) {
            reset({ nickname: account.nickname ?? "", phone: account.phone ?? "", email: account.email ?? "" })
        }
    }, [open, ready, account, reset])

    const mutation = useMutation({
        mutationFn: (body: ReqEditAccount) => AccountAPI.edit(body),
        onSuccess,
    })

    return (
        <SubmitDialog
            open={open}
            title={iamI18Key.editAccountTitle}
            submitBtnLabel={commonI18Key.save}
            loading={mutation.isPending}
            submitDisabled={!ready || !isDirty}
            onOpenChange={nextOpen => {
                if (!mutation.isPending) onOpenChange(nextOpen)
            }}
            onSubmit={handleSubmit(async values => {
                if (!ready || !isDirty || mutation.isPending) return
                const body: ReqEditAccount = { account_uuid }
                if (dirtyFields.nickname) body.nickname = values.nickname
                if (dirtyFields.email) body.email = values.email
                if (dirtyFields.phone) body.phone = values.phone
                if (Object.keys(body).length === 1) return
                await mutation.mutateAsync(body)
                onOpenChange(false)
            })}
        >
            {detail.isFetching && (
                <div role="status" className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Spinner />
                    {t("loading")}
                </div>
            )}
            {detail.isError && !detail.isFetching && (
                <div className="space-y-2">
                    <ErrorPanel message={commonI18Key.errSerivceUnavailable} />
                    <Button type="button" variant="outline" onClick={() => void detail.refetch()}>
                        {t("retry")}
                    </Button>
                </div>
            )}
            {ready && fields.map(item => (
                <Controller key={item.name} name={item.name} control={control} render={({ field, fieldState }) => (
                    <FieldInput
                        {...field}
                        {...item}
                        label={t(item.label)}
                        autoComplete="off"
                        placeholder={t(commonI18Key.pleaseEnter)}
                        aria-invalid={fieldState.invalid}
                        errorMessage={fieldState.error?.message}
                        errorParams={fieldState.error?.message === commonI18Key.maxCharacters
                            ? { count: item.maxLength }
                            : undefined}
                    />
                )} />
            ))}
        </SubmitDialog>
    )
}
