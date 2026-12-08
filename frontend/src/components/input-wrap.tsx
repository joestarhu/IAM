import { useId, useState, type ComponentProps, type ReactNode } from "react"
import type { TOptions } from "i18next"
import { useTranslation } from "react-i18next"
import { EyeClosedIcon, EyeIcon } from "lucide-react"

import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "./ui/input-group"
import { Field, FieldDescription, FieldLabel } from "./ui/field"
import { ErrorField } from "./error-wrap"

type InputWrapProps = ComponentProps<typeof InputGroupInput> & {
    groupClassName?: string
    suffix?: ReactNode
}

export function InputWrap({
    type = "text",
    disabled,
    groupClassName,
    suffix,
    ...props
}: InputWrapProps) {
    const { t } = useTranslation("common")
    const [visible, setVisible] = useState(false)
    const isPassword = type === "password"
    const Icon = visible ? EyeClosedIcon : EyeIcon

    return (
        <InputGroup className={groupClassName}>
            <InputGroupInput {...props} disabled={disabled} type={isPassword && visible ? "text" : type} />
            {(isPassword || suffix != null) && (
                <InputGroupAddon align="inline-end">
                    {isPassword && (
                        <InputGroupButton
                            type="button"
                            size="icon-xs"
                            tabIndex={-1}
                            disabled={disabled}
                            aria-label={t(visible ? "hidePassword" : "showPassword")}
                            onClick={() => setVisible(current => !current)}
                        >
                            <Icon aria-hidden="true" />
                        </InputGroupButton>
                    )}
                    {suffix}
                </InputGroupAddon>
            )}
        </InputGroup>
    )
}

type FieldInputProps = InputWrapProps & {
    label: ReactNode
    description?: ReactNode
    errorMessage?: string
    errorParams?: TOptions
}

export function FieldInput({
    id,
    label,
    description,
    required,
    errorMessage,
    errorParams,
    disabled,
    "aria-describedby": describedBy,
    "aria-invalid": invalid,
    ...inputProps
}: FieldInputProps) {
    const generatedId = useId()
    const inputId = id ?? generatedId
    const descriptionId = description ? `${inputId}-description` : undefined
    const errorId = errorMessage ? `${inputId}-error` : undefined
    const ariaInvalid = errorMessage ? true : invalid

    return (
        <Field data-invalid={Boolean(ariaInvalid && ariaInvalid !== "false")} data-disabled={disabled}>
            <FieldLabel htmlFor={inputId}>
                {label}
                {required && <span className="text-destructive" aria-hidden="true">*</span>}
            </FieldLabel>
            <InputWrap
                {...inputProps}
                id={inputId}
                disabled={disabled}
                aria-required={required ?? inputProps["aria-required"]}
                aria-invalid={ariaInvalid}
                aria-describedby={[describedBy, descriptionId, errorId].filter(Boolean).join(" ") || undefined}
            />
            {descriptionId && <FieldDescription id={descriptionId}>{description}</FieldDescription>}
            {errorId && <ErrorField id={errorId} message={errorMessage} params={errorParams} />}
        </Field>
    )
}