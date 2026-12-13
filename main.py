
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from models import Product
from database import session, engine
import database_models
from sqlalchemy.orm import Session

app = FastAPI()

# Connect React frontend with FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"]
)

database_models.Base.metadata.create_all(bind=engine)


@app.get("/")
def greet():
    return "Welcome to FastAPI"


products = [
    Product(id=1, name="phone", description="budget phone", price=19999, quantity=50),
    Product(id=2, name="Laptop", description="A powerful gaming laptop", price=96000, quantity=20),
    Product(id=3, name="pen", description="A blue pen", price=10, quantity=1000),
    Product(id=4, name="Table", description="Wooden Table", price=2599, quantity=15),
]


def get_db():
    db = session()
    try:
        yield db
    finally:
        db.close()


def init_db():
    db = session()

    try:
        count = db.query(database_models.Product).count()

        if count == 0:
            for product in products:
                db.add(database_models.Product(**product.model_dump()))

            db.commit()

    finally:
        db.close()


init_db()


# GET all products
@app.get("/products")
def get_all_products(db: Session = Depends(get_db)):
    db_products = db.query(database_models.Product).all()
    return db_products


# GET product by ID
@app.get("/product/{id}")
def get_product_by_id(id: int, db: Session = Depends(get_db)):
    db_product = db.query(database_models.Product).filter(
        database_models.Product.id == id
    ).first()

    if not db_product:
        raise HTTPException(status_code=404, detail="Product not found")

    return db_product


# POST - Add product
@app.post("/products", status_code=201)
def add_product(product: Product, db: Session = Depends(get_db)):

    existing_product = db.query(database_models.Product).filter(
        database_models.Product.id == product.id
    ).first()

    if existing_product:
        raise HTTPException(status_code=409, detail="Product ID already exists")

    new_product = database_models.Product(**product.model_dump())

    db.add(new_product)
    db.commit()
    db.refresh(new_product)

    return new_product


# PUT - Update product
@app.put("/products/{id}")
def update_product(id: int, product: Product, db: Session = Depends(get_db)):

    db_product = db.query(database_models.Product).filter(
        database_models.Product.id == id
    ).first()

    if not db_product:
        raise HTTPException(status_code=404, detail="Product not found")

    db_product.name = product.name
    db_product.description = product.description
    db_product.price = product.price
    db_product.quantity = product.quantity

    db.commit()
    db.refresh(db_product)

    return db_product


# DELETE - Delete product
@app.delete("/products/{id}")
def delete_product(id: int, db: Session = Depends(get_db)):

    db_product = db.query(database_models.Product).filter(
        database_models.Product.id == id
    ).first()

    if not db_product:
        raise HTTPException(status_code=404, detail="Product not found")

    db.delete(db_product)
    db.commit()

    return {"message": "Product deleted successfully"}
