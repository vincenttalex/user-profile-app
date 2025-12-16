import { login, signup } from '@/app/actions'

// 1. Ubah tipe props menjadi Promise
export default async function LoginPage(props: {
  searchParams: Promise<{ message?: string }>
}) {
  // 2. Tunggu (await) searchParams sebelum digunakan
  const searchParams = await props.searchParams
  
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-md">
        <h1 className="mb-6 text-center text-2xl font-bold text-gray-800">Login / Register</h1>
        
        {/* 3. Sekarang variabel searchParams sudah aman dibaca */}
        {searchParams?.message && (
          <p className="mb-4 bg-red-100 p-3 text-center text-sm text-red-600 rounded">
            {searchParams.message}
          </p>
        )}

        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input name="email" type="email" required className="mt-1 w-full rounded border border-gray-300 p-2 text-black" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input name="password" type="password" required className="mt-1 w-full rounded border border-gray-300 p-2 text-black" />
          </div>
          
          <div className="flex gap-4 pt-2">
            <button formAction={login} className="w-full rounded bg-blue-600 py-2 text-white hover:bg-blue-700">
              Login
            </button>
            <button formAction={signup} className="w-full rounded bg-gray-600 py-2 text-white hover:bg-gray-700">
              Register
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}