from fastapi import FastAPI

app = FastAPI()


@app.get("/ping")
def ping():
    return {"status": "ok", "message": "Работает через Nginx!"}


@app.post("/items")
def create_item(name: str, price: float):
    return {"name": name, "price": price}
