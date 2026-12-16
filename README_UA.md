# Convert an Xbox One Controller 1708 to a 1914

[🇬🇧 English](README.md) | 🇺🇦 Українська


## Файли та посилання

- [zadig-2.9.exe](files/zadig-2.9.exe) — [офіційний сайт Zadig](https://zadig.akeo.ie/)
- [xbox-accessories_2411-2411.14001.0.appxbundle](files/xbox-accessories_2411-2411.14001.0.appxbundle)
- [DriftGuard](https://driftguard.app/)

## 1. Відкат прошивки

- Під'єднуємо контролер до ПК через USB.
- Вставляємо наступну команду в адресний рядок Провідника Windows і натискаємо Enter. Або натискаємо `Win + R`, вставляємо команду та натискаємо Enter.

```text
xboxaccessories://firmwareupdate?legacyDowngrade=true
```

- Відкриється застосунок Xbox Accessories. Натискаємо **Revert firmware**.

![Revert firmware](screenshots/1.jpg)

- Натискаємо **Yes, revert firmware**.

![Yes, revert firmware](screenshots/1%2B.jpg)

- Чекаємо завершення процесу.

![Завершення відкату](screenshots/1%2B%2B.jpg)

- [ ] Етап виконано

## 2. Встановлення драйвера WinUSB

- Завантажуємо та запускаємо `zadig-2.9.exe`.
- Вибираємо **Options → List All Devices**.

![List All Devices](screenshots/2-.jpg)

- Якщо контролер під'єднаний через USB, вибираємо у списку **Controller**.
- Праворуч від стрілки вибираємо драйвер **WinUSB (v6.1.7600.16385)** і натискаємо **Replace Driver**.

![Replace Driver](screenshots/2.jpg)

- Чекаємо завершення процесу. Якщо Windows запропонує перезавантаження, відкладаємо його.
- Фізично від'єднуємо кабель від контролера і знову під'єднуємо до ПК, щоб новий драйвер почав діяти.

> [!NOTE]
> Кнопка Xbox на контролері може блимати. Головне, щоб Bluetooth був вимкнений і контролер не під'єднався до ПК через нього.

- [ ] Етап виконано

## 3. Конвертація прошивки

- Заходимо на [DriftGuard](https://driftguard.app/) та вибираємо вкладку **XBOX**.
- Натискаємо **Click here to connect**, вибираємо **Controller → Під'єднатися**.
- Щоб на сайті відобразилися приховані опції, одночасно натискаємо на контролері:

`LB` + `LT` + `RB` + `RT` + `START` (права центральна кнопка Menu ☰) + `Y`

![Приховані опції](screenshots/4.jpg)

- Переходимо до **Tuning → Firmware → Firmware Conversion** і натискаємо червону кнопку **Convert**.
- Натискаємо **Next**, а потім знову **Convert**.
- Чекаємо завершення процесу (1/2).
- Натискаємо **Reconnect** і в браузері вибираємо **Controller → Під'єднатися**.
- Чекаємо завершення процесу (2/2).

- [ ] Етап виконано

## 4. Встановлення старої версії Xbox Accessories

- Завантажуємо [xbox-accessories_2411-2411.14001.0.appxbundle](files/xbox-accessories_2411-2411.14001.0.appxbundle).
- У налаштуваннях Windows переходимо до **Програми → Інстальовані програми → Xbox Accessories**.
- Натискаємо **… → Додаткові параметри**.
- У розділі «Скинути» натискаємо **Скинути** і ще раз **Скинути**.
- Потім натискаємо **Видалити** і ще раз **Видалити**.

> [!IMPORTANT]
> Відключаємо інтернет на ПК (кабель або Wi-Fi).

- Встановлюємо `xbox-accessories_2411-2411.14001.0.appxbundle`.
- Відкриваємо Xbox Accessories. Єдина опція — **Update required → Continue**.

![Update required](screenshots/9.jpg)

![Xbox Accessories](screenshots/9-.jpg)

- Чекаємо завершення процесу оновлення.
- Після завершення можна знову ввімкнути інтернет на ПК.

![Xbox Accessories](screenshots/Screenshot_3.jpg)

- [ ] Етап виконано

## 5. Тестування стіків (опційно)

Я б рекомендував зайти на [ControllerTest — Stick Drift Test](https://controllertest.io/stick-drift-test/) і перевірити, як поводяться стіки до калібрування на іншому сайті.

- Тестуємо стіки.
- Робимо скріншот результатів для подальшого порівняння.

- [ ] Етап виконано

## 6. Калібрування стіків

Якщо калібрування знадобиться знову або з першого разу щось спрацювало не так, повертаємося до цього пункту. Повторювати конвертацію прошивки не потрібно, якщо вона вже успішно виконана.

- Знову запускаємо `zadig-2.9.exe`.
- Вибираємо **Options → List All Devices**.

![List All Devices](screenshots/2-.jpg)

- Якщо контролер під'єднаний через USB, вибираємо **Controller**.
- Праворуч від стрілки вибираємо **WinUSB (v6.1.7600.16385)** і натискаємо **Replace Driver**.

![Replace Driver](screenshots/2.jpg)

- Чекаємо завершення процесу. Якщо Windows запропонує перезавантаження, відкладаємо його.
- Фізично від'єднуємо кабель від контролера і знову під'єднуємо до ПК.
- Заходимо на [DriftGuard](https://driftguard.app/) та вибираємо вкладку **XBOX**.
- Натискаємо **Click here to connect → Controller → Під'єднатися**.
- Калібруємо все, що потрібно.

![Калібрування](screenshots/999.jpg)

- [ ] Етап виконано

## 7. Видалення драйвера WinUSB

- Натискаємо `Win + X` та відкриваємо **Диспетчер пристроїв**.

![Device Manager](screenshots/99999.jpg)

<!-- TODO: доповнити перевіреними кроками видалення WinUSB та відновлення стандартного драйвера Xbox. -->

- [ ] Етап виконано

## Джерело

<details>
<summary>🎬 Оригінальна відеоінструкція на YouTube</summary>

На основі цього відео я створив власну інструкцію зі скріншотами.

[Переглянути відео на YouTube](YOUTUBE_VIDEO_URL)

</details>

