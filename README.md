# NttDataBank

Sistema de gestión de productos bancarios desarrollado con Angular 20, utilizando las últimas características como signals, control de flujo y arquitectura modular.

## 🚀 Características

- **Angular 20** con las últimas características
- **Signals** para gestión de estado reactivo
- **Componentes standalone** para mejor modularidad
- **Testing completo** con Jest
- **Arquitectura limpia** con separación de responsabilidades
- **Validaciones personalizadas** para productos bancarios
- **Proxy configurado** para desarrollo con API local
- **Interceptors** para logging, loading y manejo de errores
- **SSR (Server-Side Rendering)** habilitado

## 📋 Requisitos Previos

- **Node.js** >= 18.0.0 (recomendado: 20.x)
- **npm** >= 9.0.0 o **bun** >= 1.0.0
- **Angular CLI** >= 20.0.0
- **API Backend** (opcional, para desarrollo completo)

## 🚀 Inicio Rápido

### Opción 1: Con Backend API

```bash
# 1. Clonar y configurar
git clone <repository-url>
cd NttDataBank
npm install

# 2. Iniciar backend API en puerto 3002
# (Tu backend debe estar corriendo en http://localhost:3002)

# 3. Iniciar aplicación Angular
npm start
# La app estará en http://localhost:4200
```

### Opción 2: Sin Backend (Modo Standalone)

```bash
# 1. Clonar y configurar
git clone <repository-url>
cd NttDataBank
npm install

# 2. Iniciar sin proxy
ng serve
# La app estará en http://localhost:4200
```

## 🛠️ Instalación y Configuración Detallada

### 1. Clonar el repositorio

```bash
git clone <repository-url>
cd NttDataBank
```

### 2. Instalar dependencias

```bash
# Con npm
npm install

# O con bun (más rápido)
bun install
```

### 3. Verificar instalación

```bash
# Verificar Angular CLI
ng version

# Verificar Node.js
node --version

# Ejecutar tests
npm test
```

## 🏃‍♂️ Ejecución en Desarrollo

### Servidor de desarrollo (con proxy configurado)

```bash
# Con npm (incluye proxy automáticamente)
npm start

# Con Angular CLI directamente
ng serve --proxy-config proxy.conf.json

# Con bun
bun start
```

La aplicación estará disponible en `http://localhost:4200/`

### Configuración del Proxy

El proyecto incluye configuración de proxy para desarrollo con API local:

```json
// proxy.conf.json
{
  "/bp": {
    "target": "http://localhost:3002",
    "secure": false,
    "changeOrigin": true,
    "logLevel": "debug"
  }
}
```

**Configuración de API local:**

- **Endpoint base**: `http://localhost:3002`
- **Prefijo de rutas**: `/bp`
- **Ejemplo de uso**: `http://localhost:4200/bp/products` → `http://localhost:3002/bp/products`

### Desarrollo sin API (modo standalone)

```bash
# Sin proxy
ng serve

# Con modo watch
ng serve --watch
```

## 🛠️ Configuración para Desarrollo Local

### 1. Configuración de API Backend

Para desarrollo completo, necesitarás un backend API. El proyecto está configurado para trabajar con:

**Endpoint base**: `http://localhost:3002`
**Prefijo de rutas**: `/bp`

#### Estructura de API esperada:

```typescript
// Endpoints principales
GET    /bp/products           # Listar productos
POST   /bp/products           # Crear producto
GET    /bp/products/:id       # Obtener producto
PUT    /bp/products/:id       # Actualizar producto
DELETE /bp/products/:id       # Eliminar producto
GET    /bp/products/verification/:id  # Verificar producto
```

#### Ejemplo de respuesta de API:

```json
{
  "data": [
    {
      "id": "string",
      "name": "string",
      "description": "string",
      "logo": "string",
      "date_release": "2024-01-01",
      "date_revision": "2025-01-01"
    }
  ],
  "total": 100,
  "page": 1,
  "per_page": 10
}
```

### 2. Configuración de Proxy Personalizada

Si necesitas cambiar la configuración del proxy, edita `proxy.conf.json`:

```json
{
  "/bp": {
    "target": "http://localhost:3002", // Cambia el puerto aquí
    "secure": false,
    "changeOrigin": true,
    "logLevel": "debug",
    "pathRewrite": {
      "^/bp": "" // Opcional: remover prefijo
    }
  }
}
```

### 4. Configuración de Entornos

