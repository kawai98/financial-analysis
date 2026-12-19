from decimal import Decimal

from sqlalchemy import case, func, select
from sqlalchemy.dialects.postgresql import insert

from db.database import DBSession
from enums.transactions import TransactionType
from models import Transaction
from schemas.transaction import TransactionEventIn, TransactionFilters


class TransactionRepository:
    def __init__(self, db: DBSession):
        self.db = db

    async def insert_if_not_exists(self, event: TransactionEventIn) -> int | None:
        stmt = (
            insert(Transaction)
            .values(
                user_id=event.user_id,
                event_id=event.event_id,
                type=event.type,
                category=event.category,
                amount=event.amount,
                created_at=event.occurred_at,
            )
            .on_conflict_do_nothing(index_elements=["event_id"])
            .returning(Transaction.id)
        )
        return await self.db.scalar(stmt)

    async def get_id_by_event_id(self, event_id: int) -> int | None:
        stmt = select(Transaction.id).where(Transaction.event_id == event_id)
        return await self.db.scalar(stmt)

    async def list(self, filters: TransactionFilters) -> list[Transaction]:
        stmt = select(Transaction).where(Transaction.user_id == filters.user_id)

        if filters.tx_type is not None:
            stmt = stmt.where(Transaction.type == filters.tx_type)
        if filters.category is not None:
            stmt = stmt.where(Transaction.category == filters.category)

        stmt = (
            stmt.order_by(Transaction.created_at.desc(), Transaction.id.desc())
            .limit(filters.limit)
            .offset(filters.offset)
        )
        result = await self.db.scalars(stmt)
        return list(result.all())

    async def get_balance(self, user_id: int = 0) -> Decimal:
        stmt = select(
            func.coalesce(
                func.sum(
                    case(
                        (
                            Transaction.type == TransactionType.DEPOSIT,
                            Transaction.amount,
                        ),
                        else_=-Transaction.amount,
                    )
                ),
                Decimal(0),
            )
        ).where(Transaction.user_id == user_id)

        result = await self.db.scalar(stmt)
        return result or Decimal(0)
