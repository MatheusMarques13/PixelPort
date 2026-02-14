from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# ============================================================
# Models
# ============================================================

class Stats(BaseModel):
    projectsCompleted: int = 0
    clientsWorldwide: int = 0
    yearsExperience: int = 0
    awardsWon: int = 0

class SocialLinks(BaseModel):
    twitter: str = ""
    github: str = ""
    dribbble: str = ""
    instagram: str = ""

class Profile(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    tagline: str = ""
    role: str = ""
    email: str = ""
    location: str = ""
    bio: str = ""
    longBio: str = ""
    stats: Stats = Stats()
    socialLinks: SocialLinks = SocialLinks()

class Project(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str = ""
    categories: List[str] = []
    bgColor: str = "#ffd1e7"
    textColor: str = "#151515"
    image: str = ""
    year: str = ""
    featured: bool = False
    order: int = 0

class Skill(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    level: int = 50
    category: str = "Core"

class Testimonial(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    role: str = ""
    text: str = ""
    avatar: str = ""

class Service(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str = ""
    color: str = "#ffd1e7"

class ContactMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    projectType: str = ""
    message: str
    createdAt: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class ContactMessageCreate(BaseModel):
    name: str
    email: str
    projectType: str = ""
    message: str

# ============================================================
# API Endpoints
# ============================================================

@api_router.get("/")
async def root():
    return {"message": "Pixel_Craft Portfolio API"}

@api_router.get("/profile", response_model=Profile)
async def get_profile():
    doc = await db.profile.find_one({}, {"_id": 0})
    if not doc:
        raise HTTPException(status_code=404, detail="Profile not found")
    return Profile(**doc)

@api_router.get("/projects", response_model=List[Project])
async def get_projects():
    docs = await db.projects.find({}, {"_id": 0}).sort("order", 1).to_list(100)
    return [Project(**d) for d in docs]

@api_router.get("/skills", response_model=List[Skill])
async def get_skills():
    docs = await db.skills.find({}, {"_id": 0}).to_list(100)
    return [Skill(**d) for d in docs]

@api_router.get("/testimonials", response_model=List[Testimonial])
async def get_testimonials():
    docs = await db.testimonials.find({}, {"_id": 0}).to_list(100)
    return [Testimonial(**d) for d in docs]

@api_router.get("/services", response_model=List[Service])
async def get_services():
    docs = await db.services.find({}, {"_id": 0}).to_list(100)
    return [Service(**d) for d in docs]

@api_router.post("/contact", response_model=ContactMessage)
async def submit_contact(input: ContactMessageCreate):
    msg = ContactMessage(**input.model_dump())
    await db.contact_messages.insert_one(msg.model_dump())
    logger.info(f"New contact message from {msg.name} ({msg.email})")
    return msg

@api_router.get("/contact", response_model=List[ContactMessage])
async def get_contact_messages():
    docs = await db.contact_messages.find({}, {"_id": 0}).to_list(100)
    return [ContactMessage(**d) for d in docs]

# ============================================================
# Include router & middleware
# ============================================================

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ============================================================
# Seed Data
# ============================================================

SEED_PROFILE = {
    "id": str(uuid.uuid4()),
    "name": "PIXEL_CRAFT",
    "tagline": "Crafting Worlds One Pixel at a Time",
    "role": "Pixel Art Director & Game Artist",
    "email": "hello@pixelcraft.studio",
    "location": "Tokyo, Japan",
    "bio": "Pixel art director and game artist with over 8 years of experience creating immersive retro-styled game worlds, character designs, and animated sprites. My work blends nostalgic 8-bit aesthetics with modern game design principles to deliver unforgettable visual experiences.",
    "longBio": "Starting as a self-taught pixel artist in 2017, I fell in love with the constraints and creativity that pixel art demands. Every pixel matters \u2014 and that philosophy drives everything I create. From indie game studios to major brands seeking retro-inspired campaigns, I bring meticulous attention to detail and a deep understanding of color theory, animation principles, and game design.",
    "stats": {"projectsCompleted": 120, "clientsWorldwide": 45, "yearsExperience": 8, "awardsWon": 12},
    "socialLinks": {"twitter": "https://twitter.com", "github": "https://github.com", "dribbble": "https://dribbble.com", "instagram": "https://instagram.com"}
}

SEED_PROJECTS = [
    {"id": str(uuid.uuid4()), "title": "Neon Dungeons", "description": "A roguelike dungeon crawler featuring handcrafted pixel environments and 200+ unique sprites", "categories": ["Game Art", "Character Design"], "bgColor": "#ffd1e7", "textColor": "#151515", "image": "https://images.unsplash.com/photo-1579373903781-fd5c0c30c4cd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MDV8MHwxfHNlYXJjaHwxfHxwaXhlbCUyMGdhbWV8ZW58MHx8fHwxNzcxMDk2ODk3fDA&ixlib=rb-4.1.0&q=85&w=800", "year": "2025", "featured": True, "order": 1},
    {"id": str(uuid.uuid4()), "title": "Cosmic Wanderer", "description": "Sci-fi exploration game with procedurally generated pixel art galaxies and alien creatures", "categories": ["World Building", "Animation"], "bgColor": "#d987ff", "textColor": "#151515", "image": "https://images.unsplash.com/photo-1562229125-6d6075419a22?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzN8MHwxfHNlYXJjaHw0fHxwaXhlbCUyMGFydHxlbnwwfHx8fDE3NzEwOTY4ODh8MA&ixlib=rb-4.1.0&q=85&w=800", "year": "2024", "featured": True, "order": 2},
    {"id": str(uuid.uuid4()), "title": "Retro Wave UI Kit", "description": "Complete UI component library inspired by 80s arcade aesthetics for modern web apps", "categories": ["UI Design", "Design System"], "bgColor": "#f6fd87", "textColor": "#151515", "image": "https://images.unsplash.com/photo-1650963310446-011fc6a28367?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzN8MHwxfHNlYXJjaHwxfHxwaXhlbCUyMGFydHxlbnwwfHx8fDE3NzEwOTY4ODh8MA&ixlib=rb-4.1.0&q=85&w=800", "year": "2024", "featured": False, "order": 3},
    {"id": str(uuid.uuid4()), "title": "Heart Quest", "description": "Charming adventure RPG with hand-animated pixel characters and emotional storytelling", "categories": ["Game Art", "Sprite Animation"], "bgColor": "#b7fbff", "textColor": "#151515", "image": "https://images.unsplash.com/photo-1765196176394-e028da216775?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzF8MHwxfHNlYXJjaHw0fHw4LWJpdCUyMHJldHJvfGVufDB8fHx8MTc3MTA5Njg5M3ww&ixlib=rb-4.1.0&q=85&w=800", "year": "2024", "featured": True, "order": 4},
    {"id": str(uuid.uuid4()), "title": "Pixel Portraits", "description": "Commission series of pixel art portraits for gaming influencers and streamers", "categories": ["Character Design", "Portraits"], "bgColor": "#88a2ff", "textColor": "#151515", "image": "https://images.unsplash.com/photo-1737935550267-ec8a6efc28c7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MDV8MHwxfHNlYXJjaHwzfHxwaXhlbCUyMGdhbWV8ZW58MHx8fHwxNzcxMDk2ODk3fDA&ixlib=rb-4.1.0&q=85&w=800", "year": "2023", "featured": False, "order": 5},
    {"id": str(uuid.uuid4()), "title": "Arcade Nostalgia", "description": "Brand identity and pixel art campaign for a retro gaming convention", "categories": ["Brand Design", "Campaign"], "bgColor": "#78d692", "textColor": "#151515", "image": "https://images.unsplash.com/photo-1621529931703-1795723337f1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MDV8MHwxfHNlYXJjaHw0fHxwaXhlbCUyMGdhbWV8ZW58MHx8fHwxNzcxMDk2ODk3fDA&ixlib=rb-4.1.0&q=85&w=800", "year": "2023", "featured": False, "order": 6},
    {"id": str(uuid.uuid4()), "title": "Chromatic Cards", "description": "Collectible trading card game with 500+ unique pixel art creature designs", "categories": ["Illustration", "Game Art"], "bgColor": "#ff965a", "textColor": "#151515", "image": "https://images.unsplash.com/photo-1765988128954-354748dca1f6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzF8MHwxfHNlYXJjaHwyfHw4LWJpdCUyMHJldHJvfGVufDB8fHx8MTc3MTA5Njg5M3ww&ixlib=rb-4.1.0&q=85&w=800", "year": "2023", "featured": True, "order": 7},
    {"id": str(uuid.uuid4()), "title": "Pixel Faces", "description": "Experimental series exploring identity through minimalist pixel art portraits", "categories": ["Fine Art", "Portraits"], "bgColor": "#b6cbcb", "textColor": "#151515", "image": "https://images.unsplash.com/photo-1634320714682-ae8b9c9cee60?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzN8MHwxfHNlYXJjaHwzfHxwaXhlbCUyMGFydHxlbnwwfHx8fDE3NzEwOTY4ODh8MA&ixlib=rb-4.1.0&q=85&w=800", "year": "2022", "featured": False, "order": 8},
]

SEED_SKILLS = [
    {"id": str(uuid.uuid4()), "name": "Pixel Art", "level": 98, "category": "Core"},
    {"id": str(uuid.uuid4()), "name": "Sprite Animation", "level": 95, "category": "Core"},
    {"id": str(uuid.uuid4()), "name": "Character Design", "level": 92, "category": "Core"},
    {"id": str(uuid.uuid4()), "name": "Tileset Design", "level": 90, "category": "Core"},
    {"id": str(uuid.uuid4()), "name": "Aseprite", "level": 96, "category": "Tools"},
    {"id": str(uuid.uuid4()), "name": "Photoshop", "level": 85, "category": "Tools"},
    {"id": str(uuid.uuid4()), "name": "Unity 2D", "level": 78, "category": "Tools"},
    {"id": str(uuid.uuid4()), "name": "Godot Engine", "level": 82, "category": "Tools"},
    {"id": str(uuid.uuid4()), "name": "Game UI/UX", "level": 88, "category": "Design"},
    {"id": str(uuid.uuid4()), "name": "Color Theory", "level": 94, "category": "Design"},
    {"id": str(uuid.uuid4()), "name": "World Building", "level": 86, "category": "Design"},
    {"id": str(uuid.uuid4()), "name": "Isometric Art", "level": 80, "category": "Design"},
]

SEED_TESTIMONIALS = [
    {"id": str(uuid.uuid4()), "name": "Yuki Tanaka", "role": "Lead Developer, IndieForge Studios", "text": "Working with Pixel_Craft transformed our game completely. The attention to every single pixel, the fluid animations, and the cohesive art direction elevated our project beyond what we imagined.", "avatar": "YT"},
    {"id": str(uuid.uuid4()), "name": "Marcus Chen", "role": "Creative Director, Retro Collective", "text": "An absolute master of the craft. The brand identity they created for our gaming convention perfectly captured the nostalgic essence we were after while feeling completely fresh and modern.", "avatar": "MC"},
    {"id": str(uuid.uuid4()), "name": "Sofia Rivera", "role": "Game Designer, Moonlit Games", "text": "The character designs and sprite animations brought our game world to life. Every frame was thoughtfully crafted with incredible personality and charm. A true pixel art virtuoso.", "avatar": "SR"},
]

SEED_SERVICES = [
    {"id": str(uuid.uuid4()), "title": "Game Art Direction", "description": "Complete visual direction for indie games including environment design, character art, and UI systems", "color": "#ffd1e7"},
    {"id": str(uuid.uuid4()), "title": "Sprite Animation", "description": "Hand-crafted frame-by-frame pixel animations for characters, effects, and environmental elements", "color": "#d987ff"},
    {"id": str(uuid.uuid4()), "title": "Brand & Identity", "description": "Pixel art-inspired branding, logos, and visual identity systems for games and tech companies", "color": "#f6fd87"},
    {"id": str(uuid.uuid4()), "title": "Tileset & World Design", "description": "Modular tileset creation and world building for platformers, RPGs, and adventure games", "color": "#88a2ff"},
]

async def seed_database():
    """Seed database with initial data if collections are empty."""
    try:
        profile_count = await db.profile.count_documents({})
        if profile_count == 0:
            await db.profile.insert_one(SEED_PROFILE)
            logger.info("Seeded profile collection")

        project_count = await db.projects.count_documents({})
        if project_count == 0:
            await db.projects.insert_many(SEED_PROJECTS)
            logger.info(f"Seeded {len(SEED_PROJECTS)} projects")

        skill_count = await db.skills.count_documents({})
        if skill_count == 0:
            await db.skills.insert_many(SEED_SKILLS)
            logger.info(f"Seeded {len(SEED_SKILLS)} skills")

        testimonial_count = await db.testimonials.count_documents({})
        if testimonial_count == 0:
            await db.testimonials.insert_many(SEED_TESTIMONIALS)
            logger.info(f"Seeded {len(SEED_TESTIMONIALS)} testimonials")

        service_count = await db.services.count_documents({})
        if service_count == 0:
            await db.services.insert_many(SEED_SERVICES)
            logger.info(f"Seeded {len(SEED_SERVICES)} services")

        logger.info("Database seed check complete")
    except Exception as e:
        logger.error(f"Error seeding database: {e}")

@app.on_event("startup")
async def startup_event():
    await seed_database()

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
