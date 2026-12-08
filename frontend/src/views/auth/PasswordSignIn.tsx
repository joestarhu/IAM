import { useState } from "react"
import { useRevalidator } from "react-router"
import { useTranslation } from "react-i18next"
import * as z from 'zod'
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { useMutation } from "@tanstack/react-query"

import { ArrowRightIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { FieldInput } from "@/components/input-wrap"
import { ErrorPanel } from "@/components/error-wrap"

import { AuthAPI, type RspSignIn } from "@/api/auth"
import { commonI18Key, iamI18Key, LocalStorageKey } from "@/constants"


export default function PasswordSignIn() {
    const revalidator = useRevalidator()
    const { t } = useTranslation()

    const [errorMessage, setErrorMessage] = useState<string>("")


    const schema = z.object({
        account: z.string().trim().min(1, commonI18Key.pleaseEnter),
        password: z.string().trim().min(1, commonI18Key.pleaseEnter),
    })


    const form = useForm({
        resolver: zodResolver(schema),
        defaultValues: {
            account: "",
            password: "",
        }
    })


    const mutation = useMutation({
        mutationFn: async (data: z.infer<typeof schema>) => {
            setErrorMessage("")
            return await AuthAPI.signIn(data)
        },

        onSuccess: (data: RspSignIn) => {
            localStorage.setItem(LocalStorageKey.accessToken, data.access_token)
            revalidator.revalidate()
        },

        onError: (error) => {
            setErrorMessage(`err:${error.message}`)
        }
    })

    const fields = [
        { name: "account", label: iamI18Key.account, type: "text" },
        { name: "password", label: iamI18Key.password, type: "password" },
    ] as const

    async function SignIn(data: z.infer<typeof schema>) {
        await mutation.mutateAsync(data)
    }


    return (
        <form className="space-y-5" onSubmit={form.handleSubmit(SignIn)}>
            {fields.map(item => (
                <Controller key={item.name} name={item.name} control={form.control} render={
                    ({ field, fieldState }) => (
                        <FieldInput
                            {...field}
                            label={t(item.label)}
                            type={item.type}
                            groupClassName="h-10"
                            autoComplete="off"
                            placeholder={t(commonI18Key.pleaseEnter)}
                            aria-invalid={fieldState.invalid}
                            errorMessage={fieldState.error?.message}
                            disabled={mutation.isPending}
                        />
                    )
                } />
            ))}

            <Button
                className={"w-full h-10"}
                type="submit"
                disabled={mutation.isPending}
            >
                <span>{t(commonI18Key.signIn)}</span>
                {mutation.isPending ? (<Spinner />) : (<ArrowRightIcon />)}
            </Button>

            {errorMessage && <ErrorPanel message={errorMessage} />}
        </form>
    )
}
