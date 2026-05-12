from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import models
from database import engine, get_db

models.Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5500", "http://localhost:5500"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup_event():
    print("Aplication is starting up...")

@app.on_event("shutdown")
async def shutdown_event():
    print("Aplication is shutting down...")
@app.get("/")
def inicio():
    return {"mensaje": "Bienvenida a la API de EcoCenter"}


PRODUCTOS_INICIALES = [
    {
        "nombre_product": "Botella PET 1L",
        "categoria": "residuo",
        "precio": 12,
        "unidad_medida": "kg",
        "descripcion": "PET lavado y sin etiquetas.",
        "imagen": "https://images.unsplash.com/photo-1533234458044-95c0d50da12e?auto=format&fit=crop&q=80&w=200",
    },
    {
        "nombre_product": "Cartón Corrugado",
        "categoria": "residuo",
        "precio": 3,
        "unidad_medida": "kg",
        "descripcion": "Cartón seco y doblado.",
        "imagen": "https://images.unsplash.com/photo-1603530811773-455b72186846?auto=format&fit=crop&q=80&w=200",
    },
    {
        "nombre_product": "Bolsas Biodegradables",
        "categoria": "producto",
        "precio": 180,
        "unidad_medida": "pack",
        "descripcion": "Bolsas compostables 25u.",
        "imagen": "https://images.unsplash.com/photo-1591193113735-52607567159c?auto=format&fit=crop&q=80&w=200",
    },
]


@app.get("/api/products")
def productos(db: Session = Depends(get_db)):
    if db.query(models.Producto).count() == 0:
        db.add_all(models.Producto(**producto) for producto in PRODUCTOS_INICIALES)
        db.commit()

    return [
        {
            "id": producto.id_producto,
            "nombre": producto.nombre_product,
            "tipo": producto.categoria,
            "precio": float(producto.precio),
            "unidad": producto.unidad_medida,
            "desc": producto.descripcion,
            "img": producto.imagen,
        }
        for producto in db.query(models.Producto).all()
    ]
