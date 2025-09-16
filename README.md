# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

# 🛒 Tienda NTT

Proyecto web desarrollado con **React, Vite y TypeScript**, que incluye un flujo completo de:

- Login con validación contra API (`https://dummyjson.com/auth/login`).
- Página de Inicio con productos y categorías filtrables.
- Carrito de compras con contexto global.
- Resumen de compra con formulario de datos y validaciones.

## 🚀 Tecnologías usadas
- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [CSS Modules](https://github.com/css-modules/css-modules)
- Context API (para manejar el carrito)

## 📂 Estructura del proyecto
```
src/
 ├── assets/           # Imágenes y logos
 ├── components/       # Componentes reutilizables (Header, Modal, etc.)
 ├── contexts/         # Contexto global (CartContext)
 ├── pages/            # Vistas principales (Login, Home, Resumen)
 ├── App.tsx           # Definición de rutas
 ├── main.tsx          # Punto de entrada
 └── styles/           # Archivos CSS modules
```

## ⚙️ Instalación y ejecución
1. Clonar el repositorio:
   ```bash
   git clone https://github.com/usuario/ProyectoNTTData.git
   ```
2. Entrar al directorio:
   ```bash
   cd ProyectoNTTData
   ```
3. Instalar dependencias:
   ```bash
   npm install
   ```
4. Levantar el servidor de desarrollo:
   ```bash
   npm run dev
   ```
5. Abrir en el navegador:
   ```
   http://localhost:5173
   ```

## 🔑 Funcionalidades principales
- **Login**:
  - Valida usuario y contraseña.
  - Muestra errores si las credenciales son incorrectas o si la API falla.
  - Incluye opción de “Olvidé contraseña”.

- **Home**:
  - Lista productos desde la API de DummyJSON.
  - Barra de búsqueda y filtro de categorías.
  - Botón para agregar productos al carrito.

- **Carrito / Resumen**:
  - Listado de productos seleccionados.
  - Formulario de envío con validaciones en tiempo real.
  - Confirmación de compra en modal con resumen.

## 👩‍💻 Autora
Proyecto desarrollado por **Yanela** como parte de práctica de desarrollo con **React y Vite**.
