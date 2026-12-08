import { useEffect, useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { useSearchParams } from "react-router"
import { keepPreviousData, useQuery, useQueryClient } from "@tanstack/react-query"
import { useDebounce } from "use-debounce"

import { SearchIcon, EllipsisIcon, PhoneIcon, MailIcon, TrashIcon, EditIcon, UserCheckIcon, UserXIcon, KeyRoundIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TableRow, TableCell, } from "@/components/ui/table"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuGroup, DropdownMenuSeparator } from "@/components/ui/dropdown-menu"
import { toast } from "@/components/ui/toast"
import { TableList } from "@/components/table-wrap"
import { EmptyText } from "@/components/empty-wrap"

import { AccountAPI, type ReqAccountList, type RspAccountListItem } from "@/api/account"
import { newButtonProps, resetButtonProps, DEFAULT_PAGE_NUM, DEBOUNCE_WAIT_TIME_MS, commonI18Key, iamI18Key } from "@/constants"
import { useSyncQueryParams, usePagination } from "@/hooks/use-syncQueryParams"
import { type PageData } from "@/lib/axios"
import { formatDateTime } from "@/lib/datetime"
import { accountStatusOpts } from "@/schemas/account"

import AccountStatusTag from "./AccountStatusTag"
import SetAccountStatusDialog from "./SetAccountStatusDialog"
import CreateAccountDialog from "./CreateAccountDialog"
import EditAccountDialog from "./EditAccountDialog"
import ResetPasswordDialog from "./ResetPasswordDialog"
import DeleteAccountDialog from "./DeleteAccountDialog"



type ActionData =
    | { type: "create" }
    | { type: "edit" | "password" | "status" | "delete"; data: RspAccountListItem }

function EmailText({ email }: { email: string }) {
    const textRef = useRef<HTMLSpanElement>(null)
    const [truncated, setTruncated] = useState(false)

    useEffect(() => {
        const text = textRef.current
        if (!text) return

        function measure() {
            if (text) setTruncated(text.scrollWidth > text.clientWidth)
        }

        const observer = new ResizeObserver(measure)
        observer.observe(text)
        document.fonts.addEventListener("loadingdone", measure)
        return () => {
            observer.disconnect()
            document.fonts.removeEventListener("loadingdone", measure)
        }
    }, [email])

    return (
        <Tooltip disabled={!truncated}>
            <TooltipTrigger
                render={<span ref={textRef} />}
                className="min-w-0 flex-1 truncate focus-visible:outline-ring"
                tabIndex={truncated ? 0 : undefined}
            >
                {email}
            </TooltipTrigger>
            <TooltipContent>
                <span className="min-w-0 whitespace-normal wrap-anywhere">{email}</span>
            </TooltipContent>
        </Tooltip>
    )
}

