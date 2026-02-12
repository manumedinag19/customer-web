# front-customer

Pequeña aplicación frontend en React para gestionar Clientes y Cuentas.

Requisitos: Node.js >= 18 recomendado.

Instalación y ejecución (Windows PowerShell):

```powershell
# instalar dependencias
npm install

# arrancar en modo desarrollo
npm run dev

# construir
npm run build

# vista previa de build
npm run preview
```

Variables de entorno:
- VITE_API_BASE: URL base para las APIs (por defecto http://localhost:8080)

Nota: en desarrollo Vite está configurado para proxyar `/api` a `http://localhost:8080` (evita problemas de CORS). Si tu backend corre en otro puerto, crea un archivo `.env` con `VITE_API_BASE=http://localhost:<PUERTO>` y reinicia el servidor dev.

Endpoints usados:
- POST /api/customers
- GET /api/customers
- POST /api/accounts
- GET /api/accounts?customerId=
