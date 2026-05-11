from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Optional
from pydantic import BaseModel
from datetime import datetime

from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, relationship
from sqlalchemy import Column, Integer, String,ForeignKey, DECIMAL
from .database import Base

SQLALCHEMY_DATABASE_URL = (
    "myssql+pyodbc://@localhost/ecocenterdb?"
    "driver=ODBC+Driver+17+for+SQL+Server&trusted_cennection=yes"
)

engine = create_engine(SQLALCHEMY_DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Usuario(Base):
    __tablename= "Usuario"
    id_usuario = Column(Integer, primary_key=True, index=True)
    nombre = Column(String(150))
    correo = Column(String(100))
    telefono = Column(Integer)
    tipo_usuario = Column(String(45))
    contrasena = Column(String(60))

    Usuario_id_usuario = Column(Integer, ForeignKey("Usuario.id_usuario"))

    vendedor = relationship("Usuario", back_populates = "productos")
    compras_asociadas = relationship("Compra", back_populates = "productos")


class Producto(Base):
    __tablename__ = "Producto"

    id_producto = Column(Integer, primary_key=True, index=True)
    nombre_product = Column(String(100))
    descripcion = Column(String(150))
    precio = Column(DECIMAL(15, 2))
    unidad_medida = Column(String(50))
    categoria = Column(String(50))
    imagen = Column(String(45))

    Usuario_id_usuario = Column(Integer, ForeignKey("Usuario.id_usuario"))

    vendedor = relationship("Usuario", back_populates="productos")
    compras_asociadas = relationship("Compra", back_populates="producto")


class Compra(Base):
    __tablename__ = "Compra"

    id_Compra = Column(Integer, primary_key=True, index=True)
    cantidad = Column(DECIMAL(10, 3))
    cantidad_total = Column(Integer)

    Usuario_id_usuario = Column(Integer, ForeignKey("Usuario.id_usuario"))
    Producto_id_producto = Column(Integer, ForeignKey("Producto.id_producto"))
    Metodo_Pago_idMetodo_Pago = Column(Integer, ForeignKey("Metodo_Pago.idMetodo_Pago"))

    cliente = relationship("Usuario", back_populates="compras")
    producto = relationship("Producto", back_populates="compras_asociadas")
    metodo_pago = relationship("Metodo_Pago", back_populates="compras")

class Metodo_Pago(Base):
    __tablename__ = "Metodo_Pago"
    idMetodo_Pago = Column(Integer, primary_key=True, index=True)
    descripcion = Column(String(150))

    compras = relationship("Compra", back_populates="metodo_pago")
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

@app.post("/usuario")
async def create_user(user: List[Usuario]):
    return {'user': user, 'nombre': user.nombre, 'correo': user.correo, 'telefono': user.telefono, 'tipo_usuario': user.tipo_usuario, 'contrasena': user.contrasena}

@app.post("/producto")
async def create_product(product: List[Producto]):
    return {'producto': product, 'nombre_producto': product.nombre_product,'descripcion': product.descripcion, 'precio': product.precio,
            'unidad': product.unidad_medida, 'categoria': product.categoria, 'img': product.categoria, 'imagen': product.img}

@app.post("/metodo_pago")
async def create_payment(payment: List[Metodo_Pago]):
    return {'metodo de pago': payment,'tipo de pago':payment.tipo_pago}


@app.post("/compra")
async def create_buy(buy: List[Compra]):
    return {'compra': buy, 'cantidad': buy.cantidad, 'cantidad_total': buy.cantidad_total, 'fecha': buy.fecha}

@app.post("/payment")
async def create_payment(payment: Payment):
    return {'metodo de pago': payment,'tipo de pago':payment.tipo_pago}

@app.get("/users")
async def create_user(user: User):
    return {'user': user, 'nombre': user.nombre, 'correo': user.correo,
            'telefono': user.telefono, 'tipo_usuario': user.tipo_usuario, 'contrasena': user.contrasena}

@app.get("/prod")
async def create_product(product: Product):
    return {'producto': product, 'nombre_producto': product.nombre_product,'descripcion': product.descripcion, 'precio': product.precio,
            'unidad': product.unidad_medida, 'categoria': product.categoria, 'img': product.categoria, 'imagen': product.img}

@app.get("/buys")
async def create_buy(buys: Buy):
    return {'compra': buys, 'cantidad': buys.cantidad, 'cantidad_total': buys.cantidad_total, 'fecha': buys.fecha}

@app.get("/payment")
async def create_payment(payment: Payment):
    return {'metodo de pago': payment,'tipo de pago':payment.tipo_pago}

'''PRODUCTS = [
    {
        "id": 1,
        "nombre": "Botella PET 1L",
        "tipo": "residuo",
        "precio": 12.0,
        "unidad": "kg",
        "desc": "PET lavado y sin etiquetas.",
        "img": "https://images.unsplash.com/photo-1533234458044-95c0d50da12e?auto=format&fit=crop&q=80&w=200",
    },
    {
        "id": 3,
        "nombre": "Bolsas Biodegradables",
        "tipo": "producto",
        "precio": 180.0,
        "unidad": "pack",
        "desc": "Bolsas compostables 25u.",
        "img": "https://images.unsplash.com/photo-1591193113735-52607567159c?auto=format&fit=crop&q=80&w=200",
    }
]

@app.get("/api/products")
def get_products():
    """Devuelve la lista de productos"""
    return PRODUCTS

@app.post("/api/register")
def register_user(user_data: dict):
    """Recibe los datos del formulario de registro"""
    print(f"Registrando usuario: {user_data['nombre']}")
    return {"status": "success", "message": f"Usuario {user_data['nombre']} creado"}'''
@app.get("/")
async def  read_root():
    return {"message": "World"}