# 🏎️ Drive Store Backend API (Clone Project)

![NestJS](https://img.shields.io/badge/nestjs-%23E0234E.svg?style=for-the-badge&logo=nestjs&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Redis](https://img.shields.io/badge/redis-%23DD0031.svg?style=for-the-badge&logo=redis&logoColor=white)

Серверная часть Fullstack-платформы **Drive Store**. Современное веб-приложение для покупки и продажи автомобилей, построенное с акцентом на производительность, строгую типизацию и масштабируемость.

---

## 🎓 Технологический стек

| Категория | Технологии |
| :--- | :--- |
| **Framework** | NestJS 11 (Node.js) |
| **Database** | PostgreSQL + Prisma ORM |
| **Real-time** | Socket.io (WebSockets) |
| **Auth** | Passport.js (Local), Session-based auth, Redis |
| **Security** | Bcrypt (Hashing), Class-validator |
| **Mailing** | Nodemailer (@nestjs-modules/mailer) |
| **Infrastructure** | Docker, Docker Compose |

---

## 🏗 Архитектура

Проект реализует **Layered Architecture** с четким разделением ответственности и следует методологии REST:

* **RESTFull API Interface:** Проектирование выполнено по стандартам REST.
* **Modular System:** Каждая фича (users, listings, chat) изолирована в своем модуле.
* **Repository Layer:** Бизнес логика работы вынесена в `src/modules/repositories`.
* **Validation:** Строгая типизация входящих данных через DTO и глобальные пайпы.
* **Sessions:** Использование Redis для хранения сессий.


## 🖧 ER-диаграмма
- Подробную схему базы данных можно посмотреть здесь: [Схема БД (SVG)](./docs/db_schema.svg)
---

## 🛠 Основной функционал

### 👤 Пользователи и Доступ
- **Auth:** Полноценная сессионная авторизация через Redis и Passport.js.
- **Roles:** Разграничение прав доступа (`User` / `Admin`) через Guards.
- **Profile:** Личный кабинет, управление настройками (`settings`) и создание личного контента.

### 🚗 Объявления и Контент
- **Listings:** Система публикации объявлений о продаже авто.
- **Properties:** Гибкая система характеристик автомобилей.
- **Brands/Categories:** Справочники марок, моделей и типов.
- **Files:** Модуль для работы с файлами.

### 💬 Социальный функционал
- **Chat:** Real-time чаты между покупателем и продавцом (WebSockets).
- **Rooms:** Организация комнат для диалогов.
- **Feedback:** Лайки и комментарии к объявлениям и статьям.
- **Surveys:** Система опросов внутри платформы.

### 📧 Уведомления
- Автоматическая рассылка Email при регистрации.

---

# Запуск приложения Docker 🐳
Для сборки и запуска всех сервисов одной командой выполните:
````bash
npm run docker-build
````
Приложение будет доступно по адресу http://localhost:5000.
# Локальная разработка (без Docker)
Если вы хотите запустить приложение локально, выполните следующие шаги:

#### Настройка окружения:
Отредактируйте файл .production.env в корне проекта.

#### Конфигурация:
Измените параметры подключения к БД и другие переменные под вашу локальную среду:

#### Запуск:
````bash
npm run start
````
Эта команда запустит приложение локально используя переменные окружения .production.env
