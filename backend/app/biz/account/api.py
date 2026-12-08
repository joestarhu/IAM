from fastapi import APIRouter, Security, Depends
from app.core.meta import APIResource
from app.core.schemas import APIResponse, PaginationData
from app.core.utils import SecurityUtils, UUIDGenUtils
from app.biz.deps import get_actor, get_pagination
from .service import AccountService
from .meta import AccountStatusOpts
from .schema import (
    ReqCreateAccount,
    RspCreateAccount,
    ArgCreateAccount,
    RspAccountListItem,
    ReqSetAccountStatus,
    ReqEditAccount,
    ReqDeleteAccount,
)

api = APIRouter()
res = [
    LIST := APIResource("/list", "获取账号列表信息", "account:list"),
    DETAIL := APIResource("/detail", "获取账号详情", "account:detail"),
    CREATE := APIResource("/create", "创建账号", "account:create"),
    EDIT := APIResource("/edit", "编辑账号", "account:edit"),
    DEL := APIResource("/delete", "删除账号", "account:delete"),
    ENABLE := APIResource("/enable", "启用账号", "account:enable"),
    DISABLE := APIResource("/disable", "停用账号", "account:disable"),
]


@api.get(**LIST.method_kwargs)
async def get_account_list(
    nickname: str | None = None,
    account: str | None = None,
    account_status: AccountStatusOpts | None = None,
    actor=Security(get_actor, scopes=LIST.scopes),
    pagination=Depends(get_pagination)
) -> APIResponse[PaginationData[RspAccountListItem]]:
    data = await AccountService.get_account_list(actor, pagination, nickname, account, account_status)
    return APIResponse(data=data)


@api.get(**DETAIL.method_kwargs)
async def get_accout_detail(
    account_uuid: str,
    actor=Security(get_actor, scopes=DETAIL.scopes),
) -> APIResponse:
    data = await AccountService.get_account_detail(actor, account_uuid)
    return APIResponse(data=data)


@api.post(**CREATE.method_kwargs)
async def create_account(
    req: ReqCreateAccount,
    actor=Security(get_actor, scopes=CREATE.scopes)
) -> APIResponse[RspCreateAccount]:
    password = SecurityUtils.req_params_decrypt(req.password_encrypted)

    params = ArgCreateAccount(
        account_uuid=UUIDGenUtils.gen_account(),
        password=password,
        **req.model_dump()
    )

    data = await AccountService.create_account(actor, params)
    return APIResponse(data=data)


@api.post(**EDIT.method_kwargs)
async def edit_account(
    req: ReqEditAccount,
    actor=Security(get_actor, scopes=EDIT.scopes)
) -> APIResponse:
    await AccountService.edit_account(actor, req)
    return APIResponse()


@api.post(**DEL.method_kwargs)
async def del_account(
    req: ReqDeleteAccount,
    actor=Security(get_actor, scopes=DEL.scopes)
) -> APIResponse:
    await AccountService.del_account(actor, req.account_uuid)
    return APIResponse()


@api.post(**ENABLE.method_kwargs)
async def enable_account(
    req: ReqSetAccountStatus,
    actor=Security(get_actor, scopes=ENABLE.scopes)
) -> APIResponse:
    await AccountService.set_account_status(actor, req.account_uuid, AccountStatusOpts.ENABLE)
    return APIResponse()


@api.post(**DISABLE.method_kwargs)
async def disable_account(
    req: ReqSetAccountStatus,
    actor=Security(get_actor, scopes=DISABLE.scopes)
) -> APIResponse:
    await AccountService.set_account_status(actor, req.account_uuid, AccountStatusOpts.DISABLE)
    return APIResponse()
