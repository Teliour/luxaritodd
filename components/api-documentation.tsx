"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Copy, Check } from "lucide-react"
import Link from "next/link"
import { LanguageSwitcher } from "@/components/language-switcher"
import { getTranslation, type Language } from "@/lib/i18n"

const LANGUAGE_KEY = "luxari_language"

export function ApiDocumentation() {
  const [language, setLanguage] = useState<Language>("ru")
  const [copiedEndpoint, setCopiedEndpoint] = useState<string | null>(null)

  useEffect(() => {
    const savedLang = localStorage.getItem(LANGUAGE_KEY) as Language
    if (savedLang && (savedLang === "en" || savedLang === "ru")) {
      setLanguage(savedLang)
    }
  }, [])

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem(LANGUAGE_KEY, lang)
  }

  const t = getTranslation(language)

  const copyToClipboard = (text: string, endpoint: string) => {
    navigator.clipboard.writeText(text)
    setCopiedEndpoint(endpoint)
    setTimeout(() => setCopiedEndpoint(null), 2000)
  }

  const endpoints = [
    {
      method: "POST",
      path: "/api/auth/logout",
      title: t.logoutEndpoint,
      description: t.logoutDesc,
      auth: true,
      request: null,
      response: {
        success: true,
        message: language === "ru" ? "Выход выполнен успешно" : "Logged out successfully",
      },
    },
    {
      method: "GET",
      path: "/api/todos",
      title: t.getAllTodos,
      description: t.getAllDesc,
      auth: true,
      request: null,
      response: {
        success: true,
        data: [
          {
            id: "550e8400-e29b-41d4-a716-446655440000",
            user_id: "123e4567-e89b-12d3-a456-426614174000",
            title: language === "ru" ? "Завершить документацию проекта" : "Complete project documentation",
            description: language === "ru" ? "Написать подробную документацию API" : "Write comprehensive API docs",
            completed: false,
            created_at: "2025-01-15T10:30:00Z",
            updated_at: "2025-01-15T10:30:00Z",
          },
        ],
      },
    },
    {
      method: "POST",
      path: "/api/todos",
      title: t.createTodo,
      description: t.createDesc,
      auth: true,
      request: {
        title: language === "ru" ? "Купить продукты" : "Buy groceries",
        description: language === "ru" ? "Молоко, яйца, хлеб" : "Milk, eggs, bread",
      },
      response: {
        success: true,
        data: {
          id: "550e8400-e29b-41d4-a716-446655440000",
          user_id: "123e4567-e89b-12d3-a456-426614174000",
          title: language === "ru" ? "Купить продукты" : "Buy groceries",
          description: language === "ru" ? "Молоко, яйца, хлеб" : "Milk, eggs, bread",
          completed: false,
          created_at: "2025-01-15T10:30:00Z",
          updated_at: "2025-01-15T10:30:00Z",
        },
      },
    },
    {
      method: "GET",
      path: "/api/todos/:id",
      title: t.getSingleTodo,
      description: t.getSingleDesc,
      auth: true,
      request: null,
      response: {
        success: true,
        data: {
          id: "550e8400-e29b-41d4-a716-446655440000",
          user_id: "123e4567-e89b-12d3-a456-426614174000",
          title: language === "ru" ? "Завершить документацию проекта" : "Complete project documentation",
          description: language === "ru" ? "Написать подробную документацию API" : "Write comprehensive API docs",
          completed: false,
          created_at: "2025-01-15T10:30:00Z",
          updated_at: "2025-01-15T14:45:00Z",
        },
      },
    },
    {
      method: "PATCH",
      path: "/api/todos/:id",
      title: t.updateTodo,
      description: t.updateDesc,
      auth: true,
      request: {
        title: language === "ru" ? "Завершить документацию проекта" : "Complete project documentation",
        description:
          language === "ru"
            ? "Написать подробную документацию API с примерами"
            : "Write comprehensive API docs with examples",
        completed: true,
      },
      response: {
        success: true,
        data: {
          id: "550e8400-e29b-41d4-a716-446655440000",
          user_id: "123e4567-e89b-12d3-a456-426614174000",
          title: language === "ru" ? "Завершить документацию проекта" : "Complete project documentation",
          description:
            language === "ru"
              ? "Написать подробную документацию API с примерами"
              : "Write comprehensive API docs with examples",
          completed: true,
          created_at: "2025-01-15T10:30:00Z",
          updated_at: "2025-01-15T14:45:00Z",
        },
      },
    },
    {
      method: "DELETE",
      path: "/api/todos/:id",
      title: t.deleteTodo,
      description: t.deleteDesc,
      auth: true,
      request: null,
      response: {
        success: true,
        message: language === "ru" ? "Задача успешно удалена" : "Todo deleted successfully",
      },
    },
  ]

  const getMethodColor = (method: string) => {
    switch (method) {
      case "GET":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30"
      case "POST":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      case "PATCH":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "DELETE":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      default:
        return "bg-white/20 text-white border-white/30"
    }
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="border-b border-white/10 bg-black/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              {t.docTitle}
            </h1>
            <p className="text-sm text-white/60 mt-1">{t.docSubtitle}</p>
          </div>
          <div className="flex items-center gap-3">
            <LanguageSwitcher currentLang={language} onLanguageChange={handleLanguageChange} />
            <Button
              asChild
              variant="outline"
              size="sm"
              className="border-white/20 hover:bg-white/5 hover:border-purple-400/50 bg-transparent"
            >
              <Link href="/">
                <ArrowLeft className="w-4 h-4 mr-2" />
                {t.backToApp}
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <Card className="mb-8 bg-white/5 border-white/10 p-6">
          <h2 className="text-xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            {t.gettingStarted}
          </h2>
          <div className="space-y-4 text-white/80">
            <p>{t.welcomeText}</p>
            <div>
              <h3 className="font-semibold text-white mb-2">{t.baseUrl}</h3>
              <code className="block bg-black border border-white/20 rounded px-4 py-2 text-sm font-mono">
                {typeof window !== "undefined" ? window.location.origin : "https://your-domain.com"}
              </code>
            </div>
          </div>
        </Card>

        <Card className="mb-8 bg-white/5 border-white/10 p-6">
          <h2 className="text-xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            {t.authentication}
          </h2>
          <div className="space-y-4 text-white/80">
            <p>{t.authDescription}</p>

            <div>
              <h3 className="font-semibold text-white mb-3">{t.howAuthWorks}</h3>
              <ol className="list-decimal list-inside space-y-2 ml-2">
                <li>{t.authStep1}</li>
                <li>{t.authStep2}</li>
                <li>{t.authStep3}</li>
                <li>{t.authStep4}</li>
                <li>{t.authStep5}</li>
              </ol>
            </div>

            <div className="bg-purple-500/10 border border-purple-500/20 rounded p-4 mt-6">
              <h3 className="font-semibold text-white mb-3">
                {language === "ru" ? "Подробнее о JWT токенах" : "JWT Tokens in Detail"}
              </h3>
              <div className="space-y-3 text-sm">
                <p>
                  {language === "ru"
                    ? "JWT (JSON Web Token) - это стандарт для безопасной передачи информации между сторонами в виде JSON объекта. Токен состоит из трех частей, разделенных точками:"
                    : "JWT (JSON Web Token) is a standard for securely transmitting information between parties as a JSON object. A token consists of three parts separated by dots:"}
                </p>
                <ul className="list-disc list-inside ml-2 space-y-1">
                  <li>
                    <strong>Header:</strong>{" "}
                    {language === "ru"
                      ? "Содержит тип токена (JWT) и алгоритм шифрования (HS256)"
                      : "Contains token type (JWT) and encryption algorithm (HS256)"}
                  </li>
                  <li>
                    <strong>Payload:</strong>{" "}
                    {language === "ru"
                      ? "Содержит данные пользователя (user_id, email, роли, время истечения)"
                      : "Contains user data (user_id, email, roles, expiration time)"}
                  </li>
                  <li>
                    <strong>Signature:</strong>{" "}
                    {language === "ru"
                      ? "Цифровая подпись для проверки подлинности и целостности данных"
                      : "Digital signature for authenticity and data integrity verification"}
                  </li>
                </ul>

                <div className="mt-4 bg-black/50 border border-purple-500/30 rounded p-3">
                  <h4 className="font-semibold text-white mb-2">
                    {language === "ru" ? "🔐 Процесс JWT авторизации:" : "🔐 JWT Authorization Process:"}
                  </h4>
                  <ol className="list-decimal list-inside space-y-2 text-xs ml-2">
                    <li>
                      {language === "ru"
                        ? "Пользователь отправляет email и пароль на /auth/login"
                        : "User sends email and password to /auth/login"}
                    </li>
                    <li>
                      {language === "ru"
                        ? "Supabase проверяет учетные данные и генерирует JWT токен"
                        : "Supabase verifies credentials and generates JWT token"}
                    </li>
                    <li>
                      {language === "ru"
                        ? "Токен сохраняется в HTTP-only cookie (защита от XSS)"
                        : "Token is stored in HTTP-only cookie (XSS protection)"}
                    </li>
                    <li>
                      {language === "ru"
                        ? "При каждом запросе cookie автоматически отправляется на сервер"
                        : "Cookie is automatically sent with each request to server"}
                    </li>
                    <li>
                      {language === "ru"
                        ? "Middleware проверяет токен и обновляет сессию"
                        : "Middleware validates token and refreshes session"}
                    </li>
                    <li>
                      {language === "ru"
                        ? "API endpoints проверяют user_id из токена для доступа к данным"
                        : "API endpoints verify user_id from token for data access"}
                    </li>
                  </ol>
                </div>

                <div className="mt-4">
                  <h4 className="font-semibold text-white mb-2">
                    {language === "ru"
                      ? "📝 Пример JWT токена (Access Token):"
                      : "📝 Example JWT Token (Access Token):"}
                  </h4>
                  <div className="bg-black border border-white/20 rounded p-3 overflow-x-auto">
                    <code className="text-xs font-mono text-green-400 break-all">
                      eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6InN1cGFiYXNlLWtleSJ9.eyJhdWQiOiJhdXRoZW50aWNhdGVkIiwiZXhwIjoxNzM4MzM5MjAwLCJpYXQiOjE3MzgzMzU2MDAsImlzcyI6Imh0dHBzOi8veW91ci1wcm9qZWN0LnN1cGFiYXNlLmNvL2F1dGgvdjEiLCJzdWIiOiIxMjNlNDU2Ny1lODliLTEyZDMtYTQ1Ni00MjY2MTQxNzQwMDAiLCJlbWFpbCI6InRlc3RAbHV4YXJpLmNvbSIsInBob25lIjoiIiwiYXBwX21ldGFkYXRhIjp7InByb3ZpZGVyIjoiZW1haWwiLCJwcm92aWRlcnMiOlsiZW1haWwiXX0sInVzZXJfbWV0YWRhdGEiOnt9LCJyb2xlIjoiYXV0aGVudGljYXRlZCIsImFhbCI6ImFhbDEiLCJhbXIiOlt7Im1ldGhvZCI6InBhc3N3b3JkIiwidGltZXN0YW1wIjoxNzM4MzM1NjAwfV0sInNlc3Npb25faWQiOiJhYmNkZWYxMi0zNDU2LTc4OTAtYWJjZC1lZjEyMzQ1Njc4OTAifQ.dGVzdF9zaWduYXR1cmVfZm9yX2RlbW9fcHVycG9zZXNfb25seQ
                    </code>
                  </div>
                  <p className="text-xs text-white/50 mt-2">
                    {language === "ru"
                      ? "* Токен состоит из трех частей, разделенных точками: Header.Payload.Signature"
                      : "* Token consists of three parts separated by dots: Header.Payload.Signature"}
                  </p>
                </div>

                <div className="mt-4">
                  <h4 className="font-semibold text-white mb-2">
                    {language === "ru" ? "🔍 Декодированный Header:" : "🔍 Decoded Header:"}
                  </h4>
                  <pre className="bg-black border border-blue-500/30 rounded p-3 overflow-x-auto">
                    <code className="text-xs font-mono text-cyan-400">
                      {JSON.stringify(
                        {
                          alg: "HS256",
                          typ: "JWT",
                          kid: "supabase-key",
                        },
                        null,
                        2,
                      )}
                    </code>
                  </pre>
                  <p className="text-xs text-white/50 mt-1">
                    {language === "ru"
                      ? "alg - алгоритм подписи (HMAC SHA-256), typ - тип токена, kid - идентификатор ключа"
                      : "alg - signature algorithm (HMAC SHA-256), typ - token type, kid - key identifier"}
                  </p>
                </div>

                <div className="mt-4">
                  <h4 className="font-semibold text-white mb-2">
                    {language === "ru" ? "🔍 Декодированный Payload:" : "🔍 Decoded Payload:"}
                  </h4>
                  <pre className="bg-black border border-green-500/30 rounded p-3 overflow-x-auto">
                    <code className="text-xs font-mono text-blue-400">
                      {JSON.stringify(
                        {
                          aud: "authenticated",
                          exp: 1738339200,
                          iat: 1738335600,
                          iss: "https://your-project.supabase.co/auth/v1",
                          sub: "123e4567-e89b-12d3-a456-426614174000",
                          email: "test@luxari.com",
                          phone: "",
                          app_metadata: {
                            provider: "email",
                            providers: ["email"],
                          },
                          user_metadata: {},
                          role: "authenticated",
                          aal: "aal1",
                          amr: [
                            {
                              method: "password",
                              timestamp: 1738335600,
                            },
                          ],
                          session_id: "abcdef12-3456-7890-abcd-ef1234567890",
                        },
                        null,
                        2,
                      )}
                    </code>
                  </pre>
                  <div className="text-xs text-white/50 mt-2 space-y-1">
                    <p>
                      <strong>sub:</strong>{" "}
                      {language === "ru" ? "ID пользователя (используется в RLS)" : "User ID (used in RLS)"}
                    </p>
                    <p>
                      <strong>exp:</strong>{" "}
                      {language === "ru"
                        ? "Время истечения токена (Unix timestamp)"
                        : "Token expiration time (Unix timestamp)"}
                    </p>
                    <p>
                      <strong>iat:</strong> {language === "ru" ? "Время создания токена" : "Token issued at time"}
                    </p>
                    <p>
                      <strong>role:</strong>{" "}
                      {language === "ru" ? "Роль пользователя в системе" : "User role in the system"}
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <h4 className="font-semibold text-white mb-2">
                    {language === "ru" ? "🔄 Refresh Token:" : "🔄 Refresh Token:"}
                  </h4>
                  <div className="bg-black border border-white/20 rounded p-3 overflow-x-auto">
                    <code className="text-xs font-mono text-yellow-400 break-all">
                      v1.refresh_token_example_abcdef123456789_this_is_longer_than_access_token_and_used_for_renewal_purposes_only_stored_securely_in_database
                    </code>
                  </div>
                  <p className="text-xs text-white/50 mt-2">
                    {language === "ru"
                      ? "* Refresh токен используется для получения нового Access токена после истечения срока действия. Хранится в базе данных и имеет более длительный срок жизни (обычно 30 дней)."
                      : "* Refresh token is used to obtain a new Access token after expiration. Stored in database and has longer lifetime (typically 30 days)."}
                  </p>
                </div>

                <div className="mt-4 bg-green-500/10 border border-green-500/20 rounded p-3">
                  <h4 className="font-semibold text-white mb-2">
                    {language === "ru" ? "💻 Пример использования в коде:" : "💻 Code Usage Example:"}
                  </h4>
                  <pre className="bg-black border border-white/20 rounded p-3 overflow-x-auto mt-2">
                    <code className="text-xs font-mono text-green-300">
                      {`// ${language === "ru" ? "Получение токена из cookie (автоматически)" : "Getting token from cookie (automatic)"}
const supabase = createServerClient()
const { data: { user } } = await supabase.auth.getUser()

// ${language === "ru" ? "Использование в API запросе" : "Using in API request"}
const response = await fetch('/api/todos', {
  method: 'GET',
  credentials: 'include' // ${language === "ru" ? "Отправляет cookie с токеном" : "Sends cookie with token"}
})

// ${language === "ru" ? "Проверка токена в API endpoint" : "Token verification in API endpoint"}
const { data: { user } } = await supabase.auth.getUser()
if (!user) {
  return Response.json({ error: 'Unauthorized' }, { status: 401 })
}`}
                    </code>
                  </pre>
                </div>

                <div className="bg-yellow-500/10 border border-yellow-500/20 rounded p-3 mt-4">
                  <p className="text-xs">
                    <strong>{language === "ru" ? "⚠️ Важно:" : "⚠️ Important:"}</strong>{" "}
                    {language === "ru"
                      ? "Приведенные выше токены являются примерами для демонстрации структуры. В продакшене токены генерируются Supabase с реальной подписью и хранятся в HTTP-only cookies, что делает их недоступными для JavaScript и защищает от XSS атак. Никогда не храните токены в localStorage!"
                      : "The tokens above are examples for demonstrating structure. In production, tokens are generated by Supabase with real signatures and stored in HTTP-only cookies, making them inaccessible to JavaScript and protecting against XSS attacks. Never store tokens in localStorage!"}
                  </p>
                </div>

                <div className="mt-4">
                  <h4 className="font-semibold text-white mb-2">
                    {language === "ru" ? "🧪 Тестовые учетные данные:" : "🧪 Test Credentials:"}
                  </h4>
                  <div className="bg-black border border-white/20 rounded p-3">
                    <div className="space-y-2 text-xs font-mono">
                      <div>
                        <span className="text-white/60">Email:</span>{" "}
                        <span className="text-green-400">test@luxari.com</span>
                      </div>
                      <div>
                        <span className="text-white/60">{language === "ru" ? "Пароль:" : "Password:"}</span>{" "}
                        <span className="text-green-400">TestPassword123!</span>
                      </div>
                      <div className="pt-2 border-t border-white/10 mt-2">
                        <span className="text-white/60">{language === "ru" ? "User ID:" : "User ID:"}</span>{" "}
                        <span className="text-purple-400">123e4567-e89b-12d3-a456-426614174000</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-white/60 mt-2">
                    {language === "ru"
                      ? "* Используйте эти данные для тестирования API в среде разработки. После регистрации вы получите реальный JWT токен в cookie."
                      : "* Use these credentials for testing the API in development environment. After registration you will receive a real JWT token in cookie."}
                  </p>
                </div>

                <div className="mt-4 bg-red-500/10 border border-red-500/20 rounded p-3">
                  <h4 className="font-semibold text-white mb-2">
                    {language === "ru" ? "🛡️ Безопасность JWT:" : "🛡️ JWT Security:"}
                  </h4>
                  <ul className="list-disc list-inside space-y-1 text-xs ml-2">
                    <li>
                      {language === "ru"
                        ? "Токены хранятся в HTTP-only cookies (защита от XSS)"
                        : "Tokens stored in HTTP-only cookies (XSS protection)"}
                    </li>
                    <li>
                      {language === "ru"
                        ? "Используется HTTPS для защиты от перехвата (MITM)"
                        : "HTTPS used for protection against interception (MITM)"}
                    </li>
                    <li>
                      {language === "ru"
                        ? "Короткий срок жизни Access токена (1 час)"
                        : "Short Access token lifetime (1 hour)"}
                    </li>
                    <li>
                      {language === "ru"
                        ? "Refresh токены хранятся в базе данных с возможностью отзыва"
                        : "Refresh tokens stored in database with revocation capability"}
                    </li>
                    <li>
                      {language === "ru"
                        ? "Row Level Security (RLS) проверяет user_id из токена"
                        : "Row Level Security (RLS) verifies user_id from token"}
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-3">{t.authEndpoints}</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-sm">
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/30">POST</Badge>
                  <code className="text-white/60">/auth/sign-up</code>
                  <span className="text-white/40">- {t.createAccount2}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/30">POST</Badge>
                  <code className="text-white/60">/auth/login</code>
                  <span className="text-white/40">- {t.signInAccount}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/30">POST</Badge>
                  <code className="text-white/60">/api/auth/logout</code>
                  <span className="text-white/40">- {t.signOutAccount}</span>
                </div>
              </div>
            </div>

            <div className="bg-blue-500/10 border border-blue-500/20 rounded p-4">
              <div className="flex gap-2">
                <span className="text-blue-400 font-semibold">{t.noteLabel}</span>
                <p className="text-sm text-white/70">{t.noteText}</p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="mb-8 bg-white/5 border-white/10 p-6">
          <h2 className="text-xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            {t.dataModel}
          </h2>
          <div className="space-y-4">
            <h3 className="font-semibold text-white">{t.todoObject}</h3>
            <div className="bg-black border border-white/20 rounded overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-white/5">
                  <tr>
                    <th className="text-left px-4 py-2 font-semibold text-white">{t.field}</th>
                    <th className="text-left px-4 py-2 font-semibold text-white">{t.type}</th>
                    <th className="text-left px-4 py-2 font-semibold text-white">{t.description}</th>
                  </tr>
                </thead>
                <tbody className="text-white/70">
                  <tr className="border-t border-white/10">
                    <td className="px-4 py-2 font-mono text-purple-400">id</td>
                    <td className="px-4 py-2">UUID</td>
                    <td className="px-4 py-2">{t.uniqueId}</td>
                  </tr>
                  <tr className="border-t border-white/10">
                    <td className="px-4 py-2 font-mono text-purple-400">user_id</td>
                    <td className="px-4 py-2">UUID</td>
                    <td className="px-4 py-2">{t.ownerId}</td>
                  </tr>
                  <tr className="border-t border-white/10">
                    <td className="px-4 py-2 font-mono text-purple-400">title</td>
                    <td className="px-4 py-2">string</td>
                    <td className="px-4 py-2">{t.todoTitle}</td>
                  </tr>
                  <tr className="border-t border-white/10">
                    <td className="px-4 py-2 font-mono text-purple-400">description</td>
                    <td className="px-4 py-2">string | null</td>
                    <td className="px-4 py-2">{t.optionalDesc}</td>
                  </tr>
                  <tr className="border-t border-white/10">
                    <td className="px-4 py-2 font-mono text-purple-400">completed</td>
                    <td className="px-4 py-2">boolean</td>
                    <td className="px-4 py-2">{t.completionStatus}</td>
                  </tr>
                  <tr className="border-t border-white/10">
                    <td className="px-4 py-2 font-mono text-purple-400">created_at</td>
                    <td className="px-4 py-2">timestamp</td>
                    <td className="px-4 py-2">{t.creationTime}</td>
                  </tr>
                  <tr className="border-t border-white/10">
                    <td className="px-4 py-2 font-mono text-purple-400">updated_at</td>
                    <td className="px-4 py-2">timestamp</td>
                    <td className="px-4 py-2">{t.updateTime}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </Card>

        <div className="space-y-6">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            {t.apiEndpoints}
          </h2>

          {endpoints.map((endpoint, index) => (
            <Card key={index} className="bg-white/5 border-white/10 p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Badge className={getMethodColor(endpoint.method)}>{endpoint.method}</Badge>
                  <code className="text-lg font-mono text-white">{endpoint.path}</code>
                </div>
                {endpoint.auth && (
                  <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">{t.authRequired}</Badge>
                )}
              </div>

              <h3 className="text-xl font-semibold text-white mb-2">{endpoint.title}</h3>
              <p className="text-white/70 mb-4">{endpoint.description}</p>

              {endpoint.request && (
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-white text-sm">{t.requestBody}</h4>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() =>
                        copyToClipboard(JSON.stringify(endpoint.request, null, 2), `${endpoint.method}-${index}-req`)
                      }
                      className="h-7 text-xs hover:bg-white/10"
                    >
                      {copiedEndpoint === `${endpoint.method}-${index}-req` ? (
                        <>
                          <Check className="w-3 h-3 mr-1" />
                          {t.copied}
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3 mr-1" />
                          {t.copy}
                        </>
                      )}
                    </Button>
                  </div>
                  <pre className="bg-black border border-white/20 rounded p-4 overflow-x-auto">
                    <code className="text-sm font-mono text-green-400">
                      {JSON.stringify(endpoint.request, null, 2)}
                    </code>
                  </pre>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-white text-sm">{t.response}</h4>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() =>
                      copyToClipboard(JSON.stringify(endpoint.response, null, 2), `${endpoint.method}-${index}-res`)
                    }
                    className="h-7 text-xs hover:bg-white/10"
                  >
                    {copiedEndpoint === `${endpoint.method}-${index}-res` ? (
                      <>
                        <Check className="w-3 h-3 mr-1" />
                        {t.copied}
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 mr-1" />
                        {t.copy}
                      </>
                    )}
                  </Button>
                </div>
                <pre className="bg-black border border-white/20 rounded p-4 overflow-x-auto">
                  <code className="text-sm font-mono text-blue-400">{JSON.stringify(endpoint.response, null, 2)}</code>
                </pre>
              </div>
            </Card>
          ))}
        </div>

        <Card className="mt-8 bg-white/5 border-white/10 p-6">
          <h2 className="text-xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            {t.errorResponses}
          </h2>
          <div className="space-y-4 text-white/80">
            <p>{t.errorDescription}</p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Badge className="bg-green-500/20 text-green-400 border-green-500/30">200</Badge>
                <div>
                  <div className="font-semibold text-white">OK</div>
                  <div className="text-sm text-white/60">{t.requestSucceeded}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Badge className="bg-green-500/20 text-green-400 border-green-500/30">201</Badge>
                <div>
                  <div className="font-semibold text-white">Created</div>
                  <div className="text-sm text-white/60">{t.resourceCreated}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">400</Badge>
                <div>
                  <div className="font-semibold text-white">Bad Request</div>
                  <div className="text-sm text-white/60">{t.invalidRequest}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Badge className="bg-red-500/20 text-red-400 border-red-500/30">401</Badge>
                <div>
                  <div className="font-semibold text-white">Unauthorized</div>
                  <div className="text-sm text-white/60">{t.authFailed}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Badge className="bg-red-500/20 text-red-400 border-red-500/30">404</Badge>
                <div>
                  <div className="font-semibold text-white">Not Found</div>
                  <div className="text-sm text-white/60">{t.notFound}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Badge className="bg-red-500/20 text-red-400 border-red-500/30">500</Badge>
                <div>
                  <div className="font-semibold text-white">Internal Server Error</div>
                  <div className="text-sm text-white/60">{t.serverError}</div>
                </div>
              </div>
            </div>

            <div className="mt-4">
              <h4 className="font-semibold text-white mb-2">{t.errorFormat}</h4>
              <pre className="bg-black border border-white/20 rounded p-4 overflow-x-auto">
                <code className="text-sm font-mono text-red-400">
                  {JSON.stringify(
                    {
                      error:
                        language === "ru"
                          ? "Сообщение об ошибке с описанием проблемы"
                          : "Error message describing what went wrong",
                      success: false,
                    },
                    null,
                    2,
                  )}
                </code>
              </pre>
            </div>
          </div>
        </Card>

        <Card className="mt-8 bg-white/5 border-white/10 p-6">
          <h2 className="text-xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            {t.security}
          </h2>
          <div className="space-y-4 text-white/80">
            <div>
              <h3 className="font-semibold text-white mb-2">{t.rlsTitle}</h3>
              <p className="text-sm">{t.rlsDescription}</p>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-2">{t.jwtTitle}</h3>
              <p className="text-sm">{t.jwtDescription}</p>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-2">{t.httpsTitle}</h3>
              <p className="text-sm">{t.httpsDescription}</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
