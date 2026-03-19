## Uvicorn
Tool to run project

## SqlAlchemy
Tool to manage database conection

## Alembic
Tool to migrations

### Important Commands
migrate changes
```
> alembic revision --autogenerate -m "change description"
> alembic upgrade head
```

other commands 

```
> alembic current        # ver en qué migración estás
> alembic history        # ver historial de migraciones
> alembic downgrade -1   # revertir la última migración
```
## Pydantic
Tool to define and validate data

## Pyjwt - Passlib[bcrypt]
Tools to hash password and generate token
