import os
from typing import Optional, Literal
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Query, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError
from pydantic import BaseModel, Field, field_validator
from supabase import create_client, Client
from postgrest.exceptions import APIError

load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_SERVICE_ROLE_KEY")
FRONTEND_ORIGIN = os.getenv("FRONTEND_ORIGIN", "http://localhost:5173")

supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

app = FastAPI(
    title="TravelAPI",
    description="Inspired by JomCode. Here is my dedicated travel-log for 11zain ✈️. Tracking cities **Visited**, **Planning** next, and a massive **Wishlist**. Memories to remember.",)


#notes:adding CORSMiddleware-this is bridge from frontend(React) to backend(FastAPI)#
app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_ORIGIN],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],)

#Note:Error message "Found Error" it doesn't match to status. This is Bad Request handler. 
#async def was used to allows multiple request
@app.exception_handler(RequestValidationError)
async def to_validate_error(request, exc):
 return JSONResponse(
 status_code=status.HTTP_400_BAD_REQUEST,
 content={
 "success": False,
 "error": "Found Error",
 "message": "Status must be 'Wishlist', 'Planning', or 'Visited', year must be between 2000 and 2100, and comments cannot exceed 260 characters.",
 },)

#notes: setup pydantic schema. These are my checklist.I only have 1 status and status type must be define first
#class in python for creating template 
StatusType = Literal["Wishlist", "Planning", "Visited"]

class DestinationCreate(BaseModel):
    city_name: str = Field(..., min_length=1)
    country: str = Field(..., min_length=1)
    status: StatusType = "Wishlist"
    year: Optional[int] = Field(default=None, ge=2000, le=2100)
    comments: Optional[str] = Field(default=None, max_length=260)

#note; this one allows me to update 1 field instead of rewriting whole thing.
class DestinationUpdate(BaseModel):
    city_name: Optional[str] = Field(default=None, min_length=1)
    country: Optional[str] = Field(default=None, min_length=1)
    status: Optional[StatusType] = None
    year: Optional[int] = Field(default=None, ge=2000, le=2100)
    comments: Optional[str] = Field(default=None, max_length=260)

# Database helper pointing to your custom schema and table
def db():
    return supabase.schema("travelapi").table("destinations")

#CRUD start
#1 CREATE is POST /destinations @ to get or refer app=is my variable tadi refer to FASTAPI ie travelAPI.
@app.post("/destinations", status_code=status.HTTP_201_CREATED)
def create_destination(payload: DestinationCreate):
    try:
        res = db().insert(payload.model_dump(exclude_none=True)).execute()
        return {
            "success": True,
            "message": "Destination added to TravelAPI",
            "data": res.data[0],
        }
    except APIError as e:
        if e.code == "23505":  # PostgreSQL unique violation
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="This city and country already exist in TravelAPI.",
            )
        raise HTTPException(status_code=400, detail=e.message)

#2 READ is GET /destinations
@app.get("/destinations")
def get_destinations(status_filter: Optional[StatusType] = Query(default=None, alias="status")):
    query = db().select("*").order("id")
    if status_filter:
        query = query.eq("status", status_filter)
    res = query.execute()
    return {
        "success": True,
        "count": len(res.data),
        "data": res.data,
    }

#4 READ (One) - GET /destinations/{id}
@app.get("/destinations/{destination_id}")
def get_destination(destination_id: int):
    res = db().select("*").eq("id", destination_id).execute()
    if not res.data:
        raise HTTPException(status_code=404, detail="Destination not found")
    return {"success": True, "data": res.data[0]}

#5 UPDATE is PUT /destinations/{id}
@app.put("/destinations/{destination_id}")
def update_destination(destination_id: int, payload: DestinationUpdate):
    updates = payload.model_dump(exclude_unset=True)
    if not updates:
        raise HTTPException(status_code=400, detail="No fields provided to update")
    try:
        res = db().update(updates).eq("id", destination_id).execute()
        if not res.data:
            raise HTTPException(status_code=404, detail="Destination not found")
        return {
            "success": True,
            "message": "Destination updated",
            "data": res.data[0],
        }
    except APIError as e:
        if e.code == "23505":
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="This city and country already exist in TravelAPI.",
            )
        raise HTTPException(status_code=400, detail=e.message)

#6 DELETE is DELETE /destinations/{id}
@app.delete("/destinations/{destination_id}")
def delete_destination(destination_id: int):
    res = db().delete().eq("id", destination_id).execute()
    if not res.data:
        raise HTTPException(status_code=404, detail="Destination not found")
    return {"success": True, "message": "Destination deleted"}

