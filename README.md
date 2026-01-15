# Proyecto Crypto

Este proyecto es un ejemplo de integración de billetera virtual y operaciones de compra de criptomonedas mediante Transak y Reown en Next.js.

![imagen](/public/main.png)

## Tecnologías

- [Reown](https://cloud.walletconnect.com)
- [Transak](https://transak.com)
- [Next.js](https://cloud.walletconnect.com)
- [wagmi](https://wagmi.sh/)
- [TanStack Query](https://tanstack.com/query)

## Funcionalidades

- Conectar una wallet compatible con WalletConnect.
- Abrir un widget de Transak para comprar USDC.
- Mostrar información de la wallet y el estado de conexión usando useAppKit.
- Cambiar de red, desconectar la wallet y abrir la modal de AppKit.
- Ejemplo de Server Action para crear sesiones de Transak de forma segura sin exponer tus API keys.

## Configuración

Configurar variables de entorno (.env):

```.env
NEXT_PUBLIC_PROJECT_ID=<tu_project_id_reown>
NEXT_PUBLIC_APP_URL=http://localhost:3000
TRANSAK_API_KEY=<tu_api_key_transak>
TRANSAK_API_SECRET=<tu_api_secret_transak>
TRANSAK_ENV=https://api-stg.transak.com
```

Levantar el proyecto:

```bash
npm run dev
```

## Uso

- Abre la página principal y conecta tu wallet usando el modal de Reown.
- Haz click en “Comprar USDC” para abrir el widget de Transak.
- Consulta información de la wallet y del estado del AppKit en el componente InfoList.
- Cambia de red o desconecta la wallet usando los botones de ActionButtonList.
