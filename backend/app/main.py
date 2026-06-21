import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(title="Bharat Olympic Scout AI", version="0.1.0")

frontend_origin = os.getenv("FRONTEND_ORIGIN", "http://localhost:3000")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[frontend_origin],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class AthleteProfile(BaseModel):
    name: str
    age: int = Field(ge=8, le=25)
    state: str
    district: str
    sport: str
    event: str
    performance_score: float = Field(ge=0, le=100)
    growth_rate: float = Field(ge=0, le=100)
    consistency: float = Field(ge=0, le=100)
    access_gap: float = Field(ge=0, le=100)


class ScoutResult(BaseModel):
    athlete: AthleteProfile
    olympic_potential: float
    scout_band: str
    recommended_actions: list[str]


def score_athlete(athlete: AthleteProfile) -> float:
    weighted = (
        athlete.performance_score * 0.42
        + athlete.growth_rate * 0.25
        + athlete.consistency * 0.2
        + athlete.access_gap * 0.13
    )
    age_bonus = 4 if 12 <= athlete.age <= 18 else 0
    return round(min(weighted + age_bonus, 100), 1)


def band_for(score: float) -> str:
    if score >= 85:
        return "Elite Watchlist"
    if score >= 72:
        return "High Potential"
    if score >= 58:
        return "Development Track"
    return "Monitor"


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/scout", response_model=ScoutResult)
def scout(athlete: AthleteProfile) -> ScoutResult:
    score = score_athlete(athlete)
    actions = [
        f"Invite {athlete.name} to the next {athlete.sport} district trial.",
        "Assign a certified coach mentor for a 12-week performance block.",
        "Share scholarship and equipment support options with guardian approval.",
    ]
    return ScoutResult(
        athlete=athlete,
        olympic_potential=score,
        scout_band=band_for(score),
        recommended_actions=actions,
    )
