# 👋 Saludador Expo (HelloFormExpo)

Mini aplicación en **Expo + React Native con TypeScript** que permite al usuario introducir su nombre y recibir un saludo personalizado.  
Incluye validaciones básicas, estilos con `StyleSheet.create()`, y componentes funcionales con hooks (`useState`).

---

## 🚀 Objetivo
Practicar el desarrollo de una pantalla básica en Expo/React Native usando:
- **UI Components**: `View`, `Text`, `TextInput`, `Pressable`
- **Estado**: `useState` para controlar la UI
- **Estilos**: `StyleSheet.create()` (NativeWind opcional)
- **SafeAreaView** y `StatusBar` para experiencia móvil real

---

## 📦 Instalación y ejecución

```bash
# 1. Clonar el repositorio:
git clone https://github.com/Juniuun/HelloFormExpo_SaraAlonso.git
cd HelloFormExpo_Sara Alonso

# 2. Entrar en la carpeta del proyecto
cd HelloFormExpo

# 3. Instalar dependencias
npm install

# 4. Ejecutar la app en modo desarrollo
npm start
```

## 🖼️ Funcionalidad principal
- Pantalla con título: **“Saludador Expo”**
- Campo de texto (TextInput) para escribir el nombre
- Botón (Pressable) para ejecutar la acción de saludar
- Mensaje dinámico:
  - Si el campo está vacío → "Introduzca su nombre"
  - Si tiene texto → "👋 Hola, (nombre)"


## ⭐ Retos opcionales implementados
- Botón deshabilitado cuando no hay texto.
- Estilos condicionales para errores.
- Contador de caracteres debajo del TextInput.
- Uso de LinearGradient o iconos con @expo/vector-icons.
- Vibración ligera con expo-haptics.


## 🧩 Comparación breve: Android clásico / Jetpack Compose vs Expo
### ✔️ Lo más sencillo en Expo/React Native
- Hot Reload ultra rápido.
- Un solo código para Android e iOS.
- Estilos similares a CSS (más familiar).
- Ambiente de setup muy sencillo ("expo start y listo").

### ✔️ Lo más sencillo en Android nativo / Jetpack Compose
- Acceso directo a APIs del sistema sin puentes.
- UI declarativa muy potente y optimizada.
- Tipado y entorno más robustos para apps complejas.
- Mejor rendimiento en escenarios pesados.

### 🔎 En resumen
- Expo es ideal para prototipos y apps rápidas, muy buena DX.
- Compose es ideal para proyectos grandes o muy integrados en el ecosistema Android.
