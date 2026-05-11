from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
import models
from database import engine, get_db

models.Base.metadata.create_all(bind=engine)

app = FastAPI()

app.middleware("http")
async def add_custom_header(request, call_next):
    response = await call_next(request)
    response.headers["X-Custom-Header"] = "CustomValue"
    return response

@app.on_event("startup")
async def startup_event():
    print("Aplication is starting up...")

@app.on_event("shutdown")
async def shutdown_event():
    print("Aplication is shutting down...")
@app.get("/")
async def inicio():
    return {"mensaje": "Bienvenida a la API de EcoCenter"}