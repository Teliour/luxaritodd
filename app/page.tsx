import { createClient } from "@/lib/supabase/server"
import { TodoList } from "@/components/todo-list"

export default async function Home() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  return (
    <main className="min-h-screen bg-background">
      <TodoList user={user || null} />
    </main>
  )
}