#### Desarrollo (`src/environments/environment.ts`):

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3002',
  apiTimeout: 10000,
};
```

#### Producción (`src/environments/environment.prod.ts`):

```typescript
export const environment = {
  production: true,
  apiUrl: 'https://api.nttdata.com',
  apiTimeout: 15000,
};
```

## 🧪 Testing

### Ejecutar todos los tests

```bash
# Con npm
npm test

# Con bun
bun test
```

### Tests con cobertura

```bash
npm run test:coverage
```

### Tests en modo watch

```bash
npm run test:watch
```

### Tests específicos

```bash
# Test de un componente específico
npm test -- --testPathPattern=product-form

# Test con verbose
npm test -- --verbose
```

## 🏗️ Build y Producción

### Build de desarrollo

```bash
ng build
```

### Build de producción

```bash
ng build --configuration production
```

### Build con análisis de bundle

```bash
ng build --stats-json
npx webpack-bundle-analyzer dist/ntt-data-bank/stats.json
```

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── core/                           # Servicios core y configuración
│   │   ├── interceptors/               # Interceptors HTTP
│   │   │   ├── error.interceptor.ts    # Manejo de errores
│   │   │   ├── loading.interceptor.ts  # Indicador de carga
│   │   │   └── logging.interceptor.ts  # Logging de requests
│   │   └── services/
│   │       └── api.service.ts          # Servicio HTTP base
│   ├── features/                       # Módulos de funcionalidades
│   │   └── products/                   # Módulo de productos
│   │       ├── components/             # Componentes específicos
│   │       │   ├── edit-product-modal/ # Modal de edición
│   │       │   ├── product-form/       # Formulario de productos
│   │       │   ├── products-pagination/# Paginación
│   │       │   ├── products-search/    # Búsqueda
│   │       │   └── products-table/     # Tabla de productos
│   │       ├── pages/                  # Páginas/containers
│   │       │   ├── add-product-page/   # Página agregar producto
│   │       │   └── products-page/      # Página listado productos
│   │       ├── services/               # Servicios del feature
│   │       │   ├── product.service.ts  # Servicio de productos
│   │       │   └── products-state.service.ts # Estado de productos
│   │       └── validators/             # Validadores personalizados
│   │           ├── product-revision-date.validator.ts
│   │           └── unique-product-id.validator.ts
│   ├── shared/                         # Componentes y servicios compartidos
│   │   ├── components/                 # Componentes reutilizables
│   │   │   ├── alert/                  # Componente de alertas
│   │   │   ├── button/                 # Botón personalizado
│   │   │   ├── confirmation-modal/     # Modal de confirmación
│   │   │   ├── date-picker/            # Selector de fechas
│   │   │   ├── input/                  # Input personalizado
│   │   │   ├── loading-spinner/        # Spinner de carga
│   │   │   ├── notification/           # Sistema de notificaciones
│   │   │   ├── pagination/             # Componente de paginación
│   │   │   ├── search-input/           # Input de búsqueda
│   │   │   ├── select/                 # Select personalizado
│   │   │   ├── table/                  # Tabla reutilizable
│   │   │   └── textarea/               # Textarea personalizado
│   │   ├── models/                     # Interfaces y tipos
│   │   │   └── product.model.ts        # Modelo de producto
│   │   ├── services/                   # Servicios compartidos
│   │   │   ├── loading.service.ts      # Servicio de loading
│   │   │   └── notification.service.ts # Servicio de notificaciones
│   │   ├── validators/                 # Validadores comunes
│   │   │   └── common/
│   │   │       ├── future-date.validator.ts
│   │   │       └── url.validator.ts
│   │   └── shared.module.ts            # Módulo compartido
│   ├── app.config.ts                   # Configuración de la app
│   ├── app.config.server.ts            # Configuración SSR
│   ├── app.routes.ts                   # Rutas principales
│   ├── app.routes.server.ts            # Rutas SSR
│   ├── app.ts                          # Componente raíz
│   └── app.html                        # Template raíz
├── assets/                             # Recursos estáticos
│   └── styles/                         # Estilos globales
├── environments/                       # Variables de entorno
│   ├── environment.ts                  # Desarrollo
│   └── environment.prod.ts             # Producción
├── main.ts                             # Punto de entrada
├── main.server.ts                      # Punto de entrada SSR
├── server.ts                           # Servidor SSR
├── setup-jest.ts                       # Configuración Jest
└── styles.scss                         # Estilos globales
```

## 🏛️ Arquitectura

### Patrones Utilizados

- **Feature-based architecture**: Organización por funcionalidades
- **Standalone components**: Componentes independientes
- **Signals**: Gestión de estado reactivo
- **Control Value Accessor**: Integración con formularios reactivos
- **Dependency Injection**: Inyección de dependencias
- **Repository Pattern**: Abstracción de acceso a datos

