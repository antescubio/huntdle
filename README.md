# 🏹 Huntdle - Monster Hunter Daily Game

¡Adivina el monstruo de Monster Hunter cada día! Un juego inspirado en Wordle para la comunidad de cazadores.

![Huntdle Banner](https://img.shields.io/badge/Monster%20Hunter-Huntdle-e94560?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

## 🎮 Descripción

Huntdle es un juego de adivinanza diario donde debes identificar un monstruo de Monster Hunter en 6 intentos. Cada intento te proporciona pistas visuales sobre qué tan cerca estás de la respuesta correcta.

### Características

- ✅ **190+ Monstruos** de todas las generaciones (MH1 hasta MH Rise/Sunbreak)
- 🎯 **Nuevo desafío diario** (reset a medianoche UTC)
- 📊 **Estadísticas personales** con seguimiento de rachas
- 📱 **Diseño responsive** para móvil y desktop
- 💾 **Progreso guardado** automáticamente en localStorage
- 🎨 **Tema Monster Hunter** oscuro con animaciones
- 🔄 **Sistema de pistas** con código de colores
- 📋 **Compartir resultados** sin spoilers

## 🚀 Cómo Jugar

1. Escribe el nombre de un monstruo de Monster Hunter
2. Observa las pistas con código de colores:
   - 🟩 **Verde**: Atributo correcto
   - 🟨 **Amarillo**: Estás cerca (tipo similar o generación ±1)
   - ⬜ **Gris**: Atributo incorrecto
   - ⬆️⬇️ **Flechas**: Indica si la generación es mayor o menor
3. Tienes 6 intentos para adivinar el monstruo correcto
4. ¡Un nuevo monstruo cada día!

### Atributos a Comparar

- **Nombre**: El nombre del monstruo
- **Tipo**: Flying Wyvern, Elder Dragon, Brute Wyvern, etc.
- **Variante**: Normal, Subespecie, Rare Species, Variant, Deviant
- **Elemento**: Fuego, Agua, Rayo, Hielo, Dragón, Ninguno
- **Alter**: Risen/Afflicted/Apex/Tempered (Sí/No)
- **Color**: Color predominante del monstruo
- **Generación**: Juego donde apareció por primera vez (1-6)

## 📦 Instalación Local

### Opción 1: Abrir directamente

1. Descarga o clona este repositorio:
```bash
git clone https://github.com/tu-usuario/huntdle.git
cd huntdle
```

2. Abre `index.html` en tu navegador favorito

¡Eso es todo! No requiere instalación ni servidor.

### Opción 2: Servidor local (opcional)

Si prefieres usar un servidor local:

**Con Python:**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**Con Node.js:**
```bash
npx http-server
```

Luego visita `http://localhost:8000`

## 🌐 Deployment

### GitHub Pages

1. **Crea un repositorio** en GitHub

2. **Sube los archivos**:
```bash
git init
git add .
git commit -m "Initial commit - Huntdle"
git branch -M main
git remote add origin https://github.com/tu-usuario/huntdle.git
git push -u origin main
```

3. **Activa GitHub Pages**:
   - Ve a Settings → Pages
   - Source: Deploy from branch `main`
   - Folder: `/` (root)
   - Guarda los cambios

4. Tu juego estará disponible en: `https://tu-usuario.github.io/huntdle/`

### Netlify

1. **Drag & Drop**:
   - Ve a [Netlify Drop](https://app.netlify.com/drop)
   - Arrastra la carpeta `huntdle`
   - ¡Listo!

2. **Desde GitHub** (recomendado):
   - Conecta tu repositorio de GitHub
   - Build settings: Ninguno necesario (es HTML estático)
   - Deploy

### Vercel

```bash
npm i -g vercel
cd huntdle
vercel
```

## 📁 Estructura del Proyecto

```
huntdle/
├── index.html              # Página principal
├── css/
│   └── styles.css         # Estilos y animaciones
├── js/
│   ├── monsters.js        # Base de datos de monstruos (190+)
│   ├── game.js           # Lógica del juego
│   ├── storage.js        # Gestión de localStorage
│   └── ui.js             # Interfaz y animaciones
├── assets/                # Recursos (iconos, imágenes)
└── README.md             # Este archivo
```

## 🛠️ Tecnologías

- **HTML5** - Estructura semántica
- **CSS3** - Diseño, animaciones y responsive
- **JavaScript ES6+** - Lógica del juego (Vanilla, sin frameworks)
- **LocalStorage API** - Persistencia de datos
- **Clipboard API** - Compartir resultados

## 🎯 Características Técnicas

### Sistema de Selección Diaria
```javascript
const daysSinceStart = Math.floor((today - startDate) / (1000 * 60 * 60 * 24));
const monsterIndex = daysSinceStart % MONSTERS.length;
```

### Comparación Inteligente
- Tipos relacionados detectados automáticamente (Wyverns, Beasts, etc.)
- Generaciones cercanas marcadas como parciales (±1)
- Elementos y atributos booleanos con match exacto

### Persistencia
- Estado del juego guardado automáticamente
- Estadísticas acumulativas (victorias, rachas, distribución)
- Detección de nuevo día para reset automático

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! Formas de ayudar:

1. **Agregar más monstruos** a la base de datos
2. **Reportar bugs** en Issues
3. **Sugerir mejoras** de UI/UX
4. **Traducir** a otros idiomas
5. **Mejorar la documentación**

### Cómo contribuir:

1. Fork este repositorio
2. Crea una rama: `git checkout -b feature/nueva-caracteristica`
3. Haz commit de tus cambios: `git commit -m 'Agrega nueva característica'`
4. Push a la rama: `git push origin feature/nueva-caracteristica`
5. Abre un Pull Request

## 📝 Agregar Monstruos

Para agregar nuevos monstruos, edita `js/monsters.js`:

```javascript
{
  id: 191,
  nombre: "Nombre del Monstruo",
  tipo: "Flying Wyvern", // Ver lista de tipos en el código
  variante: "Normal", // Normal, Subespecie, Rare Species, Variant, Deviant
  elemento: "Fuego", // Fuego, Agua, Rayo, Hielo, Dragón, Ninguno
  elementoSecundario: null, // Opcional
  esAlter: false, // true para Risen/Afflicted/Apex
  colorPrincipal: "Rojo",
  generacion: 6 // 1-6
}
```

## 📱 PWA (Opcional)

Para convertir Huntdle en una PWA instalable, agrega:

1. **manifest.json**:
```json
{
  "name": "Huntdle",
  "short_name": "Huntdle",
  "description": "Monster Hunter Daily Game",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#0f1419",
  "theme_color": "#e94560",
  "icons": [
    {
      "src": "icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    }
  ]
}
```

2. **Service Worker** para caché offline

## 🐛 Solución de Problemas

### El juego no carga
- Verifica que todos los archivos estén en las carpetas correctas
- Abre la consola del navegador (F12) para ver errores
- Asegúrate de que JavaScript esté habilitado

### Las estadísticas no se guardan
- Verifica que localStorage esté habilitado en tu navegador
- No uses modo incógnito/privado
- Limpia la caché si es necesario

### El autocompletado no funciona
- Asegúrate de que `monsters.js` se cargue correctamente
- Revisa errores en la consola

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 🎮 Disclaimer

Este es un proyecto de fans no oficial. Monster Hunter y todos los monstruos asociados son propiedad de **CAPCOM Co., Ltd.** Este proyecto no está afiliado, asociado, autorizado, respaldado por, o de ninguna manera oficialmente conectado con CAPCOM.

## 🌟 Créditos

- Inspirado en [Wordle](https://www.nytimes.com/games/wordle/index.html)
- Datos de monstruos de la [Monster Hunter Wiki](https://monsterhunter.fandom.com)
- Comunidad de Monster Hunter por su apoyo

## 📞 Contacto

¿Preguntas o sugerencias? Abre un [Issue](https://github.com/tu-usuario/huntdle/issues) en GitHub.

---

**¡Feliz caza, hunters!** 🏹

[Jugar Ahora](https://tu-usuario.github.io/huntdle/) | [Reportar Bug](https://github.com/tu-usuario/huntdle/issues) | [Contribuir](https://github.com/tu-usuario/huntdle/pulls)
