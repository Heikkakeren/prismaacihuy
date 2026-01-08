@echo off
echo 🔧 Fixing Tailwind CSS Error...

echo 📝 Updating tailwind.config.ts...
echo import type { Config } from 'tailwindcss' > tailwind.config.ts
echo. >> tailwind.config.ts
echo const config: Config = { >> tailwind.config.ts
echo   content: [ >> tailwind.config.ts
echo     './src/pages/**/*.{js,ts,jsx,tsx,mdx}', >> tailwind.config.ts
echo     './src/components/**/*.{js,ts,jsx,tsx,mdx}', >> tailwind.config.ts
echo     './src/app/**/*.{js,ts,jsx,tsx,mdx}', >> tailwind.config.ts
echo   ], >> tailwind.config.ts
echo   theme: { >> tailwind.config.ts
echo     extend: { >> tailwind.config.ts
echo       colors: { >> tailwind.config.ts
echo         space: { >> tailwind.config.ts
echo           50: '#f8fafc', >> tailwind.config.ts
echo           100: '#f1f5f9', >> tailwind.config.ts
echo           200: '#e2e8f0', >> tailwind.config.ts
echo           300: '#cbd5e1', >> tailwind.config.ts
echo           400: '#94a3b8', >> tailwind.config.ts
echo           500: '#64748b', >> tailwind.config.ts
echo           600: '#475569', >> tailwind.config.ts
echo           700: '#334155', >> tailwind.config.ts
echo           800: '#1e293b', >> tailwind.config.ts
echo           900: '#0f172a', >> tailwind.config.ts
echo           950: '#020617', >> tailwind.config.ts
echo         }, >> tailwind.config.ts
echo         cosmic: { >> tailwind.config.ts
echo           50: '#f0f9ff', >> tailwind.config.ts
echo           100: '#e0f2fe', >> tailwind.config.ts
echo           200: '#bae6fd', >> tailwind.config.ts
echo           300: '#7dd3fc', >> tailwind.config.ts
echo           400: '#38bdf8', >> tailwind.config.ts
echo           500: '#0ea5e9', >> tailwind.config.ts
echo           600: '#0284c7', >> tailwind.config.ts
echo           700: '#0369a1', >> tailwind.config.ts
echo           800: '#075985', >> tailwind.config.ts
echo           900: '#0c4a6e', >> tailwind.config.ts
echo         }, >> tailwind.config.ts
echo         nebula: { >> tailwind.config.ts
echo           50: '#fdf4ff', >> tailwind.config.ts
echo           100: '#fae8ff', >> tailwind.config.ts
echo           200: '#f5d0fe', >> tailwind.config.ts
echo           300: '#f0abfc', >> tailwind.config.ts
echo           400: '#e879f9', >> tailwind.config.ts
echo           500: '#d946ef', >> tailwind.config.ts
echo           600: '#c026d3', >> tailwind.config.ts
echo           700: '#a21caf', >> tailwind.config.ts
echo           800: '#86198f', >> tailwind.config.ts
echo           900: '#701a75', >> tailwind.config.ts
echo         } >> tailwind.config.ts
echo       }, >> tailwind.config.ts
echo       animation: { >> tailwind.config.ts
echo         'float': 'float 6s ease-in-out infinite', >> tailwind.config.ts
echo       }, >> tailwind.config.ts
echo       keyframes: { >> tailwind.config.ts
echo         float: { >> tailwind.config.ts
echo           '0%, 100%': { transform: 'translateY(0)' }, >> tailwind.config.ts
echo           '50%': { transform: 'translateY(-10px)' }, >> tailwind.config.ts
echo         } >> tailwind.config.ts
echo       } >> tailwind.config.ts
echo     }, >> tailwind.config.ts
echo   }, >> tailwind.config.ts
echo   plugins: [], >> tailwind.config.ts
echo } >> tailwind.config.ts
echo export default config >> tailwind.config.ts

echo ✅ Updated tailwind.config.ts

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

echo ✅ Updated globals.css

echo.
echo 🚀 Restarting development server...
echo 💡 If still error, press Ctrl+C and run: npm run dev
pause