
# Supernova Store

Aplicación web de comercio electrónico desarrollada con **Angular**, utilizando una arquitectura basada en componentes Standalone y una estructura modular por funcionalidades.

## 🚀 Características

- **Autenticación:** inicio de sesión y registro de usuarios.
- **Productos:** visualización y gestión del catálogo de productos.
- **Carrito de compras:** administración de productos y cantidades.
- **Dashboard:** panel de administración para gestionar la información de la tienda.
- **Pagos:** integración con Mercado Pago para procesar pagos en línea.

## 🛠️ Tecnologías utilizadas

- Angular
- TypeScript
- HTML5
- CSS3
- Angular Router
- Angular Signals
- Mercado Pago

## 📁 Estructura del proyecto

```text
src/
└── app/
    ├── core/
    ├── shared/
    └── features/
        ├── auth/
        ├── products/
        ├── cart/
        └── dashboard/
```

- `core/`: servicios y funcionalidades principales de la aplicación.
- `shared/`: componentes y recursos reutilizables.
- `features/`: funcionalidades organizadas mediante componentes Standalone.

## ⚙️ Requisitos

- Node.js
- npm
- Angular CLI

## 📦 Instalación

Clonar el repositorio:

```bash
git clone https://github.com/TU-USUARIO/supernova-store.git
```

Ingresar al proyecto:

```bash
cd supernova-store
```

Instalar dependencias:

```bash
npm install
```

Ejecutar en desarrollo:

```bash
ng serve
```

La aplicación estará disponible en:

```text
http://localhost:4200
