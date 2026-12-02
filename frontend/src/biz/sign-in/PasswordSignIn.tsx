import { useState } from "react"
import { useRevalidator } from "react-router"
import { useTranslation } from "react-i18next"
import * as z from 'zod'
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { useMutation } from "@tanstack/react-query"

import { EyeIcon, EyeClosedIcon, ArrowRightIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"

import { ErrorPanel } from "@/components/error-wrap"

import { commonI18Key, accountI18Key, LocalStorageKey } from "@/constants"
import { AuthAPI, type RspSignIn } from '@/api/auth'




export default function PasswordSignIn() {
    const { t } = useTranslation()
    const revalidator = useRevalidator()

    const [errorMessage, setErrorMessage] = useState<string>('')
    const [passwordShowType, setPasswordShowType] = useState<string>('password')

    const signInSchema = z.object({
        account: z.string().trim().min(1, commonI18Key.pleaseEnter),
        password: z.string().min(1, commonI18Key.pleaseEnter),
    })

    const form = useForm<z.infer<typeof signInSchema>>({
        resolver: zodResolver(signInSchema),
        defaultValues: {
            account: "",
            password: "",
        },
    })

    const mutation = useMutation({
        mutationFn: async (data: z.infer<typeof signInSchema>) => {
            return await AuthAPI.signIn(data)
        },

        onSuccess: (data: RspSignIn) => {
            localStorage.setItem(LocalStorageKey.accessToken, data.access_token)
            revalidator.revalidate()
        },

        onError: (error) => {
            setErrorMessage(`err:${error.message}`)
        },

    })

    async function signIn(data: z.infer<typeof signInSchema>) {
        await mutation.mutateAsync(data)
    }

    function togglePasswordType() {
        if (passwordShowType === 'text') {
            setPasswordShowType('password')
        } else {
            setPasswordShowType('text')
        }
    }

    return (
        <form className="space-y-5" onSubmit={form.handleSubmit(signIn)}>
            <Controller name="account" control={form.control} render={
                ({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                        <FieldLabel>{t(accountI18Key.account)}</FieldLabel>
                        <Input
                            {...field}
                            className="h-10"
                            autoComplete="off"
                            placeholder={t(commonI18Key.pleaseEnter)}
                            aria-invalid={fieldState.invalid}
                            disabled={mutation.isPending}
                        />
                        {fieldState.error?.message && (
                            <FieldError
                                errors={[{ message: t(fieldState.error.message) }]}
                            />
                        )}
                    </Field>
                )
            } />

            <Controller name="password" control={form.control} render={
                ({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                        <div className="flex items-center">
                            <FieldLabel>{t(accountI18Key.password)}</FieldLabel>
                            {/* <span className="ml-auto cursor-pointer app-text-caption hover:underline">{t("forgotPassword")}</span> */}
                        </div>

                        <InputGroup className="h-10">
                            <InputGroupInput
                                {...field}
                                autoComplete="off"
                                placeholder={t(commonI18Key.pleaseEnter)}
                                aria-invalid={fieldState.invalid}
                                disabled={mutation.isPending}
                                type={passwordShowType}
                            />
                            <InputGroupAddon align="inline-end" className="cursor-pointer" onClick={togglePasswordType}>
                                {passwordShowType === 'text' ? <EyeClosedIcon /> : <EyeIcon />}
                            </InputGroupAddon>
                        </InputGroup>

                        {fieldState.error?.message && (
                            <FieldError
                                errors={[{ message: t(fieldState.error.message) }]}
                            />
                        )}
                    </Field>
                )
            } />

            <Button
                className='w-full h-10'
                type='submit'
                disabled={mutation.isPending}
            >
                <span>{t(commonI18Key.signIn)}</span>
                {mutation.isPending ? (<Spinner />) : (<ArrowRightIcon />)}
            </Button>
            {errorMessage && <ErrorPanel message={errorMessage} />}
        </form>
    )







}