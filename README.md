# NttDataBank

Sistema de gestión de productos bancarios desarrollado con Angular 20, utilizando las últimas características como signals, control de flujo con @if/@for/@defer, y arquitectura modular.

## 🚀 Características

- **Angular 20** con las últimas características
- **Signals** para gestión de estado reactivo
- **Control de flujo moderno** (@if, @for, @defer)
- **Componentes standalone** para mejor modularidad
- **Testing completo** con Jest
- **Arquitectura limpia** con separación de responsabilidades
- **Validaciones personalizadas** para productos bancarios
- **UI moderna** con Lucide Angular icons
- **Dockerizado** para fácil despliegue

## 📋 Requisitos Previos

- **Node.js** >= 22.0.0 (recomendado: 22.15.0)
- **npm** >= 9.0.0 o **bun** >= 1.0.0
- **Angular CLI** >= 20.0.0
- **Docker** (opcional, para contenedorización)

## 🛠️ Instalación y Configuración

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

### 3. Configurar variables de entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
# API Configuration
API_BASE_URL=http://localhost:3000/api
API_TIMEOUT=10000

# Application Configuration
APP_NAME=NttDataBank
APP_VERSION=1.0.0
```

## 🏃‍♂️ Ejecución en Desarrollo

### Servidor de desarrollo

```bash
# Con npm
npm start
# o
ng serve

# Con bun
bun start
```

La aplicación estará disponible en `http://localhost:4200/`

### Con proxy para API

```bash
ng serve --proxy-config proxy.conf.json
```

### Modo watch para desarrollo

```bash
ng serve --watch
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
│   ├── core/                    # Servicios core y configuración
│   │   └── services/
│   │       └── api.service.ts   # Servicio HTTP base
│   ├── features/                # Módulos de funcionalidades
│   │   └── products/            # Módulo de productos
│   │       ├── components/      # Componentes específicos
│   │       ├── pages/           # Páginas/containers
│   │       ├── services/        # Servicios del feature
│   │       └── validators/      # Validadores personalizados
│   ├── shared/                  # Componentes y servicios compartidos
│   │   ├── components/          # Componentes reutilizables
│   │   ├── models/              # Interfaces y tipos
│   │   ├── services/            # Servicios compartidos
│   │   └── validators/          # Validadores comunes
│   ├── app.config.ts            # Configuración de la app
│   ├── app.routes.ts            # Rutas principales
│   └── app.ts                   # Componente raíz
├── assets/                      # Recursos estáticos
└── styles.scss                  # Estilos globales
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
npm start              # Servidor de desarrollo
npm run build          # Build de producción
npm run build:dev      # Build de desarrollo

# Testing
npm test               # Ejecutar tests
npm run test:watch     # Tests en modo watch
npm run test:coverage  # Tests con cobertura
npm run test:ci        # Tests para CI/CD

# Linting y Formateo
npm run lint           # Ejecutar ESLint
npm run lint:fix       # Corregir errores de linting
npm run format         # Formatear código


## 🚀 Despliegue

### Despliegue con Docker

1. **Construir imagen**:
   ```bash
   docker build -t ntt-data-bank:latest .
   ```

2. **Ejecutar contenedor**:
   ```bash
   docker run -d -p 80:80 --name ntt-data-bank ntt-data-bank:latest
   ```

### Despliegue en servidor

1. **Build de producción**:
   ```bash
   ng build --configuration production
   ```

2. **Servir archivos estáticos**:
   ```bash
   # Con nginx
   sudo cp -r dist/ntt-data-bank/* /var/www/html/
   
   # Con Apache
   sudo cp -r dist/ntt-data-bank/* /var/www/html/
   ```

### Variables de entorno para producción

```env
# Producción
API_BASE_URL=https://api.nttdata.com
API_TIMEOUT=15000
ENVIRONMENT=production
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

## 🤝 Contribución

### Flujo de trabajo

1. **Fork** del repositorio
2. **Feature branch**: `git checkout -b feature/nueva-funcionalidad`
3. **Commits**: Mensajes descriptivos
4. **Tests**: Asegurar que pasen todos los tests
5. **Pull Request**: Descripción detallada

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

## 🆘 Soporte

Para soporte técnico o preguntas:

- **Issues**: Crear un issue en GitHub
- **Documentación**: Revisar la documentación del proyecto
- **Comunidad**: Angular Discord/Stack Overflow

---

**Desarrollado con ❤️ usando Angular 20**
