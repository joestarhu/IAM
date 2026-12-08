import { cn } from "cn"
import { useTranslation } from "react-i18next"

import { Badge } from "@/components/ui/badge"
import { EmptyText } from "@/components/empty-wrap"

import { accountStatusOpts } from "@/schemas/account"

interface AccountStatusProps {
    status: number
}

export default function AccountStatusTag({ status }: AccountStatusProps) {
    const { t } = useTranslation()

    const item = accountStatusOpts.find(
        (item) => item.value === status
    )

    if (!item) {
        return <EmptyText />
    }

    return (
        <Badge className={item.tag.class}>
            <span className={cn(item.tag.borderClass, "size-1.5 rounded-full")}></span>
            <span className={item.tag.textClass}>{t(item.label)}</span>
        </Badge>
    )
}