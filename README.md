# wishlists frontend

## gpt rules

* Используется node v24.14.1 и актуальные версии модулей, учитывай это для различных функции и модулей
* Все магические числа записываем в константы, некоторые особые константы должны быть в файле constants
* Комментарии на английском
* Всегда указывай расположение файлов в структуре проекта
* Будь краток в отношении обычного текста, пока не попросят обратного
* Не пиши очевидные вещи в комментариях в коде (например, не пиши "# method for flying" над методом с названием "fly")
* Если добавляется использование новой библиотеки, то пиши команду её добавления с помощью npm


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