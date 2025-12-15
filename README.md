# BookCart Automation Project

Proyecto de automatización con Playwright y TypeScript configurado para múltiples ambientes.

## Requisitos Previos

- Node.js (versión 16 o superior)
- npm o yarn

## Instalación

1. Instalar las dependencias:
```bash
npm install
```

2. Instalar los navegadores de Playwright:
```bash
npx playwright install
```

3. Configurar variables de entorno:
```bash
# Copiar el archivo de ejemplo
copy .env.example .env

# Editar .env con tus valores específicos
```

## Configuración de Ambientes

El proyecto soporta múltiples ambientes con configuración independiente:

### Ambientes Disponibles

- **qa** - Quality Assurance
- **production** - Producción

### Archivos de Configuración

Cada ambiente tiene su propio archivo `.env`:
- `.env.qa` - Variables de QA
- `.env.production` - Variables de producción
- `.env.example` - Plantilla con todas las variables disponibles

### Variables de Entorno

```bash
# Ambiente a ejecutar
TEST_ENV=qa

# URLs por ambiente
QA_BASE_URL=https://qa.example.com
PROD_BASE_URL=https://www.example.com

# Configuración de tests
HEADLESS=false
BROWSER=chromium
WORKERS=4
RETRIES=2

# Credenciales de prueba
TEST_USER_EMAIL=test@example.com
TEST_USER_PASSWORD=TestPassword123
```

## Ejecutar Tests

### Por Ambiente

```bash
# QA
npm run test:qa

# Producción
npm run test:prod
```

### Otros Comandos

```bash
# Ejecutar todos los tests (usa ambiente por defecto: qa)
npm test

# Tests en modo headed (navegador visible)
npm run test:headed

# Tests en modo UI interactivo
npm run test:ui

# Tests en modo debug
npm run test:debug

# Ver el reporte HTML
npm run report
```

### Ejecutar con Variables de Entorno Específicas

```bash
# Windows (PowerShell)
$env:TEST_ENV="qa"; npm test

# Windows (CMD)
set TEST_ENV=qa && npm test

# Linux/Mac
TEST_ENV=qa npm test
```

## Estructura del Proyecto

```
BookCartAutomationProject/
├── config/
│   └── environments.ts        # Configuración de ambientes
├── tests/
│   ├── example.spec.ts        # Test de ejemplo básico
│   └── example-with-env.spec.ts # Test usando configuración de ambiente
├── utils/
│   ├── env.helper.ts          # Helper para variables de entorno
│   └── test.config.ts         # Configuración centralizada de tests
├── .env.example               # Plantilla de variables de entorno
├── .env.qa                    # Variables de QA
├── .env.production            # Variables de producción
├── playwright.config.ts       # Configuración de Playwright
├── tsconfig.json             # Configuración de TypeScript
├── package.json              # Dependencias del proyecto
└── README.md                 # Este archivo
```

## Uso en Tests

### Acceder a Configuración de Ambiente

```typescript
import { test, expect } from '@playwright/test';
import { TestConfig } from '../utils/test.config';

test('ejemplo con configuración', async ({ page }) => {
  // Acceder a la URL base del ambiente actual
  await page.goto('/');
  
  // Usar credenciales del ambiente
  const email = TestConfig.testUserEmail;
  const password = TestConfig.testUserPassword;
  
  // Verificar ambiente actual
  console.log(`Ambiente: ${TestConfig.environment}`);
  console.log(`Base URL: ${TestConfig.baseUrl}`);
});
```

### Configuración Disponible

```typescript
TestConfig.environment        // Ambiente actual (qa, production)
TestConfig.baseUrl           // URL base del ambiente
TestConfig.apiUrl            // URL de la API
TestConfig.headless          // Modo headless
TestConfig.browser           // Navegador a usar
TestConfig.workers           // Número de workers
TestConfig.retries           // Número de reintentos
TestConfig.timeout           // Timeout por defecto
TestConfig.navigationTimeout // Timeout de navegación
TestConfig.testUserEmail     // Email de usuario de prueba
TestConfig.testUserPassword  // Password de usuario de prueba
TestConfig.isCI              // Si está corriendo en CI
```

## Configuración para CI/CD

### GitHub Actions

```yaml
name: Playwright Tests

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        environment: [qa, production]
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      
      - name: Install dependencies
        run: npm ci
      
      - name: Install Playwright Browsers
        run: npx playwright install --with-deps
      
      - name: Run Playwright tests
        env:
          TEST_ENV: ${{ matrix.environment }}
          CI: true
        run: npm test
      
      - name: Upload test results
        if: always()
        uses: actions/upload-artifact@v3
        with:
          name: playwright-report-${{ matrix.environment }}
          path: playwright-report/
```

### Azure DevOps

```yaml
trigger:
  - main
  - develop

pool:
  vmImage: 'ubuntu-latest'

variables:
  - name: TEST_ENV
    value: 'qa'

steps:
  - task: NodeTool@0
    inputs:
      versionSpec: '18.x'
    displayName: 'Install Node.js'

  - script: npm ci
    displayName: 'Install dependencies'

  - script: npx playwright install --with-deps
    displayName: 'Install Playwright browsers'

  - script: npm test
    env:
      TEST_ENV: $(TEST_ENV)
      CI: true
    displayName: 'Run tests'

  - task: PublishTestResults@2
    inputs:
      testResultsFormat: 'JUnit'
      testResultsFiles: 'test-results/junit.xml'
    condition: always()
```

### Jenkins

```groovy
pipeline {
    agent any
    
    parameters {
        choice(name: 'ENVIRONMENT', choices: ['qa', 'production'], description: 'Test environment')
    }
    
    stages {
        stage('Install') {
            steps {
                sh 'npm ci'
                sh 'npx playwright install --with-deps'
            }
        }
        
        stage('Test') {
            environment {
                TEST_ENV = "${params.ENVIRONMENT}"
                CI = 'true'
            }
            steps {
                sh 'npm test'
            }
        }
        
        stage('Report') {
            steps {
                publishHTML([
                    reportDir: 'playwright-report',
                    reportFiles: 'index.html',
                    reportName: 'Playwright Report'
                ])
            }
        }
    }
}
```

## Mejores Prácticas

1. **Nunca commitear archivos .env** - Solo `.env.example` debe estar en el repositorio
2. **Usar variables de entorno en CI/CD** - Configurar secrets en el pipeline
3. **Mantener credenciales seguras** - Usar servicios de secrets management
4. **Validar ambientes** - Verificar que las URLs y credenciales sean correctas
5. **Documentar cambios** - Actualizar `.env.example` cuando agregues nuevas variables

## Troubleshooting

### Error: Environment variable not defined

Asegúrate de que el archivo `.env` o `.env.{ambiente}` existe y contiene todas las variables necesarias.

### Tests fallan en CI

Verifica que:
- La variable `CI=true` esté configurada
- Las variables de entorno estén configuradas en el pipeline
- Los navegadores estén instalados con `--with-deps`

### Ambiente incorrecto

Verifica la variable `TEST_ENV` o usa los scripts específicos:
```bash
npm run test:qa  # En lugar de npm test
```
