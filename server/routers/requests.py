from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional

from supabase_client import supabase

router = APIRouter(prefix="/requests", tags=["requests"])


class RequestIn(BaseModel):
    customer_id: str
    title: str
    description: Optional[str] = None
    category: Optional[str] = None
    urgency: Optional[str] = None
    budget: Optional[float] = None
    image_url: Optional[str] = None


@router.get("/")
def list_requests(status: Optional[str] = None):
    q = supabase.table("requests").select("*").order("created_at", desc=True)
    if status:
        q = q.eq("status", status)
    res = q.execute()
    return res.data or []


@router.get("/{request_id}")
def get_request(request_id: str):
    res = supabase.table("requests").select("*").eq("id", request_id).single().execute()
    if not res.data:
        raise HTTPException(status_code=404, detail="Request not found")
    return res.data


@router.post("/")
def create_request(payload: RequestIn):
    res = supabase.table("requests").insert(payload.model_dump()).execute()
    if not res.data:
        raise HTTPException(status_code=400, detail="Failed to create request")
    return res.data[0]