### Principios SOLID

- **Single Responsibility**: Cada clase tiene una responsabilidad
- **Open/Closed**: Extensible sin modificar código existente
- **Liskov Substitution**: Subtipos reemplazables
- **Interface Segregation**: Interfaces específicas
- **Dependency Inversion**: Dependencias de abstracciones

## 🔧 Scripts Disponibles

```bash
# Desarrollo
npm start              # Servidor de desarrollo con proxy
npm run build          # Build de producción
npm run watch          # Build en modo watch

# Testing
npm test               # Ejecutar tests con Jest
npm run test:watch     # Tests en modo watch
npm run test:coverage  # Tests con cobertura

# Linting y Formateo
npm run lint           # Ejecutar ESLint
npm run lint:fix       # Corregir errores de linting
npm run format         # Formatear código con Prettier
npm run format:check   # Verificar formato

# SSR (Server-Side Rendering)
npm run serve:ssr:NttDataTest  # Servir aplicación SSR

# Utilidades
npm run prepare        # Configurar Husky hooks
```

### Comandos Angular CLI

```bash
# Desarrollo
ng serve                    # Servidor de desarrollo
ng serve --proxy-config proxy.conf.json  # Con proxy
ng serve --watch           # Modo watch
ng serve --port 4201       # Puerto personalizado

# Build
ng build                    # Build de desarrollo
ng build --configuration production  # Build de producción
ng build --watch           # Build en modo watch

# Testing
ng test                    # Tests con Karma (alternativo)
ng test --watch            # Tests en modo watch
ng test --code-coverage    # Tests con cobertura

# Linting
ng lint                    # Ejecutar ESLint
ng lint --fix              # Corregir errores automáticamente

# Generación de código
ng generate component      # Generar componente
ng generate service        # Generar servicio
ng generate guard          # Generar guard
ng generate interceptor    # Generar interceptor
```

## 🧪 Testing Strategy

### Tipos de Tests

- **Unit Tests**: Componentes, servicios, validadores
- **Integration Tests**: Flujos completos
- **E2E Tests**: Casos de uso end-to-end

### Cobertura de Tests

- **Objetivo**: > 80% de cobertura
- **Componentes**: 100% de métodos públicos
- **Servicios**: 100% de métodos
- **Validadores**: 100% de casos edge

### Métricas de rendimiento

- **Bundle size**: Monitoreado con webpack-bundle-analyzer
- **Performance**: Lighthouse CI
- **Coverage**: Jest coverage reports

### Estándares de código

- **ESLint**: Configuración estricta
- **Prettier**: Formateo automático
- **Husky**: Pre-commit hooks
- **Conventional Commits**: Estándar de commits

## 📚 Recursos Adicionales

- [Angular Documentation](https://angular.dev/)
- [Angular CLI](https://angular.dev/tools/cli)
- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [Docker Documentation](https://docs.docker.com/)
- [Lucide Angular](https://lucide.dev/guide/packages/lucide-angular)

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 🔧 Troubleshooting

### Problemas Comunes

#### 1. Error de CORS

```bash
# Si tienes problemas de CORS, verifica que el proxy esté configurado
ng serve --proxy-config proxy.conf.json
```

#### 2. Puerto ocupado

```bash
# Cambiar puerto
ng serve --port 4201
```

#### 3. Tests fallan

```bash
# Limpiar cache de Jest
npm test -- --clearCache

# Ejecutar tests específicos
npm test -- --testPathPattern=alert.component
```

#### 4. Problemas de dependencias

```bash
# Limpiar node_modules
rm -rf node_modules package-lock.json
npm install

# O con bun
rm -rf node_modules bun.lockb
bun install
```

#### 5. Error de path mapping

```bash
# Verificar tsconfig.json y tsconfig.spec.json
# Asegúrate de que los paths estén configurados correctamente
```

### Logs de Desarrollo

```bash
# Ver logs del proxy
ng serve --proxy-config proxy.conf.json --verbose

# Ver logs de Jest
npm test -- --verbose

# Ver logs de build
ng build --verbose
```

## 📊 Métricas del Proyecto

- **Cobertura de tests**: > 80%
- **Componentes**: 15+ componentes reutilizables
- **Servicios**: 8+ servicios especializados
- **Validadores**: 5+ validadores personalizados
- **Interceptors**: 3 interceptors HTTP
- **Bundle size**: Optimizado para producción

**Desarrollado con ❤️ usando Angular 20**
