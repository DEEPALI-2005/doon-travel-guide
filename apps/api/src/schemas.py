from pydantic import BaseModel, EmailStr
from typing import List, Optional
from datetime import datetime, date, time


class UserCreate(BaseModel):
    email: EmailStr
    password: str
    full_name: Optional[str] = None


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    id: int
    email: str
    full_name: Optional[str]
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"


class TokenRefresh(BaseModel):
    refresh_token: str


class PreferencesUpdate(BaseModel):
    interests: Optional[List[str]] = None
    budget_level: Optional[str] = None
    preferred_pace: Optional[str] = None
    senior_friendly: Optional[bool] = False
    avoid_trekking: Optional[bool] = False
    indoor_only: Optional[bool] = False
    veg_only: Optional[bool] = False


class PreferencesResponse(BaseModel):
    id: int
    user_id: int
    interests: Optional[List[str]]
    budget_level: Optional[str]
    preferred_pace: Optional[str]
    senior_friendly: bool
    avoid_trekking: bool
    indoor_only: bool
    veg_only: bool

    class Config:
        from_attributes = True


class POIResponse(BaseModel):
    id: str
    name: str
    city: str
    lat: float
    lon: float
    category: str
    avg_duration_min: int
    entry_fee: int
    typical_cost: int
    tags: Optional[List[str]]
    best_time_of_day: Optional[str]
    notes: Optional[str]
    source_url: Optional[str]

    class Config:
        from_attributes = True


class TripPlanRequest(BaseModel):
    city: str
    start_date: date
    end_date: date
    daily_start_time: time = time(9, 0)
    daily_end_time: time = time(18, 0)
    interests: Optional[List[str]] = []
    budget_level: Optional[str] = "medium"
    senior_friendly: Optional[bool] = False
    avoid_trekking: Optional[bool] = False
    indoor_only: Optional[bool] = False
    veg_only: Optional[bool] = False


class TripItemResponse(BaseModel):
    id: int
    poi_id: str
    poi_name: str
    day_index: int
    slot_index: int
    start_time: time
    end_time: time
    travel_min_from_prev: int
    cost_est: int

    class Config:
        from_attributes = True


class TripResponse(BaseModel):
    id: int
    title: str
    start_date: date
    end_date: date
    city: str
    status: str
    total_cost: Optional[int]
    total_travel_min: Optional[int]
    items: List[TripItemResponse]
    created_at: datetime

    class Config:
        from_attributes = True


class TripFeedbackCreate(BaseModel):
    rating: int
    comments: Optional[str] = None


class TripFeedbackResponse(BaseModel):
    id: int
    trip_id: int
    rating: int
    comments: Optional[str]
    created_at: datetime

    class Config:
        from_attributes = True


class ChatRefineRequest(BaseModel):
    trip_id: int
    message: str


class ChatExplainRequest(BaseModel):
    query: str
    context: Optional[List[str]] = []


class ChatExplainResponse(BaseModel):
    answer: str
    citations: List[str]


class ItinerarySummary(BaseModel):
    total_cost: int
    total_travel_min: int
    total_pois: int
    days_count: int


class DaySlot(BaseModel):
    start: time
    end: time
    poi_id: str
    poi_name: str
    travel_min: int
    cost_est: int


class DaySchedule(BaseModel):
    day_index: int
    slots: List[DaySlot]


class ItineraryResponse(BaseModel):
    trip_id: int
    days: List[DaySchedule]
    summary: ItinerarySummary