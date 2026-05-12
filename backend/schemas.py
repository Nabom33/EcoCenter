from datetime import datetime

from pydantic import BaseModel
from typing import Optional
from decimal import Decimal

class UsuarioBase(BaseModel):
    nombre_usuario: str
    correo: str
    telefono: int
    tipo_usuario: str
    contrasena: str

class ProductoBase(BaseModel):
    nombre_product: str
    descripcion: str
    precio: Decimal
    unidad_medida: str
    categoria: str
    imagen: str
    Usuario_id_usuario: int

class CompraBase(BaseModel):
    cantidad: int
    cantidad_total: int
    fecha: datetime

class MetodoPagoBase(BaseModel):
    descripcion: str

class Usuario(BaseModel):
    id_usuario: int
    class Config:
        from_attributes = True

class ProductoResponse(ProductoBase):
    id_producto: int
    class Config:
        from_attributes = True

class CompraResponse(CompraBase):
    id_compra: int
    id_producto: int
    id_usuario: int
    class Config:
        from_attributes = True

class MetodoPagoResponse(MetodoPagoBase):
    id_metodo_pago: int
    class Config:
        from_attributes = True 