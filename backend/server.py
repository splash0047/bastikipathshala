from fastapi import FastAPI, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from motor.motor_asyncio import AsyncIOMotorClient
from typing import Optional, List
import os
from datetime import datetime
import uuid

app = FastAPI(title="Basti Ke Pathshala API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# MongoDB connection
MONGO_URL = os.environ.get("MONGO_URL", "mongodb://localhost:27017/bastikipathshala")
client = AsyncIOMotorClient(MONGO_URL)
db = client.bastikipathshala

# Pydantic models
class VolunteerForm(BaseModel):
    id: Optional[str] = None
    name: str
    email: EmailStr
    phone: str
    age: int
    address: str
    skills: str
    motivation: str
    availability: str
    experience: Optional[str] = ""
    created_at: Optional[datetime] = None

class DonationForm(BaseModel):
    id: Optional[str] = None
    donor_name: str
    email: EmailStr
    phone: Optional[str] = ""
    amount: float
    message: Optional[str] = ""
    donation_type: str  # monthly, one-time
    created_at: Optional[datetime] = None

class ContactForm(BaseModel):
    id: Optional[str] = None
    name: str
    email: EmailStr
    subject: str
    message: str
    created_at: Optional[datetime] = None

@app.on_event("startup")
async def startup_event():
    # Create indexes
    await db.volunteers.create_index("email", unique=True)
    await db.donations.create_index("email")
    await db.contacts.create_index("email")

@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "message": "Basti Ke Pathshala API is running"}

@app.post("/api/volunteers")
async def submit_volunteer_form(volunteer: VolunteerForm):
    try:
        volunteer.id = str(uuid.uuid4())
        volunteer.created_at = datetime.now()
        
        # Check if email already exists
        existing = await db.volunteers.find_one({"email": volunteer.email})
        if existing:
            raise HTTPException(status_code=400, detail="Email already registered as volunteer")
        
        result = await db.volunteers.insert_one(volunteer.dict())
        return {"message": "Volunteer application submitted successfully", "id": volunteer.id}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/volunteers")
async def get_volunteers():
    try:
        volunteers = await db.volunteers.find({}, {"_id": 0}).to_list(length=None)
        return {"volunteers": volunteers, "count": len(volunteers)}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/donations")
async def submit_donation_form(donation: DonationForm):
    try:
        donation.id = str(uuid.uuid4())
        donation.created_at = datetime.now()
        
        result = await db.donations.insert_one(donation.dict())
        return {"message": "Donation submitted successfully", "id": donation.id}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/donations")
async def get_donations():
    try:
        donations = await db.donations.find({}, {"_id": 0}).to_list(length=None)
        total_amount = sum(d.get("amount", 0) for d in donations)
        return {"donations": donations, "count": len(donations), "total_amount": total_amount}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/contact")
async def submit_contact_form(contact: ContactForm):
    try:
        contact.id = str(uuid.uuid4())
        contact.created_at = datetime.now()
        
        result = await db.contacts.insert_one(contact.dict())
        return {"message": "Contact form submitted successfully", "id": contact.id}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/stats")
async def get_stats():
    try:
        volunteer_count = await db.volunteers.count_documents({})
        donations = await db.donations.find({}, {"_id": 0}).to_list(length=None)
        donation_count = len(donations)
        total_amount = sum(d.get("amount", 0) for d in donations)
        contact_count = await db.contacts.count_documents({})
        
        return {
            "volunteers": volunteer_count,
            "donations": donation_count,
            "total_donations": total_amount,
            "contacts": contact_count
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)