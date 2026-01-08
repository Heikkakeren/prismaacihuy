@echo off
echo 🚀 Fixing Tailwind CSS v4 Issues...

echo 📦 Uninstalling Tailwind v4...
npm uninstall tailwindcss @tailwindcss/postcss

echo 📦 Installing Tailwind v3...
npm install -D tailwindcss@^3.4.0 postcss autoprefixer

echo 📝 Creating postcss.config.js...
echo module.exports = { > postcss.config.js
echo   plugins: { >> postcss.config.js
echo     tailwindcss: {}, >> postcss.config.js
echo     autoprefixer: {}, >> postcss.config.js
echo   }, >> postcss.config.js
echo } >> postcss.config.js

echo 📝 Creating tailwind.config.js...
echo /** @type {import('tailwindcss').Config} */ > tailwind.config.js
echo module.exports = { >> tailwind.config.js
echo   content: [ >> tailwind.config.js
echo     './src/pages/**/*.{js,ts,jsx,tsx,mdx}', >> tailwind.config.js
echo     './src/components/**/*.{js,ts,jsx,tsx,mdx}', >> tailwind.config.js
echo     './src/app/**/*.{js,ts,jsx,tsx,mdx}', >> tailwind.config.js
echo   ], >> tailwind.config.js
echo   theme: { >> tailwind.config.js
echo     extend: { >> tailwind.config.js
echo       colors: { >> tailwind.config.js
echo         space: { >> tailwind.config.js
echo           50: '#f8fafc', >> tailwind.config.js
echo           100: '#f1f5f9', >> tailwind.config.js
echo           200: '#e2e8f0', >> tailwind.config.js
echo           300: '#cbd5e1', >> tailwind.config.js
echo           400: '#94a3b8', >> tailwind.config.js
echo           500: '#64748b', >> tailwind.config.js
echo           600: '#475569', >> tailwind.config.js
echo           700: '#334155', >> tailwind.config.js
echo           800: '#1e293b', >> tailwind.config.js
echo           900: '#0f172a', >> tailwind.config.js
echo           950: '#020617', >> tailwind.config.js
echo         }, >> tailwind.config.js
echo         cosmic: { >> tailwind.config.js
echo           50: '#f0f9ff', >> tailwind.config.js
echo           100: '#e0f2fe', >> tailwind.config.js
echo           200: '#bae6fd', >> tailwind.config.js
echo           300: '#7dd3fc', >> tailwind.config.js
echo           400: '#38bdf8', >> tailwind.config.js
echo           500: '#0ea5e9', >> tailwind.config.js
echo           600: '#0284c7', >> tailwind.config.js
echo           700: '#0369a1', >> tailwind.config.js
echo           800: '#075985', >> tailwind.config.js
echo           900: '#0c4a6e', >> tailwind.config.js
echo         }, >> tailwind.config.js
echo         nebula: { >> tailwind.config.js
echo           50: '#fdf4ff', >> tailwind.config.js
echo           100: '#fae8ff', >> tailwind.config.js
echo           200: '#f5d0fe', >> tailwind.config.js
echo           300: '#f0abfc', >> tailwind.config.js
echo           400: '#e879f9', >> tailwind.config.js
echo           500: '#d946ef', >> tailwind.config.js
echo           600: '#c026d3', >> tailwind.config.js
echo           700: '#a21caf', >> tailwind.config.js
echo           800: '#86198f', >> tailwind.config.js
echo           900: '#701a75', >> tailwind.config.js
echo         } >> tailwind.config.js
echo       }, >> tailwind.config.js
echo       animation: { >> tailwind.config.js
echo         'float': 'float 6s ease-in-out infinite', >> tailwind.config.js
echo       }, >> tailwind.config.js
echo       keyframes: { >> tailwind.config.js
echo         float: { >> tailwind.config.js
echo           '0%, 100%': { transform: 'translateY(0)' }, >> tailwind.config.js
echo           '50%': { transform: 'translateY(-10px)' }, >> tailwind.config.js
echo         } >> tailwind.config.js
echo       } >> tailwind.config.js
echo     }, >> tailwind.config.js
echo   }, >> tailwind.config.js
echo   plugins: [], >> tailwind.config.js
echo } >> tailwind.config.js

echo 📝 Updating globals.css...
echo @tailwind base; > src\app\globals.css
echo @tailwind components; >> src\app\globals.css
echo @tailwind utilities; >> src\app\globals.css
echo. >> src\app\globals.css
echo :root { >> src\app\globals.css
echo   --foreground-rgb: 255, 255, 255; >> src\app\globals.css
echo   --background-start-rgb: 15, 23, 42; >> src\app\globals.css
echo   --background-end-rgb: 2, 6, 23; >> src\app\globals.css
echo } >> src\app\globals.css
echo. >> src\app\globals.css
echo body { >> src\app\globals.css
echo   color: rgb(var(--foreground-rgb)); >> src\app\globals.css
echo   background: linear-gradient( >> src\app\globals.css
echo       to bottom, >> src\app\globals.css
echo       transparent, >> src\app\globals.css
echo       rgb(var(--background-end-rgb)) >> src\app\globals.css
echo     ) >> src\app\globals.css
echo     rgb(var(--background-start-rgb)); >> src\app\globals.css
echo   min-height: 100vh; >> src\app\globals.css
echo } >> src\app\globals.css
echo. >> src\app\globals.css
echo @layer utilities { >> src\app\globals.css
echo   .backdrop-blur-lg { >> src\app\globals.css
echo     backdrop-filter: blur(16px); >> src\app\globals.css
echo     -webkit-backdrop-filter: blur(16px); >> src\app\globals.css
echo   } >> src\app\globals.css
echo } >> src\app\globals.css

echo.
echo 🎉 Tailwind CSS fixed!
echo 🚀 Starting development server...
echo.
npm run dev