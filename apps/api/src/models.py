from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, Date, Time, Text, JSON, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from .db import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)
    full_name = Column(String(255), nullable=True)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())

    preferences = relationship("UserPreferences", back_populates="user", uselist=False)
    trips = relationship("Trip", back_populates="user")
    refresh_tokens = relationship("RefreshToken", back_populates="user")


class UserPreferences(Base):
    __tablename__ = "user_preferences"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    interests = Column(JSON, nullable=True)
    budget_level = Column(String(50), nullable=True)
    preferred_pace = Column(String(50), nullable=True)
    senior_friendly = Column(Boolean, default=False)
    avoid_trekking = Column(Boolean, default=False)
    indoor_only = Column(Boolean, default=False)
    veg_only = Column(Boolean, default=False)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())

    user = relationship("User", back_populates="preferences")


class POI(Base):
    __tablename__ = "pois"

    id = Column(String(50), primary_key=True)
    name = Column(String(255), nullable=False)
    city = Column(String(100), nullable=False)
    lat = Column(Float, nullable=False)
    lon = Column(Float, nullable=False)
    category = Column(String(100), nullable=False)
    avg_duration_min = Column(Integer, nullable=False)
    entry_fee = Column(Integer, default=0)
    typical_cost = Column(Integer, default=0)
    tags = Column(JSON, nullable=True)
    best_time_of_day = Column(String(50), nullable=True)
    notes = Column(Text, nullable=True)
    source_url = Column(String(500), nullable=True)
    created_at = Column(DateTime, server_default=func.now())


class Trip(Base):
    __tablename__ = "trips"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    title = Column(String(255), nullable=False)
    start_date = Column(Date, nullable=False)
    end_date = Column(Date, nullable=False)
    city = Column(String(100), nullable=False)
    status = Column(String(50), default="planned")
    total_cost = Column(Integer, nullable=True)
    total_travel_min = Column(Integer, nullable=True)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())

    user = relationship("User", back_populates="trips")
    items = relationship("TripItem", back_populates="trip", cascade="all, delete-orphan")
    feedback = relationship("TripFeedback", back_populates="trip")


class TripItem(Base):
    __tablename__ = "trip_items"

    id = Column(Integer, primary_key=True, index=True)
    trip_id = Column(Integer, ForeignKey("trips.id", ondelete="CASCADE"), nullable=False)
    poi_id = Column(String(50), ForeignKey("pois.id"), nullable=False)
    day_index = Column(Integer, nullable=False)
    slot_index = Column(Integer, nullable=False)
    start_time = Column(Time, nullable=False)
    end_time = Column(Time, nullable=False)
    travel_min_from_prev = Column(Integer, default=0)
    cost_est = Column(Integer, default=0)
    created_at = Column(DateTime, server_default=func.now())

    trip = relationship("Trip", back_populates="items")
    poi = relationship("POI")


class TripFeedback(Base):
    __tablename__ = "trip_feedback"

    id = Column(Integer, primary_key=True, index=True)
    trip_id = Column(Integer, ForeignKey("trips.id", ondelete="CASCADE"), nullable=False)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    rating = Column(Integer, nullable=False)
    comments = Column(Text, nullable=True)
    created_at = Column(DateTime, server_default=func.now())

    trip = relationship("Trip", back_populates="feedback")


class RefreshToken(Base):
    __tablename__ = "refresh_tokens"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    token = Column(String(500), unique=True, nullable=False)
    expires_at = Column(DateTime, nullable=False)
    created_at = Column(DateTime, server_default=func.now())

    user = relationship("User", back_populates="refresh_tokens")