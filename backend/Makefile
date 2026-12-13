.PHONY: up down stop restart logs migrate upgrade downgrade run

# --- Docker ---
# Запустить все контейнеры в фоне
up:
	docker compose up -d

# Запустить только БД и RabbitMQ (без Nginx, удобно при разработке бэкенда)
up-db:
	docker compose up -d postgres rabbitmq

# Приостановить контейнеры (без удаления)
stop:
	docker compose stop

# Остановить и удалить контейнеры и сети (данные в volumes сохранятся)
down:
	docker compose down

# Перезапустить контейнеры
restart:
	docker compose restart

# Посмотреть логи контейнеров
logs:
	docker compose logs -f

# --- Alembic (Миграции) ---
# Создать новую миграцию: make migrate m="описание миграции"
migrate:
	alembic revision --autogenerate -m "$(m)"

# Применить все миграции до последней версии
upgrade:
	alembic upgrade head

# Откатить последнюю миграцию на 1 шаг назад
downgrade:
	alembic downgrade -1

# --- FastAPI ---
# Запустить локальный сервер разработки
run:
	uvicorn main:app --host 0.0.0.0 --port 8000 --reload
