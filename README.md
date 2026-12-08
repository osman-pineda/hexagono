# Hexágono — API con Arquitectura Hexagonal

Proyecto base clonado de [ing-reyes/hexagono](https://github.com/ing-reyes/hexagono) y extendido con los módulos
**Customer**, **Supplier** y **Employee**, y con **RBAC** (Control de Acceso Basado en Roles) para la entidad User.

## 👥 Integrantes del equipo

| # | Nombre | Módulo |
|---|-----------------|--------|
| 1 | Osman Pineda | Customer |
| 2 | Luis Bracho  | Supplier |
| 3 | José Salcedo | Employee |

---

---

## 🧱 Arquitectura Hexagonal

Cada módulo dentro de `src/core/<modulo>` respeta las 3 capas:

```
src/core/<modulo>/
├── domain/                      # Núcleo: no depende de Express ni de Mongo
│   ├── entities/                # Entidad (Customer, Supplier, Employee, ...)
│   ├── value-objects/           # Validaciones de cada campo (CustomerEmail, SupplierRif, ...)
│   ├── commands/                # Datos de entrada del dominio (Create/Update...Command)
│   └── ports/output/            # Puerto (contrato) del repositorio: abstract class
├── application/                 # Casos de uso: orquestan el dominio a través de los puertos
│   ├── dtos/requests|responses
│   └── use-cases/               # create, update, delete, find-one-by-id, find-all
└── infrastructure/              # Adaptadores
    ├── adapters/input/          # Controller + Route (Express)
    └── adapters/output/persistence/
        ├── mongo/               # Adaptador MongoDB (model, mapper, repository)
        └── in-memory/           # Adaptador en memoria (intercambiable en container.ts)
```