# Trading Bot

Node.js / CommonJS бот для long-only торговли акциями через T-Bank Invest API.

## Что делает бот

Бот:

* получает 2h свечи и weekly свечи из T-Bank
* считает long-only сигнал на основе логики breakout -> retest -> confirmation
* ведет состояние стратегии по каждому тикеру
* фильтрует бумаги по бюджету
* логирует решения в Postgres
* поддерживает paper mode и live mode
* умеет отправлять уведомления в Telegram
* умеет запускаться по расписанию

## Торговая логика

Бот работает только:

* на spot
* на long
* без пирамидинга
* по акциям
* по фиксированному universe тикеров

### Таймфрейм

* рабочий таймфрейм: `2h`
* weekly данные используются для расчета weekly high

### Universe

Используются тикеры:

* GAZP
* VTBR
* LKOH
* ROSN
* NVTK
* YDEX
* GMKN
* RUAL
* T
* OZON
* NLMK
* MOEX
* PHOR
* TATN
* SVCB
* SBER

### Условия входа

Вход разрешен только если:

* стратегия выдала `BUY`
* по тикеру нет уже открытой позиции
* цена бумаги не превышает бюджет
* хватает денег

### Бюджет

* бюджет на сделку: `5000 ₽`
* если цена бумаги выше бюджета, вход запрещается

### Условия выхода

Позиция закрывается, если:

* чистая доходность `>= 1.5%`

Формула:

* `netReturnPct = (currentValue - entryValue - buyCommission - sellCommission) / entryValue * 100`

## Режимы исполнения

### Paper mode

В режиме `paper`:

* реальные заявки в брокер не отправляются
* позиции и сделки пишутся только в Postgres
* Telegram уведомления отправляются

### Live mode

В режиме `live`:

* бот отправляет реальные market orders через T-Bank
* сделки и позиции сохраняются в БД
* Telegram уведомления отправляются

Переключение через `.env`:

```env
EXECUTION_MODE=paper
```

или

```env
EXECUTION_MODE=live
```

## Архитектура проекта

Проект разделен по слоям.

### `src/app.js`

Точка сборки Express приложения.

### `src/routes`

Маршруты API.

Структура:

* `routes/index.js` — общий router
* `routes/public` — публичные маршруты
* `routes/admin` — административные маршруты

### `src/controllers`

Только HTTP слой.

Контроллеры:

* принимают запрос
* вызывают use-case
* возвращают JSON

### `src/use-cases`

Основная бизнес-логика.

Примеры:

* `runMarketCycleNow.usecase.js`
* `processTicker.usecase.js`
* `processEntryCandidates.usecase.js`
* `applyPaperEntries.usecase.js`
* `applyPaperExits.usecase.js`

### `src/services`

Интеграции с внешними системами.

Подпапки:

* `services/tbank` — работа с T-Bank API
* `services/db` — Sequelize / Postgres
* `services/telegram` — Telegram Bot API
* `services/logger` — логирование

### `src/repositories`

Доступ к данным через Sequelize модели.

Примеры:

* `positions.repository.js`
* `trades.repository.js`
* `strategyStates.repository.js`
* `signalEvents.repository.js`
* `decisionLogs.repository.js`

### `src/strategies`

Изолированная логика стратегии.

Пример:

* `weeklyBreakoutLong.strategy.js`

### `src/models`

Sequelize модели таблиц.

Примеры:

* `Position`
* `Trade`
* `StrategyState`
* `SignalEvent`
* `DecisionLog`
* `ErrorLog`

### `src/schedulers`

Автоматический запуск рыночного цикла по расписанию.

## Структура БД

Используется PostgreSQL.

Основные таблицы:

* `positions` — текущие и закрытые позиции
* `trades` — покупки и продажи
* `strategy_states` — состояние стратегии по тикеру
* `signal_events` — события стратегии
* `decision_logs` — решения по входу
* `error_logs` — ошибки

## Основные API endpoints

### Public

* `GET /api/health`
* `GET /api/positions`
* `GET /api/trades`
* `GET /api/signals`
* `GET /api/decisions`

### Admin

* `GET /api/admin/system/ping`
* `POST /api/admin/market/process-ticker/:ticker`
* `POST /api/admin/market/run-cycle`

