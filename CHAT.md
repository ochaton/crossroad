Зафиксированные договорённости:

### Концепт игры

Делаем свою браузерную игру по мотивам старой flash-демки про управление светофорами.

Основной фокус:

```txt
один перекрёсток
4 стороны въезда
машины подъезжают с поворотниками: left / straight / right
перед перекрёстком есть буферы/очереди
игрок вручную управляет светофорами
```

### Визуальный стиль

Минималистичный, хорошо читаемый, ближе к духу **shapez.io**:

```txt
простая геометрия
чёткие линии
машины как простые формы
минимум декоративности
главное — читаемость потоков
```

### Управление

Отказались от “12 фаз” и от идеи, что игра сама помогает выбирать безопасные комбинации.

Текущая базовая модель:

```txt
4 светофора: N / E / S / W
каждый светофор: red / green
тап по стороне = переключить red/green
если сторона green — с неё могут ехать все машины:
  left / straight / right
```

Игра **намеренно не запрещает опасные комбинации**:

```txt
можно включить хоть все 4 зелёных
игрок сам должен следить за конфликтами
скилл — открыть больше потоков, но вовремя закрыть опасное направление
```

### Отложенная идея управления

Зафиксирована, но отложена:

```txt
long tap по направлению/светофору =
временная разгрузка конкретного направления
```

Не включаем в стартовую модель.

### Симуляция

Нужна не реалистичная транспортная модель, а аркадная, но с ощущением трафика.

Запланированные элементы:

```txt
машины с intent: left / straight / right
очереди и buffer size
headway между машинами
reaction delay после зелёного
траектории через перекрёсток
conflict zones
аварии
```

Правило:

```txt
светофор разрешает въезд в перекрёсток
машина, уже въехавшая внутрь, доезжает
```

### Технический стек

Зафиксированный верхнеуровневый стек из плана:

```txt
Vite
TypeScript
Excalibur.js
GitHub Pages
Canvas/browser/mobile-friendly
```

### Offline / PWA

Offline нужен позже, потому что игра должна быть пригодна для самолёта/телефона.

Разделение:

```txt
localStorage = прогресс, текущий забег, настройки, nickname
Service Worker = чтобы игра открывалась offline
PWA / Add to Home Screen = способ “сохранить игру” на телефоне
```

Пользовательский сценарий:

```txt
открыть игру онлайн
добавить на домашний экран
после кэширования игра сможет запускаться offline
```

### Scoreboard

Публичный scoreboard — **далёкое будущее**, не ранний этап.

Идея принята:

```txt
score не принимается как истина
score пересчитывается из replay
```

Replay:

```txt
seed уровня
tick-based simulation
action log: tick + toggle signal
сервер/валидатор может воспроизвести забег
```

### Главный продуктовый порядок

Сначала не уровни, а **бесконечная песочница**.

Основной принцип:

```txt
сначала сделать endless mode fun
только потом уровни, прогрессия и scoreboard
```

### Зафиксированный milestone-план

```txt
1. Skeleton
   Vite + TS + Excalibur + GitHub Pages
   пустой перекрёсток
   4 tappable зоны

2. Playable intersection demo
   1 перекрёсток
   4 независимых red/green светофора
   машины стоят в очередях и едут на зелёный
   без уровней, очков, аварий

3. Traffic simulation core
   intents: left / straight / right
   buffers
   headway
   reaction delay
   trajectories
   conflict zones
   crashes

4. Endless sandbox
   бесконечный режим
   pause / resume / restart
   basic score
   cars passed
   crashes
   queue pressure
   average wait
   local current-run save

5. Spawn tuning lab
   spawn rates per direction
   turn weights
   bursts
   rush direction
   difficulty ramp
   seed
   debug overlay

6. Offline / persistent game
   PWA
   service worker
   localStorage save
   resume unfinished run
   local best scores
   nickname

7. Replay system
   tick-based deterministic simulation
   RNG seed
   action log
   playback
   client validation

8. Public scoreboard
   Cloudflare Worker + D1/KV
   submit replay
   server validates score
   top scores
   nickname without auth
   rate limits

9. Progression / levels
   fixed seed challenges
   target score
   spawn profiles
   buffer sizes
   later lane layouts / stars / medals
```

---

## Открытые вопросы, которые уже упоминались

### Дороги и полосы

```txt
сколько полос делать
делать ли разные полосы как рост сложности
будут ли разные дороги/разнополосные дороги
когда вводить left-only / straight-right / right-turn lanes
```

### Точная модель конфликтов

```txt
как именно считать конфликт траекторий
насколько строгими будут conflict zones
как визуально показывать опасность
будет ли предупреждение перед аварией
```

### Тюнинг трафика

```txt
как генерировать spawn машин
какие spawn rates использовать
как делать волны/bursts
как ramp-ить сложность в endless
как балансировать left / straight / right
```

### Scoring

```txt
точная формула score
как учитывать ожидание
как штрафовать аварии
как учитывать queue pressure
как считать хороший endless run
```

### Offline UX

```txt
как именно объяснять игроку Add to Home Screen
когда показывать “offline ready”
нужен ли install/onboarding экран
```

### Replay

```txt
точный формат action log
какой tick rate выбрать
что именно сохранять в replay
когда вводить replay: до scoreboard или вместе с ним
```

### Scoreboard

```txt
когда вообще к нему возвращаться
Cloudflare Worker/D1 или что-то другое
какая минимальная античит-модель
как хранить и валидировать replay
```

### Levels

```txt
когда переходить от endless к уровням
какие параметры должны отличать уровни
будут ли уровни fixed seed challenges
как делать progression/stars/medals
```

