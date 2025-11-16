#  Taller: CI/CD – Pruebas Unitarias, Construcción de Package y Artefactos (Node.js)

**Repositorio:** https://github.com/emssilva22/deber_7.git  
**Autor:** Erick Silva  
**Fecha:** 15/11/2025  

Este proyecto demuestra un flujo completo de **CI/CD con GitHub Actions**, incluyendo:

1. Ejecución automática de pruebas unitarias.  
2. Construcción del package con `npm pack`.  
3. Generación y carga de artefactos en GitHub Actions.  
4. Documentación del proceso y evidencia del pipeline.  

Cumple todos los puntos de la rúbrica del taller.

---

##  Estructura del proyecto

```
/
├─ .github/
│  └─ workflows/
│     └─ ci.yml
├─ src/
│  └─ index.js
├─ tests/
│  └─ index.test.js
├─ package.json
├─ .gitignore
└─ README.md
```

---

##  Código principal (`src/index.js`)

```javascript
function isEven(number) {
  return number % 2 === 0;
}

module.exports = { isEven };
```

---

##  Pruebas unitarias (`tests/index.test.js`)

```javascript
const { isEven } = require('../src/index');

test('4 es par', () => {
  expect(isEven(4)).toBe(true);
});

test('5 no es par', () => {
  expect(isEven(5)).toBe(false);
});
```

---

##  Archivo de pipeline CI/CD (`.github/workflows/ci.yml`)

```yaml
name: CI/CD - Tests & Package Build

# Se ejecuta automáticamente cuando hay:
on:
  push:
    branches: [ "main" ]
  pull_request:
    branches: [ "main" ]

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
      # 1. Clonar el repositorio
      - name: Checkout repository
        uses: actions/checkout@v4

      # 2. Configurar Node.js
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18'   # Puedes usar 18 o 20

      # 3. Instalar dependencias
      - name: Install dependencies
        run: npm install

      # 4. Ejecutar pruebas unitarias
      - name: Run tests
        run: npm test

      # 5. Crear el paquete (npm pack)
      - name: Build package
        run: |
          npm pack
          echo "PACKAGE_FILE=$(ls *.tgz)" >> $GITHUB_ENV

      # 6. Subir el artefacto generado
      - name: Upload package artifact
        uses: actions/upload-artifact@v4
        with:
          name: package-artifact
          path: '*.tgz'
```

---

##  package.json utilizado

```json
{
  "name": "deber-7-cicd",
  "version": "1.0.0",
  "description": "Proyecto de ejemplo para demostrar el ciclo completo de CI/CD con pruebas y construcción de package.",
  "main": "src/index.js",
  "scripts": {
    "test": "jest --runInBand",
    "build": "npm pack"
  },
  "keywords": [
    "ci-cd",
    "github-actions",
    "nodejs",
    "pipeline",
    "example"
  ],
  "author": "erick",
  "license": "MIT",
  "devDependencies": {
    "jest": "^29.0.0"
  }
}
```

---

## ▶ Cómo ejecutar este proyecto localmente

### 1️⃣ Clonar el repositorio

```bash
git clone https://github.com/emssilva22/deber_7.git
cd deber_7
```

### 2️⃣ Instalar dependencias

```bash
npm install
```

### 3️⃣ Ejecutar las pruebas unitarias

```bash
npm test
```

### 4️⃣ Construir el package

```bash
npm pack
```

Esto generará un archivo `.tgz`, por ejemplo:

```
deber-7-cicd-1.0.0.tgz
```

---

##  Explicación del flujo CI/CD

Cada vez que haces **push** o **pull request** hacia `main`, GitHub Actions ejecuta:

1. **Checkout del repositorio**  
2. **Instalación de Node.js**  
3. **Instalación de dependencias**  
4. **Ejecución de pruebas unitarias**  
5. **Construcción del package (`npm pack`)**  
6. **Subida del artefacto generado (`.tgz`)**  

Si las pruebas fallan → ❌ el pipeline se detiene.  
Si todo pasa → ✔ se genera el package y se guarda como artefacto.

---



##  Conclusión

Este proyecto cumple el ciclo completo de CI/CD solicitado, integra pruebas unitarias, genera un paquete funcional y hace uso de GitHub Actions para automatizar todo el proceso. Es una base sólida para entender flujos de automatización en Node.js.