export default function AccountList() {
    const { t } = useTranslation()
    const queryClient = useQueryClient()
    const [searchParams,] = useSearchParams()
    const { pageNum, setPageNum, pageSize, setPageSize } = usePagination(searchParams)

    const [nickname, setNickname] = useState(searchParams.get("nickname") ?? '')
    const [debouncedNickname] = useDebounce(nickname, nickname.trim() ? DEBOUNCE_WAIT_TIME_MS : 0)
    const queryNickname = nickname === '' ? '' : debouncedNickname

    const [status, setStatus] = useState<number | null>(
        searchParams.get("status") !== null
            ? Number(searchParams.get("status"))
            : null
    )

    const [actionData, setActionData] = useState<ActionData | null>(null)
    const [dialogOpen, setDialogOpen] = useState<boolean>(false)


    const nicknameInput = {
        label: iamI18Key.nickname,
        props: {
            type: "search",
            autoComplete: "off",
            placeholder: commonI18Key.pleaseEnterKeyword,
        }
    }

    const statusSelect = {
        label: iamI18Key.accountStatus,
        options: [
            { value: null, label: commonI18Key.all },
            ...accountStatusOpts,
        ]
    }

    const tblHeaders = [
        { label: iamI18Key.nickname, },
        { label: iamI18Key.phone, },
        { label: iamI18Key.email, },
        { label: commonI18Key.createdAt, },
        { label: iamI18Key.accountStatus, },
        { label: commonI18Key.action, class: "text-right" },
    ]

    const {
        data: tblRows = { total_items: 0, items: [] },
        isLoading,
    } = useQuery<PageData<RspAccountListItem>>({
        placeholderData: keepPreviousData,
        queryKey: ["accounts", { pageNum, pageSize, queryNickname, status }],
        queryFn: async ({ signal }): Promise<PageData<RspAccountListItem>> => {
            const params: ReqAccountList = {
                page_num: pageNum,
                page_size: pageSize,
            }

            if (queryNickname) {
                params.nickname = queryNickname
            }
            if (status !== null) {
                params.account_status = status
            }

            const items = await AccountAPI.getList(params)
            const pages = Math.max(DEFAULT_PAGE_NUM, items.total_pages)

            if (!signal.aborted && pageNum > pages) {
                setPageNum(current => current === pageNum ? pages : current)
            }

            return items
        }
    })


    useSyncQueryParams({
        nickname: debouncedNickname,
        status, pageNum, pageSize,
    },);

    function actionHandle(data: ActionData) {
        setDialogOpen(true)
        setActionData(data)
    }

    function reset() {
        setNickname('')
        setStatus(null)
        setPageNum(DEFAULT_PAGE_NUM)
    }

    function handleAccountSuccess() {
        toast.add({ type: "success", title: t(commonI18Key.succeed) })
        return queryClient.invalidateQueries({ queryKey: ["accounts"] })
    }

    function renderAccountDialog() {
        switch (actionData?.type) {
            case "create":
                return <CreateAccountDialog
                    open={dialogOpen}
                    onOpenChange={setDialogOpen}
                    onSuccess={handleAccountSuccess}
                />

            case "edit":
                return <EditAccountDialog
                    key={actionData.data.account_uuid}
                    open={dialogOpen}
                    onOpenChange={setDialogOpen}
                    onSuccess={handleAccountSuccess}
                    actionData={actionData.data}
                />
            case "password":
                return <ResetPasswordDialog
                    open={dialogOpen}
                    onOpenChange={setDialogOpen}
                    onSuccess={handleAccountSuccess}
                    actionData={actionData.data}
                />
            case "status":
                return <SetAccountStatusDialog
                    open={dialogOpen}
                    onOpenChange={setDialogOpen}
                    onSuccess={handleAccountSuccess}
                    actionData={actionData.data}
                />
            case "delete":
                return <DeleteAccountDialog
                    open={dialogOpen}
                    onOpenChange={setDialogOpen}
                    onSuccess={handleAccountSuccess}
                    actionData={actionData.data}
                />
            default:
                return null
        }
    }

    return (
        <div className="flex flex-col gap-4">
            {/* 顶部 */}
            <section className="flex mb-2 items-center">
                <div className="flex flex-col">
                    <span className="font-semibold text-2xl">{t(iamI18Key.account)}</span>
                    <span className="text-muted-foreground text-sm">{t(iamI18Key.accountManagerDesc)}</span>
                </div>

                <div className="ml-auto">
                    <Button size={'lg'} onClick={() => { actionHandle({ type: "create" }) }}>
                        <newButtonProps.Icon />
                        {t(newButtonProps.label)}
                    </Button>
                </div>
            </section>

            {/* 筛选区域 */}
            <section className="flex items-baseline-last gap-4">
                <div className="flex flex-col gap-1">
                    <span className="text-xs">{t(nicknameInput.label)}</span>
                    <InputGroup className="group">
                        <InputGroupInput
                            {...nicknameInput.props}
                            placeholder={t(nicknameInput.props.placeholder)}
                            value={nickname}
                            onChange={(e) => setNickname(e.target.value)}
                        />
                        <InputGroupAddon><SearchIcon /></InputGroupAddon>
                    </InputGroup>
                </div>

                <div className="flex flex-col gap-1">
                    <span className="text-xs">{t(statusSelect.label)}</span>
                    <div className="flex">
                        <Tabs value={status} onValueChange={setStatus}>
                            <TabsList>
                                {statusSelect.options.map((item) => (
                                    <TabsTrigger key={item.value} value={item.value}>
                                        {t(item.label)}
                                    </TabsTrigger>
                                ))}
                            </TabsList>
                        </Tabs>
                    </div>
                </div>

                <Button variant={'ghost'} onClick={() => reset()}>
                    {<resetButtonProps.Icon />}
                    {t(resetButtonProps.label)}
                </Button>
            </section>

            {/* 数据列表  */}
            <section className='border rounded-lg flex flex-col overflow-hidden'>
                <TableList
                    pageNum={pageNum}
                    pageSize={pageSize}
                    onSizeChange={value => {
                        setPageSize(value)
                        setPageNum(DEFAULT_PAGE_NUM)
                    }}
                    onPageChange={setPageNum}

                    headers={tblHeaders}
                    rows={tblRows.items}
                    totalItems={tblRows.total_items}
                    isloading={isLoading}
                >
                    {tblRows.items.map((item) => (
                        <TableRow key={item.account_uuid}>

                            <TableCell className="flex gap-2 items-center w-[20%]">
                                <Avatar>
                                    <AvatarImage src={item.avatar_url}></AvatarImage>
                                    <AvatarFallback>{item.nickname[0]}</AvatarFallback>
                                </Avatar>
                                <div className="flex flex-col">
                                    <span className="font-semibold text-accent-foreground">{item.nickname}</span>
                                    <span className="app-text-caption flex items-center gap-0.5">
                                        {item.account}
                                    </span>
                                </div>
                            </TableCell>

                            <TableCell className="tabular-nums w-[15%]">
                                {item.phone_masked.trim() ? (
                                    <div className="flex space-x-1 items-center">
                                        <PhoneIcon className="text-muted-foreground" size={"1rem"} />
                                        <span>{item.phone_masked.trim()}</span>
                                    </div>
                                ) :
                                    <EmptyText />
                                }
                            </TableCell>

                            <TableCell className="tabular-nums w-[20%] max-w-0">
                                {item.email.trim() ? (
                                    <div className="flex items-center gap-1">
                                        <MailIcon className="shrink-0 text-muted-foreground" size={"1rem"} />
                                        <EmailText email={item.email.trim()} />
                                    </div>
                                ) :
                                    <EmptyText />
                                }
                            </TableCell>

                            <TableCell className="tabular-nums w-[15%] text-xs" >
                                {formatDateTime(item.created_at)}
                            </TableCell>

                            <TableCell className="tabular-nums w-[10%] text-xs">
                                <AccountStatusTag status={item.account_status} />
                            </TableCell>

                            <TableCell className="tabular-nums w-[15%] text-xs">
                                <div className="flex gap-x-1 justify-end">
                                    {/* <Button variant={'outline'} size={"sm"}>{t(commonI18Key.view)}</Button> */}

                                    <DropdownMenu>
                                        <DropdownMenuTrigger render={
                                            <Button variant={'outline'} size={'icon-sm'}><EllipsisIcon /></Button>
                                        }
                                        />
                                        <DropdownMenuContent align="end" className={'max-w-sm w-full'}>
                                            <DropdownMenuGroup>
                                                <DropdownMenuItem onClick={() => {
                                                    actionHandle({ type: "edit", data: item })
                                                }}>
                                                    <EditIcon />
                                                    {t(commonI18Key.edit)}
                                                </DropdownMenuItem>

                                                <DropdownMenuItem onClick={() => {
                                                    actionHandle({ type: "password", data: item })
                                                }}>
                                                    <KeyRoundIcon />
                                                    {t(commonI18Key.resetPassword)}
                                                </DropdownMenuItem>

                                                <DropdownMenuItem onClick={() => {
                                                    actionHandle({ type: "status", data: item })
                                                }}>
                                                    {item.account_status === 0 && <><UserXIcon />{t(iamI18Key.accountStatusDisable)}</>}
                                                    {item.account_status === 1 && <><UserCheckIcon />{t(iamI18Key.accountStatusEnable)}</>}
                                                </DropdownMenuItem>
                                            </DropdownMenuGroup>
                                            <DropdownMenuSeparator />
                                            <DropdownMenuGroup>
                                                <DropdownMenuItem variant="destructive" onClick={() => {
                                                    actionHandle({ type: "delete", data: item })
                                                }}>
                                                    <TrashIcon />
                                                    {t(commonI18Key.delete)}
                                                </DropdownMenuItem>
                                            </DropdownMenuGroup>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </div>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableList>
            </section>

            {/* 弹窗实现内容 */}
            {renderAccountDialog()}

        </div >
    )
}

