# カタカナ — Sakura Mastery

Una app web para aprender el alfabeto katakana japonés, con IA integrada (Claude de Anthropic).

## 🌸 Modos de juego

| Modo | Descripción |
|------|-------------|
| **Librería Sakura** | Diccionario completo con mnemotecnias generadas por IA |
| **Aprender** | Repasa cada carácter paso a paso |
| **Modo Selección** | Elige la respuesta correcta contra el reloj |
| **Modo Romaji** | Escribe el sonido del carácter mostrado |
| **Modo Caligrafía AI** | Dibuja el carácter con tu dedo o mouse |

## 🚀 Cómo usar en GitHub Pages

1. Haz **fork** de este repositorio
2. Ve a **Settings → Pages**
3. En "Source" selecciona `main` y carpeta `/` (root)
4. Espera unos segundos y tu app estará en:
   ```
   https://TU_USUARIO.github.io/TU_REPO/
   ```

## 🤖 Configurar IA (opcional)

La app funciona sin IA, pero para activar a **Sakura Sensei**:

1. Obtén tu API Key en [console.anthropic.com](https://console.anthropic.com/settings/keys)
2. Al abrir la app, ingresa tu key en el modal de configuración
3. O ve a **⚙ Configurar API Key** en el menú

> **Nota de seguridad**: La API Key se guarda en `localStorage` de tu navegador. No la compartas. Esta configuración es solo para uso personal.

## 📁 Estructura

```
katakana-app/
├── index.html   — Estructura HTML
├── style.css    — Estilos y diseño
├── app.js       — Lógica de la app
└── README.md    — Este archivo
```

## 🛠 Tecnologías

- HTML + CSS + JavaScript puro (sin frameworks, sin build step)
- [Claude API](https://anthropic.com) (Anthropic) para IA
- [Noto Sans JP](https://fonts.google.com/noto/specimen/Noto+Sans+JP) para caracteres japoneses
- Compatible con GitHub Pages directamente

## ✨ Características

- ✅ Sin dependencias ni build tools
- ✅ Funciona offline (sin IA)
- ✅ Responsive — funciona en móvil y desktop
- ✅ Modo caligrafía con validación por píxeles
- ✅ Mnemotecnias y vocabulario generado por IA
- ✅ API Key guardada localmente (no se envía a ningún servidor)
