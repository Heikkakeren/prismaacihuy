@echo off
echo 🚀 Setting up PrismaCihuy with Prisma 6...

echo 📦 Installing dependencies...
call npm install

echo 🔧 Generating Prisma client...
call npx prisma generate

echo 📊 Running migrations...
call npx prisma migrate dev --name init

echo 🌱 Seeding database...
call npx tsx prisma/seed.ts

echo.
echo ✅ Setup complete!
echo 🌟 Starting the app...
echo.
call npm run dev