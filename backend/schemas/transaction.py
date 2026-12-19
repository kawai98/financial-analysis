import datetime
from decimal import Decimal
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field

from enums.transactions import TransactionType


class TransactionFilters(BaseModel):
    user_id: int = Field(default=0, ge=0)
    tx_type: TransactionType | None = None
    category: str | None = None
    limit: int = Field(default=50, ge=1, le=100)
    offset: int = Field(default=0, ge=0)


class TransactionEventIn(BaseModel):
    event_id: int = Field(gt=0)
    user_id: int = Field(gt=0)
    type: TransactionType
    category: str | None = Field(default=None, max_length=50)
    amount: Decimal = Field(gt=0, max_length=18, decimal_places=0)
    occurred_at: datetime.date


class EventIngestionResult(BaseModel):
    event_id: int
    status: Literal["processed", "duplicate", "rejected"]
    transaction_id: int | None = None


class TransatctionRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    user_id: int
    event_id: int
    type: TransactionType
    category: str | None
    amount: Decimal
    created_at: datetime.date
