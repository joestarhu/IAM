import { useState, type ReactNode, type SubmitEvent, type ComponentProps } from "react"
import { useTranslation } from "react-i18next"

import { XIcon } from "lucide-react"
import { Spinner } from "@/components/ui/spinner"
import { AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogFooter, AlertDialogCancel, AlertDialogAction, } from "@/components/ui/alert-dialog"
import { ErrorPanel } from "./error-wrap"

import { commonI18Key } from "@/constants"


export type ConfirmDialogProps = ComponentProps<typeof AlertDialog> & {
    title: string
    loading: boolean
    confirmBtnLabel: string
    contentProps?: ComponentProps<typeof AlertDialogContent>
    confirmBtnProps?: ComponentProps<typeof AlertDialogAction>
    children?: ReactNode
    onConfirm: () => void | Promise<unknown>
    onOpenChange: (open: boolean) => void
}

export function ConfirmDialog({
    title,
    loading,
    confirmBtnLabel = "submit",
    contentProps,
    confirmBtnProps,
    children,
    onConfirm,
    onOpenChange,
    ...props
}: ConfirmDialogProps) {
    const { t } = useTranslation()
    const [error, setError] = useState<ComponentProps<typeof ErrorPanel> | null>(null)

    function handleOpenChange(nextOpen: boolean) {
        setError(null)
        onOpenChange(nextOpen)
    }

    async function handleConfirm() {
        setError(null)
        try {
            await onConfirm()
            handleOpenChange(false)
        } catch (error) {
            setError({
                message: error instanceof Error
                    ? error.message
                    : commonI18Key.errSerivceUnavailable,
            })
        }
    }

    return (
        <AlertDialog {...props} onOpenChange={handleOpenChange}>
            <AlertDialogContent {...contentProps}>
                <AlertDialogHeader >
                    <div className="flex items-center w-full">
                        <AlertDialogTitle>{t(title)}</AlertDialogTitle>
                        <AlertDialogCancel variant={'ghost'} size={'icon'} className={'ml-auto shrink-0'}><XIcon /></AlertDialogCancel>
                    </div>
                </AlertDialogHeader>

                {children}
                {error && <ErrorPanel {...error} />}

                <AlertDialogFooter>
                    <AlertDialogCancel disabled={loading}>{t(commonI18Key.cancel)}</AlertDialogCancel>
                    <AlertDialogAction {...confirmBtnProps} onClick={handleConfirm} disabled={loading}>
                        {loading && <Spinner />}
                        {t(confirmBtnLabel)}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}




export type SubmitDialogProps = ComponentProps<typeof AlertDialog> & {
    title: string
    loading: boolean
    submitDisabled?: boolean
    submitBtnLabel?: string
    contentProps?: ComponentProps<typeof AlertDialogContent>
    children?: ReactNode
    onSubmit: (event: SubmitEvent<HTMLFormElement>) => void | Promise<unknown>
    onOpenChange: (open: boolean) => void
}

export function SubmitDialog({
    title,
    loading,
    submitDisabled = false,
    submitBtnLabel = "submit",
    contentProps,
    children,
    onSubmit,
    onOpenChange,
    ...props
}: SubmitDialogProps) {
    const { t } = useTranslation()
    const [error, setError] = useState<ComponentProps<typeof ErrorPanel> | null>(null)

    function handleOpenChange(nextOpen: boolean) {
        setError(null)
        onOpenChange(nextOpen)
    }

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault()
        if (loading || submitDisabled) return
        setError(null)
        try {
            await onSubmit(event)
        } catch (error) {
            setError({
                message: error instanceof Error
                    ? error.message
                    : commonI18Key.errSerivceUnavailable,
            })
        }
    }

    return (
        <AlertDialog {...props} onOpenChange={handleOpenChange}>
            <AlertDialogContent {...contentProps}>
                <form className="space-y-4" onSubmit={handleSubmit} >
                    <AlertDialogHeader>
                        <div className="flex items-center w-full">
                            <AlertDialogTitle>{t(title)}</AlertDialogTitle>
                            <AlertDialogCancel variant={'ghost'} size={'icon'} className={'ml-auto shrink-0'} disabled={loading}><XIcon /></AlertDialogCancel>
                        </div>
                    </AlertDialogHeader>

                    <fieldset disabled={loading} className="min-w-0 space-y-4">
                        {children}
                    </fieldset>

                    {error && <ErrorPanel {...error} />}

                    <AlertDialogFooter>
                        <AlertDialogCancel disabled={loading}>{t(commonI18Key.cancel)}</AlertDialogCancel>
                        <AlertDialogAction type="submit" disabled={loading || submitDisabled}>
                            {loading && <Spinner />}
                            {t(submitBtnLabel)}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </form>
            </AlertDialogContent>
        </AlertDialog>
    )
}
