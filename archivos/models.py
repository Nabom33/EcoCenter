from sqlalchemy import Column, Integer, String, ForeignKey, DECIMAL
from sqlalchemy.orm import relationship
from database import Base

class Usuario(Base):
    __tablename__= "Usuario"
    id_usuario = Column(Integer, primary_key=True, index=True)
    nombre = Column(String(150))
    correo = Column(String(100))
    telefono = Column(Integer)
    tipo_usuario = Column(String(45))
    contrasena = Column(String(60))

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
