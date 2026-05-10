from dataclasses import dataclass


@dataclass(frozen=True)
class ApartmentParams:
    floor: int
    total_floors: int
    rooms: int
    area: float
    living_area: float


@dataclass(frozen=True)
class EstimateResult:
    price_per_meter: int
