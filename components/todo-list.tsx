"use client"

import type React from "react"

import { useState, useEffect } from "react"
import type { User } from "@supabase/supabase-js"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { LogOut, Plus, Trash2, Edit2, X, Check, FileText, LogIn, UserPlus } from "lucide-react"
import { useRouter } from "next/navigation"
import type { Todo } from "@/lib/types"
import Link from "next/link"
import { LanguageSwitcher } from "@/components/language-switcher"
import { getTranslation, type Language } from "@/lib/i18n"

interface TodoListProps {
  user: User | null // Make user optional
}

const LOCAL_STORAGE_KEY = "luxari_todos_guest"
const LANGUAGE_KEY = "luxari_language"

export function TodoList({ user }: TodoListProps) {
  const [language, setLanguage] = useState<Language>("ru")
  const [todos, setTodos] = useState<Todo[]>([])
  const [newTitle, setNewTitle] = useState("")
  const [newDescription, setNewDescription] = useState("")
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editTitle, setEditTitle] = useState("")
  const [editDescription, setEditDescription] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const [isAdding, setIsAdding] = useState(false)
  const [showLoginPrompt, setShowLoginPrompt] = useState(false) // Add login prompt state
  const router = useRouter()

  useEffect(() => {
    if (user) {
      fetchTodos()
    } else {
      loadLocalTodos()
    }
  }, [user])

  useEffect(() => {
    if (!user && todos.length >= 3 && !showLoginPrompt) {
      setShowLoginPrompt(true)
    }
  }, [todos.length, user, showLoginPrompt])

  useEffect(() => {
    const savedLang = localStorage.getItem(LANGUAGE_KEY) as Language
    if (savedLang && (savedLang === "en" || savedLang === "ru")) {
      setLanguage(savedLang)
    }
  }, [])

  const loadLocalTodos = () => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY)
      if (stored) {
        setTodos(JSON.parse(stored))
      }
    } catch (error) {
      console.error("Failed to load local todos:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const saveLocalTodos = (updatedTodos: Todo[]) => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedTodos))
    } catch (error) {
      console.error("Failed to save local todos:", error)
    }
  }

  const fetchTodos = async () => {
    try {
      const response = await fetch("/api/todos")
      const result = await response.json()
      if (result.success) {
        setTodos(result.data || [])
      }
    } catch (error) {
      console.error("Failed to fetch todos:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleAddTodo = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTitle.trim()) return

    setIsAdding(true)

    if (!user) {
      const newTodo: Todo = {
        id: `local-${Date.now()}`,
        title: newTitle,
        description: newDescription,
        completed: false,
        created_at: new Date().toISOString(),
        user_id: "guest",
      }
      const updatedTodos = [newTodo, ...todos]
      setTodos(updatedTodos)
      saveLocalTodos(updatedTodos)
      setNewTitle("")
      setNewDescription("")
      setIsAdding(false)
      return
    }

    try {
      const response = await fetch("/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newTitle, description: newDescription }),
      })

      const result = await response.json()
      if (result.success) {
        setTodos([result.data, ...todos])
        setNewTitle("")
        setNewDescription("")
      }
    } catch (error) {
      console.error("Failed to add todo:", error)
    } finally {
      setIsAdding(false)
    }
  }

  const handleToggleComplete = async (todo: Todo) => {
    if (!user) {
      const updatedTodos = todos.map((t) => (t.id === todo.id ? { ...t, completed: !t.completed } : t))
      setTodos(updatedTodos)
      saveLocalTodos(updatedTodos)
      return
    }

    try {
      const response = await fetch(`/api/todos/${todo.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !todo.completed }),
      })

      const result = await response.json()
      if (result.success) {
        setTodos(todos.map((t) => (t.id === todo.id ? result.data : t)))
      }
    } catch (error) {
      console.error("Failed to update todo:", error)
    }
  }

  const handleStartEdit = (todo: Todo) => {
    setEditingId(todo.id)
    setEditTitle(todo.title)
    setEditDescription(todo.description || "")
  }

  const handleSaveEdit = async (id: string) => {
    if (!user) {
      const updatedTodos = todos.map((t) =>
        t.id === id ? { ...t, title: editTitle, description: editDescription } : t,
      )
      setTodos(updatedTodos)
      saveLocalTodos(updatedTodos)
      setEditingId(null)
      return
    }

    try {
      const response = await fetch(`/api/todos/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: editTitle, description: editDescription }),
      })

      const result = await response.json()
      if (result.success) {
        setTodos(todos.map((t) => (t.id === id ? result.data : t)))
        setEditingId(null)
      }
    } catch (error) {
      console.error("Failed to update todo:", error)
    }
  }

  const handleCancelEdit = () => {
    setEditingId(null)
    setEditTitle("")
    setEditDescription("")
  }

  const handleDeleteTodo = async (id: string) => {
    if (!user) {
      const updatedTodos = todos.filter((t) => t.id !== id)
      setTodos(updatedTodos)
      saveLocalTodos(updatedTodos)
      return
    }

    try {
      const response = await fetch(`/api/todos/${id}`, {
        method: "DELETE",
      })

      const result = await response.json()
      if (result.success) {
        setTodos(todos.filter((t) => t.id !== id))
      }
    } catch (error) {
      console.error("Failed to delete todo:", error)
    }
  }

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" })
      router.push("/auth/login")
      router.refresh()
    } catch (error) {
      console.error("Failed to logout:", error)
    }
  }

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem(LANGUAGE_KEY, lang)
  }

  const t = getTranslation(language)

  const completedCount = todos.filter((t) => t.completed).length
  const totalCount = todos.length

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-white/10 bg-black/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              {t.appTitle}
            </h1>
            <p className="text-sm text-white/60 mt-1">{user ? user.email : t.guestMode}</p>
          </div>
          <div className="flex items-center gap-3">
            <LanguageSwitcher currentLang={language} onLanguageChange={handleLanguageChange} />
            <Button
              asChild
              variant="outline"
              size="sm"
              className="border-white/20 hover:bg-white/5 hover:border-purple-400/50 bg-transparent"
            >
              <Link href="/docs">
                <FileText className="w-4 h-4 mr-2" />
                {t.apiDocs}
              </Link>
            </Button>
            {user ? (
              <Button
                onClick={handleLogout}
                variant="outline"
                size="sm"
                className="border-white/20 hover:bg-white/5 hover:border-red-400/50 bg-transparent"
              >
                <LogOut className="w-4 h-4 mr-2" />
                {t.logout}
              </Button>
            ) : (
              <>
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="border-white/20 hover:bg-white/5 hover:border-purple-400/50 bg-transparent"
                >
                  <Link href="/auth/login">
                    <LogIn className="w-4 h-4 mr-2" />
                    {t.login}
                  </Link>
                </Button>
                <Button
                  asChild
                  size="sm"
                  className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                >
                  <Link href="/auth/sign-up">
                    <UserPlus className="w-4 h-4 mr-2" />
                    {t.signUp}
                  </Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </header>

      {!user && showLoginPrompt && (
        <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border-b border-purple-400/30">
          <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
            <div className="flex-1">
              <p className="text-sm font-medium text-white">{t.loginPromptText}</p>
            </div>
            <div className="flex items-center gap-2 ml-4">
              <Button
                asChild
                size="sm"
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
              >
                <Link href="/auth/sign-up">{t.signUpFree}</Link>
              </Button>
              <Button
                onClick={() => setShowLoginPrompt(false)}
                size="sm"
                variant="ghost"
                className="text-white/60 hover:text-white hover:bg-white/5"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="mb-8 flex gap-4">
          <Card className="flex-1 bg-white/5 border-white/10 p-4">
            <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              {totalCount}
            </div>
            <div className="text-sm text-white/60 mt-1">{t.totalTasks}</div>
          </Card>
          <Card className="flex-1 bg-white/5 border-white/10 p-4">
            <div className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              {completedCount}
            </div>
            <div className="text-sm text-white/60 mt-1">{t.completed}</div>
          </Card>
          <Card className="flex-1 bg-white/5 border-white/10 p-4">
            <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              {totalCount - completedCount}
            </div>
            <div className="text-sm text-white/60 mt-1">{t.remaining}</div>
          </Card>
        </div>

        {/* Add Todo Form */}
        <Card className="mb-8 bg-white/5 border-white/10 p-6">
          <form onSubmit={handleAddTodo} className="space-y-4">
            <div>
              <Input
                placeholder={t.whatToDo}
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="bg-black border-white/20 focus:border-purple-400 text-white placeholder:text-white/40"
              />
            </div>
            <div>
              <Textarea
                placeholder={t.addDescription}
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
                className="bg-black border-white/20 focus:border-purple-400 text-white placeholder:text-white/40 resize-none"
                rows={2}
              />
            </div>
            <Button
              type="submit"
              disabled={isAdding || !newTitle.trim()}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              {isAdding ? t.adding : t.addTask}
            </Button>
          </form>
        </Card>

        {/* Todo List */}
        <div className="space-y-3">
          {isLoading ? (
            <div className="text-center py-12 text-white/40">{t.loadingTasks}</div>
          ) : todos.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-white/40 mb-2">{t.noTasks}</div>
              <div className="text-sm text-white/30">{t.createFirst}</div>
            </div>
          ) : (
            todos.map((todo) => (
              <Card
                key={todo.id}
                className={`bg-white/5 border-white/10 p-4 transition-all hover:bg-white/10 ${
                  todo.completed ? "opacity-60" : ""
                }`}
              >
                {editingId === todo.id ? (
                  <div className="space-y-3">
                    <Input
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="bg-black border-white/20 focus:border-purple-400 text-white"
                    />
                    <Textarea
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value)}
                      className="bg-black border-white/20 focus:border-purple-400 text-white resize-none"
                      rows={2}
                    />
                    <div className="flex gap-2">
                      <Button
                        onClick={() => handleSaveEdit(todo.id)}
                        size="sm"
                        className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                      >
                        <Check className="w-4 h-4 mr-1" />
                        {t.save}
                      </Button>
                      <Button
                        onClick={handleCancelEdit}
                        size="sm"
                        variant="outline"
                        className="border-white/20 hover:bg-white/5 bg-transparent"
                      >
                        <X className="w-4 h-4 mr-1" />
                        {t.cancel}
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start gap-3">
                    <Checkbox
                      checked={todo.completed}
                      onCheckedChange={() => handleToggleComplete(todo)}
                      className="mt-1 border-white/30 data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-purple-500 data-[state=checked]:to-pink-500"
                    />
                    <div className="flex-1 min-w-0">
                      <div className={`font-medium ${todo.completed ? "line-through text-white/50" : "text-white"}`}>
                        {todo.title}
                      </div>
                      {todo.description && (
                        <div className="text-sm text-white/60 mt-1 whitespace-pre-wrap">{todo.description}</div>
                      )}
                      <div className="text-xs text-white/40 mt-2">
                        {new Date(todo.created_at).toLocaleDateString(language === "ru" ? "ru-RU" : "en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={() => handleStartEdit(todo)}
                        size="sm"
                        variant="ghost"
                        className="hover:bg-white/10 text-white/60 hover:text-white"
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        onClick={() => handleDeleteTodo(todo.id)}
                        size="sm"
                        variant="ghost"
                        className="hover:bg-red-500/10 text-white/60 hover:text-red-400"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                )}
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
