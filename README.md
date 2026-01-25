# 🍺 GarezaApp

GarezaApp es una aplicación mobile desarrollada en **React Native con Expo** que funciona como un **ecommerce de insumos para la elaboración de cerveza artesanal**.  
Permite a los usuarios registrarse, navegar productos por categorías, agregar productos al carrito, confirmar compras y consultar el historial de órdenes.

El proyecto fue desarrollado como trabajo práctico cumpliendo todos los requisitos técnicos solicitados en la consigna.

---

## 🚀 Funcionalidades principales

### 🔐 Autenticación
- Registro e inicio de sesión de usuarios
- Autenticación con **Firebase Authentication**
- Persistencia de sesión con **SQLite**
- Auto-login al reiniciar la app
- Logout con limpieza de sesión local

### 🛒 Ecommerce
- Catálogo de productos por categorías
- Detalle de producto
- Carrito de compras con manejo de cantidades
- Confirmación de compra
- Historial de órdenes por usuario

### 📦 Órdenes
- Guardado de órdenes en **Firebase Realtime Database**
- Visualización de órdenes anteriores
- Cada orden incluye productos, cantidades, total y fecha

### 📱 Interfaz de dispositivo
- Uso de la **API nativa de Location**
- Solicitud de permisos de ubicación
- Obtención de coordenadas del dispositivo
- Asociación opcional de ubicación a la orden (demostrativa)

---

## 🧰 Tecnologías utilizadas

- React Native
- Expo
- Redux Toolkit
- RTK Query
- Firebase Authentication
- Firebase Realtime Database
- SQLite (expo-sqlite)
- React Navigation (Tabs + Stack)
- Expo Location

---

## 🗂️ Estructura del proyecto

src/
  components/
  screens/
  navigation/
  services/
  store/
    slices/
  db/
assets/

---

## ⚙️ Instalación y ejecución

### 1️⃣ Clonar el repositorio
```bash
git clone <URL_DEL_REPOSITORIO>
cd GarezaApp
```

### 2️⃣ Instalar dependencias
```bash
npm install
```

### 3️⃣ Ejecutar la aplicación
```bash
npm start
```

> ⚠️ Para probar funcionalidades nativas como **SQLite** y **Location**, se recomienda ejecutar la app en un emulador Android o en un dispositivo físico con Expo Go.

---

## 🔑 Configuración de Firebase

El proyecto utiliza Firebase para autenticación y base de datos.

Es necesario:
- Crear un proyecto en Firebase
- Habilitar Authentication (Email/Password)
- Habilitar Realtime Database
- Configurar las URLs y API Keys correspondientes

⚠️ Las claves de Firebase no se incluyen en el repositorio por seguridad.

---

## 🗺️ Google Maps (opcional)

Para mostrar el mapa estático en la funcionalidad de ubicación:
- Generar una Google Maps Static API Key
- Agregar la key en el componente MapPreview

Si no se configura la API Key, la app continúa funcionando mostrando coordenadas.

---

## 📌 Notas sobre la consigna

- La app implementa una interfaz de dispositivo (Location) según lo solicitado.
- La funcionalidad de ubicación es demostrativa.
- Se priorizó el cumplimiento técnico por sobre el diseño visual.

---

## ✅ Estado del proyecto

✔ Funcional  
✔ Cumple la consigna  
✔ Listo para evaluación  

---

## 👨‍💻 Autor

Trabajo práctico desarrollado para el curso Desarrollo de Aplicaciones.
