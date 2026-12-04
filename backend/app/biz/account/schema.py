from pydantic import BaseModel
from app.core.meta import FIELD_CREATED_AT
from .meta import AccountFields as AF


class ReqCreateAccount(BaseModel):
    """创建账号请求"""
    account: str = AF.account.to_field()
    nickname: str = AF.nickname.to_field()
    password_encrypted: str = AF.password_encrypted.to_field()
    avatar_url: str = AF.avatar_url.to_field(default="")
    email: str = AF.email.to_field(default="")
    phone: str = AF.phone.to_field(default="")


class ArgCreateAccount(BaseModel):
    account_uuid: str = AF.account_uuid.to_field()
    account: str = AF.account.to_field()
    nickname: str = AF.nickname.to_field()
    avatar_url: str = AF.avatar_url.to_field(default="")
    email: str = AF.email.to_field(default="")
    phone: str = AF.phone.to_field(default="")
    password: str = AF.password.to_field(default="")


class RspCreateAccount(BaseModel):
    """创建账号返回"""
    account_uuid: str = AF.account_uuid.to_field()


class RspAccountListItem(BaseModel):
    """查询账号列表返回内容"""
    account_uuid: str = AF.account_uuid.to_field()
    account: str = AF.account.to_field()
    nickname: str = AF.nickname.to_field()
    avatar_url: str = AF.avatar_url.to_field(default="")
    email: str = AF.email.to_field(default="")
    account_status: int = AF.account_status.to_field()
    phone_masked: str = AF.phone_masked.to_field()
    created_at: FIELD_CREATED_AT


class ReqSetAccountStatus(BaseModel):
    """设置账号状态请求"""
    account_uuid: str = AF.account_uuid.to_field()


class ReqEditAccount(BaseModel):
    """编辑账号请求"""
    account_uuid: str = AF.account_uuid.to_field()
    nickname: str | None = AF.nickname.to_field(default=None)
    avatar_url: str | None = AF.avatar_url.to_field(default=None)
    email: str | None = AF.email.to_field(default=None)
    phone: str | None = AF.phone.to_field(default=None)


class ReqDeleteAccount(BaseModel):
    """删除账号请求"""
    account_uuid: str = AF.account_uuid.to_field()
