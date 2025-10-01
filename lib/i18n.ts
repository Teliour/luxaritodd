export type Language = "en" | "ru"

export const translations = {
  en: {
    // Header
    appTitle: "Luxari TODO",
    guestMode: "Guest Mode - Tasks saved locally",
    apiDocs: "API Docs",
    logout: "Logout",
    login: "Login",
    signUp: "Sign Up",

    // Login Prompt
    loginPromptText: "💾 Your tasks are saved locally. Sign up to sync across devices and never lose your data!",
    signUpFree: "Sign Up Free",

    // Stats
    totalTasks: "Total Tasks",
    completed: "Completed",
    remaining: "Remaining",

    // Add Todo Form
    whatToDo: "What needs to be done?",
    addDescription: "Add a description (optional)",
    addTask: "Add Task",
    adding: "Adding...",

    // Todo List
    loadingTasks: "Loading tasks...",
    noTasks: "No tasks yet",
    createFirst: "Create your first task to get started",
    save: "Save",
    cancel: "Cancel",

    // Auth Pages
    welcomeBack: "Welcome Back",
    loginSubtitle: "Sign in to your Luxari account",
    email: "Email",
    password: "Password",
    signingIn: "Signing in...",
    signIn: "Sign In",
    noAccount: "Don't have an account?",
    signUpLink: "Sign up",

    createAccount: "Create Account",
    signUpSubtitle: "Start organizing your tasks with Luxari",
    name: "Name",
    creatingAccount: "Creating account...",
    createAccountBtn: "Create Account",
    haveAccount: "Already have an account?",
    loginLink: "Login",

    checkEmail: "Check Your Email",
    confirmEmailText:
      "We've sent a confirmation link to your email address. Please check your inbox and click the link to activate your account.",
    backToLogin: "Back to Login",

    errorOccurred: "Error Occurred",
    errorText: "Something went wrong during authentication. Please try again.",
    tryAgain: "Try Again",

    // Documentation
    docTitle: "Luxari API Documentation",
    docSubtitle: "REST API Reference & Authentication Guide",
    backToApp: "Back to App",
    gettingStarted: "Getting Started",
    welcomeText:
      "Welcome to the Luxari TODO API. This RESTful API allows you to manage todo items with full CRUD operations, protected by JWT authentication.",
    baseUrl: "Base URL",
    authentication: "Authentication",
    authDescription:
      "All API endpoints require authentication using JWT (JSON Web Tokens). The API uses Supabase Auth with HTTP-only cookies for secure session management.",
    howAuthWorks: "How Authentication Works",
    authStep1: "User signs up or logs in through the authentication pages",
    authStep2: "Supabase creates a session and sets secure HTTP-only cookies",
    authStep3: "All subsequent API requests automatically include the session cookie",
    authStep4: "The API validates the session on each request using middleware",
    authStep5: "Row Level Security (RLS) ensures users can only access their own data",
    authEndpoints: "Authentication Endpoints",
    createAccount2: "Create new account",
    signInAccount: "Sign in to existing account",
    signOutAccount: "Sign out and clear session",
    noteLabel: "Note:",
    noteText:
      "You don't need to manually handle tokens. The browser automatically sends session cookies with each request. For external API access, you'll need to implement proper CORS and session handling.",
    dataModel: "Data Model",
    todoObject: "Todo Object",
    field: "Field",
    type: "Type",
    description: "Description",
    uniqueId: "Unique identifier",
    ownerId: "Owner's user ID",
    todoTitle: "Todo title (required)",
    optionalDesc: "Optional description",
    completionStatus: "Completion status",
    creationTime: "Creation timestamp",
    updateTime: "Last update timestamp",
    apiEndpoints: "API Endpoints",
    authRequired: "Auth Required",
    requestBody: "Request Body",
    response: "Response",
    copy: "Copy",
    copied: "Copied",
    errorResponses: "Error Responses",
    errorDescription: "The API uses standard HTTP status codes to indicate success or failure:",
    requestSucceeded: "Request succeeded",
    resourceCreated: "Resource created successfully",
    invalidRequest: "Invalid request data",
    authFailed: "Authentication required or failed",
    notFound: "Resource not found",
    serverError: "Server error occurred",
    errorFormat: "Error Response Format",
    security: "Security",
    rlsTitle: "Row Level Security (RLS)",
    rlsDescription:
      "All database tables use PostgreSQL Row Level Security to ensure users can only access their own data. Even if authentication is bypassed, the database will reject unauthorized queries.",
    jwtTitle: "JWT Tokens",
    jwtDescription:
      "Authentication uses JWT tokens stored in secure HTTP-only cookies, preventing XSS attacks. Tokens are automatically refreshed by the middleware.",
    httpsTitle: "HTTPS Only",
    httpsDescription: "All API requests should be made over HTTPS in production to ensure data encryption in transit.",

    // Endpoint descriptions
    logoutEndpoint: "Logout",
    logoutDesc: "Sign out the current user and invalidate their session",
    getAllTodos: "Get All Todos",
    getAllDesc: "Retrieve all todos for the authenticated user",
    createTodo: "Create Todo",
    createDesc: "Create a new todo item",
    getSingleTodo: "Get Single Todo",
    getSingleDesc: "Retrieve a specific todo by ID",
    updateTodo: "Update Todo",
    updateDesc: "Update an existing todo (partial update supported)",
    deleteTodo: "Delete Todo",
    deleteDesc: "Delete a specific todo by ID",
  },
  ru: {
    // Header
    appTitle: "Luxari TODO",
    guestMode: "Гостевой режим - Задачи сохранены локально",
    apiDocs: "API Документация",
    logout: "Выйти",
    login: "Войти",
    signUp: "Регистрация",

    // Login Prompt
    loginPromptText: "💾 Ваши задачи сохранены локально. Зарегистрируйтесь для синхронизации между устройствами!",
    signUpFree: "Регистрация бесплатно",

    // Stats
    totalTasks: "Всего задач",
    completed: "Выполнено",
    remaining: "Осталось",

    // Add Todo Form
    whatToDo: "Что нужно сделать?",
    addDescription: "Добавить описание (необязательно)",
    addTask: "Добавить задачу",
    adding: "Добавление...",

    // Todo List
    loadingTasks: "Загрузка задач...",
    noTasks: "Пока нет задач",
    createFirst: "Создайте свою первую задачу для начала",
    save: "Сохранить",
    cancel: "Отмена",

    // Auth Pages
    welcomeBack: "С возвращением",
    loginSubtitle: "Войдите в свой аккаунт Luxari",
    email: "Email",
    password: "Пароль",
    signingIn: "Вход...",
    signIn: "Войти",
    noAccount: "Нет аккаунта?",
    signUpLink: "Зарегистрироваться",

    createAccount: "Создать аккаунт",
    signUpSubtitle: "Начните организовывать свои задачи с Luxari",
    name: "Имя",
    creatingAccount: "Создание аккаунта...",
    createAccountBtn: "Создать аккаунт",
    haveAccount: "Уже есть аккаунт?",
    loginLink: "Войти",

    checkEmail: "Проверьте почту",
    confirmEmailText:
      "Мы отправили ссылку для подтверждения на ваш email. Пожалуйста, проверьте почту и нажмите на ссылку для активации аккаунта.",
    backToLogin: "Вернуться к входу",

    errorOccurred: "Произошла ошибка",
    errorText: "Что-то пошло не так при аутентификации. Пожалуйста, попробуйте снова.",
    tryAgain: "Попробовать снова",

    // Documentation
    docTitle: "Документация API Luxari",
    docSubtitle: "Справочник REST API и руководство по аутентификации",
    backToApp: "Вернуться в приложение",
    gettingStarted: "Начало работы",
    welcomeText:
      "Добро пожаловать в API Luxari TODO. Этот RESTful API позволяет управлять задачами с полным набором CRUD операций, защищенных JWT аутентификацией.",
    baseUrl: "Базовый URL",
    authentication: "Аутентификация",
    authDescription:
      "Все конечные точки API требуют аутентификации с использованием JWT (JSON Web Tokens). API использует Supabase Auth с HTTP-only cookies для безопасного управления сессиями.",
    howAuthWorks: "Как работает аутентификация",
    authStep1: "Пользователь регистрируется или входит через страницы аутентификации",
    authStep2: "Supabase создает сессию и устанавливает безопасные HTTP-only cookies",
    authStep3: "Все последующие API запросы автоматически включают cookie сессии",
    authStep4: "API проверяет сессию при каждом запросе через middleware",
    authStep5: "Row Level Security (RLS) гарантирует, что пользователи могут получить доступ только к своим данным",
    authEndpoints: "Конечные точки аутентификации",
    createAccount2: "Создать новый аккаунт",
    signInAccount: "Войти в существующий аккаунт",
    signOutAccount: "Выйти и очистить сессию",
    noteLabel: "Примечание:",
    noteText:
      "Вам не нужно вручную обрабатывать токены. Браузер автоматически отправляет cookie сессии с каждым запросом. Для внешнего доступа к API вам нужно будет настроить CORS и обработку сессий.",
    dataModel: "Модель данных",
    todoObject: "Объект Todo",
    field: "Поле",
    type: "Тип",
    description: "Описание",
    uniqueId: "Уникальный идентификатор",
    ownerId: "ID владельца",
    todoTitle: "Название задачи (обязательно)",
    optionalDesc: "Необязательное описание",
    completionStatus: "Статус выполнения",
    creationTime: "Время создания",
    updateTime: "Время последнего обновления",
    apiEndpoints: "Конечные точки API",
    authRequired: "Требуется авторизация",
    requestBody: "Тело запроса",
    response: "Ответ",
    copy: "Копировать",
    copied: "Скопировано",
    errorResponses: "Ответы с ошибками",
    errorDescription: "API использует стандартные HTTP коды состояния для обозначения успеха или неудачи:",
    requestSucceeded: "Запрос выполнен успешно",
    resourceCreated: "Ресурс успешно создан",
    invalidRequest: "Неверные данные запроса",
    authFailed: "Требуется аутентификация или она не удалась",
    notFound: "Ресурс не найден",
    serverError: "Произошла ошибка сервера",
    errorFormat: "Формат ответа с ошибкой",
    security: "Безопасность",
    rlsTitle: "Row Level Security (RLS)",
    rlsDescription:
      "Все таблицы базы данных используют PostgreSQL Row Level Security для обеспечения доступа пользователей только к своим данным. Даже если аутентификация обойдена, база данных отклонит неавторизованные запросы.",
    jwtTitle: "JWT токены",
    jwtDescription:
      "Аутентификация использует JWT токены, хранящиеся в безопасных HTTP-only cookies, предотвращая XSS атаки. Токены автоматически обновляются middleware.",
    httpsTitle: "Только HTTPS",
    httpsDescription:
      "Все API запросы должны выполняться через HTTPS в продакшене для обеспечения шифрования данных при передаче.",

    // Endpoint descriptions
    logoutEndpoint: "Выход",
    logoutDesc: "Выйти из системы и аннулировать сессию",
    getAllTodos: "Получить все задачи",
    getAllDesc: "Получить все задачи аутентифицированного пользователя",
    createTodo: "Создать задачу",
    createDesc: "Создать новую задачу",
    getSingleTodo: "Получить одну задачу",
    getSingleDesc: "Получить конкретную задачу по ID",
    updateTodo: "Обновить задачу",
    updateDesc: "Обновить существующую задачу (поддерживается частичное обновление)",
    deleteTodo: "Удалить задачу",
    deleteDesc: "Удалить конкретную задачу по ID",
  },
}

export function getTranslation(lang: Language) {
  return translations[lang]
}
