import Link from 'next/link'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-900 p-24 text-white">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Selamat Datang di User Profile App</h1>
        <p className="text-gray-400 max-w-md mx-auto">
          Aplikasi manajemen profil diri menggunakan Next.js, Supabase, dan Server Actions.
        </p>
        
        <div className="pt-8">
          <Link 
            href="/login" 
            className="rounded-full bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Mulai / Login
          </Link>
        </div>
      </div>
    </main>
  )
}