## Переменные окружения

Пример `.env`:

```env
NODE_ENV=development
PORT=3000
APP_NAME=trading-bot

TBANK_TOKEN=YOUR_TBANK_TOKEN
TBANK_ACCOUNT_ID=12345678910
TBANK_BASE_URL=https://invest-public-api.tinkoff.ru/rest

TELEGRAM_BOT_TOKEN=YOUR_TELEGRAM_BOT_TOKEN
TELEGRAM_CHAT_ID=12345678910

DB_HOST=localhost
DB_PORT=5432
DB_NAME=trading_bot
DB_USER=postgres
DB_PASSWORD=postgres

EXECUTION_MODE=paper
BUY_LOTS=1
SELL_LOTS=1
```

## Локальный запуск

### 1. Установка зависимостей

```bash
npm install
```

### 2. Подготовка `.env`

Создать `.env` по примеру и заполнить реальные значения.

### 3. Создать базу Postgres

Нужна база `trading_bot`.

### 4. Запуск

```bash
npm run dev
```

### 5. Проверка health

```bash
curl http://localhost:3000/api/health
```

## Проверка системы

### Проверка Telegram

```bash
node scripts/testTelegram.js
```

Если все хорошо, бот отправит тестовое сообщение.

### Ручной запуск цикла

```bash
curl -X POST http://localhost:3000/api/admin/market/run-cycle
```

### Проверка decisions

```bash
curl http://localhost:3000/api/decisions
```

### Проверка positions

```bash
curl http://localhost:3000/api/positions
```

### Проверка trades

```bash
curl http://localhost:3000/api/trades
```

## Scheduler

Планировщик запускает рыночный цикл по cron.

Текущая настройка:

* запуск каждые 2 часа на 5-й минуте

Пример:

* 00:05
* 02:05
* 04:05
* ...

## Как работает цикл

`run-cycle` делает следующее:

1. очищает decision logs
2. пытается закрыть существующие позиции по правилу доходности
3. обрабатывает все тикеры universe
4. сохраняет signal events
5. оценивает решения по входу
6. в paper/live режиме выполняет вход
7. возвращает summary

## Что означает ответ run-cycle

Пример полей:

* `processed` — сколько тикеров обработано
* `failed` — сколько тикеров упало с ошибкой
* `buySignals` — сколько BUY-сигналов дала стратегия
* `decisionCount` — сколько decision logs создано
* `paperEntriesCount` — сколько входов выполнено
* `paperExitsCount` — сколько выходов выполнено

## Текущее поведение системы

Если `buySignals = 0`, это не ошибка.
Это значит, что рынок сейчас не дал условия breakout -> retest -> confirmation.

Если `positions` и `trades` пустые, это тоже нормально, если не было сигнала.

## На что обратить внимание перед live

Перед включением `EXECUTION_MODE=live` обязательно проверить:

* совпадает ли сигнал backend с TradingView
* корректно ли приходят Telegram уведомления
* нет ли ложных BUY / SELL
* правильно ли считаются weekly уровни
* корректно ли сохраняется состояние стратегии

## Как переводить в live

1. Убедиться, что paper mode работает стабильно
2. Проверить сигналы на истории вручную
3. Переключить:

```env
EXECUTION_MODE=live
```

4. Перезапустить приложение

## Ограничения текущей версии

Сейчас реализация специально упрощена:

* размер позиции фиксированный
* нет сложного risk management
* нет поддержки short
* нет поддержки нескольких рынков
* нет сложной аналитики результатов

Это осознанное упрощение, чтобы сначала довести базовый рабочий контур до стабильного состояния.

## Что можно улучшать дальше

После стабилизации можно добавить:

* расчет размера позиции по лотности и бюджету
* реальные комиссии брокера
* более точную синхронизацию по закрытию 2h свечи
* защиту от повторного выполнения одного и того же бара
* расширенную аналитику сделок
* dashboard / monitoring

## Итог

На текущем этапе проект уже является рабочим trading backend:

* данные рынка читаются
* стратегия считается
* решения логируются
* Telegram работает
* Postgres работает
* scheduler работает
* есть paper и live execution modes

Главная задача перед полноценным live запуском — подтвердить совпадение сигналов с TradingView на истории и в реальном времени.
