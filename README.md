# Context API Demo App 🚀

Демонстраційний проект React, який показує використання Context API для управління глобальним станом без props drilling.

## 📋 Опис проекту

Цей проект демонструє:
- Створення та використання React Context API
- Передачу даних через 4 рівні компонентів без пропсів
- Глобальне управління темою (світла/темна)
- CRUD операції з користувачами
- Оптимізацію компонентів за допомогою React.memo
- Кастомні хуки для роботи з контекстом

## ✨ Функціональність

- **Перемикання теми**: Світла та темна тема з плавною анімацією
- **Управління користувачами**: Додавання та видалення користувачів
- **Багаторівнева архітектура**: Демонстрація передачі даних через Context без props drilling
- **Адаптивний дизайн**: Повністю responsive інтерфейс

## 🛠️ Технології

- **React 18** - бібліотека для побудови UI
- **Vite** - швидкий build tool
- **Tailwind CSS** - utility-first CSS framework (через CDN)
- **Lucide React** - іконки
- **Context API** - управління глобальним станом

## 📦 Встановлення та запуск

### Передумови
- Node.js >= 16.0.0
- npm або yarn

### Кроки встановлення

1. Клонуйте репозиторій:
```bash
git clone https://github.com/your-username/my-context-app.git
cd my-context-app
```

2. Встановіть залежності:
```bash
npm install
```

3. Запустіть проект у режимі розробки:
```bash
npm run dev
```

4. Відкрийте браузер за адресою: `http://localhost:5173`

## 🏗️ Структура проекту

```
my-context-app/
├── src/
│   ├── context/
│   │   └── AppContext.jsx          # Контекст і провайдер
│   ├── components/
│   │   ├── Header.jsx              # Level 1 компонент
│   │   ├── UserList.jsx            # Level 2 компонент
│   │   ├── UserCard.jsx            # Level 3 компонент
│   │   ├── UserProfile.jsx         # Level 4 компонент
│   │   └── AddUserForm.jsx         # Форма додавання
│   ├── App.jsx                     # Головний компонент
│   ├── main.jsx                    # Точка входу
│   └── index.css                   # Глобальні стилі
├── package.json
├── README.md
├── vite.config.js
└── index.html
```

## 🎯 Демонстрація Context API

### Архітектура компонентів

```
App (Provider)
  └── AppContent
      ├── Header (Level 1)
      │   └── Використовує: theme, toggleTheme, users
      ├── AddUserForm (Level 1)
      │   └── Використовує: theme, addUser
      └── UserList (Level 2)
          └── UserCard (Level 3)
              └── UserProfile (Level 4)
                  └── Використовує: theme, removeUser
```

Дані передаються з AppContext через 4 рівні компонентів без використання пропсів!

### Приклад використання Context

```jsx
// Створення контексту
const AppContext = createContext(defaultValue);

// Provider
<AppContext.Provider value={contextValue}>
  {children}
</AppContext.Provider>

// Використання в компоненті
const { theme, users, toggleTheme } = useAppContext();
```

## 🚀 Деплоймент

### Vercel
```bash
npm run build
vercel --prod
```

### Netlify
```bash
npm run build
netlify deploy --prod --dir=dist
```

## 📝 Скрипти

- `npm run dev` - запуск у режимі розробки
- `npm run build` - збірка для продакшену
- `npm run preview` - попередній перегляд збірки
- `npm run lint` - перевірка коду

## 🌐 Демо

Переглянути живу демо-версію: [Посилання на деплой]

## 👥 Автор

Ваше ім'я - [GitHub профіль](https://github.com/your-username)

## 📄 Ліцензія

MIT License

## 🙏 Подяки

- React Team за чудовий Context API
- Anthropic за допомогу у створенні проекту
- Lucide за красиві іконки

---

**Примітка**: Цей проект створено для навчальних цілей та демонстрації роботи з React Context API.