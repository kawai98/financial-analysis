import datetime
from decimal import Decimal

from pydantic import BaseModel, ConfigDict


class DailyPortfolioStatsRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    user_id: int
    date: datetime.date
    inflow: Decimal
    outflow: Decimal
    not_change: Decimal
    closing_balance: Decimal


class DailyPortfolioStatsList(BaseModel):
    items: list[DailyPortfolioStatsRead]
