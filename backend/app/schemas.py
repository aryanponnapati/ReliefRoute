from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional, Literal


class UserCreate(BaseModel):
    name: str
    email: Optional[EmailStr] = None
    is_admin: bool = False


class UserResponse(BaseModel):
    id: int
    name: str
    email: Optional[EmailStr]
    is_admin: bool
    created_at: datetime

    class Config:
      orm_mode = True

class UserUpdate(BaseModel):
    name: Optional[str] = None
    email: Optional[EmailStr] = None
    is_admin: Optional[bool] = None


class DepartmentCreate(BaseModel):
    name: str
    description: Optional[str] = None


class DepartmentResponse(BaseModel):
    id: int
    name: str
    description: Optional[str]
    created_at: datetime

    class Config:
      orm_mode = True

class DepartmentUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None


class IssueResponse(BaseModel):
    id: int
    title: str
    description: Optional[str]
    category: str
    latitude: float
    longitude: float
    status: str
    priority: str
    department_id: Optional[int]
    created_at: datetime
    updated_at: Optional[datetime]

    class Config:
      orm_mode = True

class IssueUpdate(BaseModel):
    status: Optional[Literal["reported", "in_progress", "resolved"]] = None
    priority: Optional[Literal["low", "medium", "high"]] = None
    department_id: Optional[int] = None


class ComplaintCreate(BaseModel):
    title: str
    description: str
    latitude: float
    longitude: float
    user_id: Optional[int] = None


class ComplaintResponse(BaseModel):
    id: int
    title: str
    description: str
    category: str
    latitude: float
    longitude: float
    user_id: Optional[int]
    issue_id: Optional[int]
    status: str
    created_at: datetime
    updated_at: Optional[datetime]

    class Config:
        orm_mode = True