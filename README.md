# wishlists frontend


## run

With docker
```bash
# из корня проекта
docker compose -f docker-compose.frontend.yml up --build
```

Without Docker
```bash
cd frontend
npm install
npm run dev
```


## file structure

project/
│
├── backend/
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── client.ts
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.tsx
│   │   └── main.tsx
│   │
│   ├── Dockerfile
│   ├── package.json
│   ├── vite.config.ts
│   └── .env
│
├── docker-compose.yml