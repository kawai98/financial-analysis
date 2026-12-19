from decimal import Decimal
from typing import Annotated

from fastapi import Depends

from models.transaction import Transaction
from repositories.transaction import TransactionRepository
from schemas.transaction import (
    EventIngestionResult,
    TransactionEventIn,
    TransactionFilters,
)

# Удобный алиас для репозитория
TransactionRepo = Annotated[TransactionRepository, Depends()]


class TransactionService:
    def __init__(self, repo: TransactionRepo):
        self.repo = repo

    async def create_idempotent(
        self, event: TransactionEventIn
    ) -> EventIngestionResult:
        new_tx_id = await self.repo.insert_if_not_exists(event)
        if new_tx_id is not None:
            return EventIngestionResult(
                event_id=event.event_id,
                status="processed",
                transaction_id=new_tx_id,
            )

        existing_id = await self.repo.get_id_by_event_id(event.event_id)
        return EventIngestionResult(
            event_id=event.event_id,
            status="duplicate",
            transaction_id=existing_id,
        )

    async def get_list(self, filters: TransactionFilters) -> list[Transaction]:
        return await self.repo.list(filters)

    async def get_balance(self, user_id: int = 0) -> Decimal:
        return await self.repo.get_balance(user_id=user_id)
