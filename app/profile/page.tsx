import { createClient } from '@/utils/supabase/server'
import { updateProfile, logout } from '@/app/actions'
import { redirect } from 'next/navigation'
import Image from 'next/image'

export default async function ProfilePage() {
  const supabase = await createClient() // Tambah await di sini

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  // ... sisa kode HTML return sama seperti sebelumnya ...
  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="mx-auto max-w-2xl rounded-lg bg-white p-8 shadow">
        <div className="flex items-center justify-between border-b pb-4 mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Profil Saya</h1>
          <form action={logout}>
            <button className="text-sm font-medium text-red-600 hover:text-red-800">
              Logout
            </button>
          </form>
        </div>

        <form action={updateProfile} className="space-y-6">
          <div className="flex flex-col items-center gap-4">
            <div className="relative h-32 w-32 overflow-hidden rounded-full border-2 border-gray-200">
              {profile?.avatar_url ? (
                <Image 
                  src={profile.avatar_url} 
                  alt="Avatar" 
                  fill 
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gray-100 text-gray-400">
                  No Img
                </div>
              )}
            </div>
            
            <input type="hidden" name="existingAvatar" value={profile?.avatar_url || ''} />
            
            <label className="cursor-pointer rounded bg-gray-200 px-4 py-2 text-sm text-gray-700 hover:bg-gray-300">
              Ubah Foto
              <input type="file" name="avatar" accept="image/*" className="hidden" />
            </label>
          </div>

          <div className="grid gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Nama Lengkap</label>
              <input name="fullName" type="text" defaultValue={profile?.full_name || ''} className="mt-1 w-full rounded border border-gray-300 p-2 text-black" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">No. KTP</label>
              <input name="ktpNo" type="text" defaultValue={profile?.ktp_no || ''} className="mt-1 w-full rounded border border-gray-300 p-2 text-black" />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Alamat</label>
              <textarea name="address" rows={3} defaultValue={profile?.address || ''} className="mt-1 w-full rounded border border-gray-300 p-2 text-black" />
            </div>
          </div>

          <button type="submit" className="w-full rounded bg-green-600 py-3 font-semibold text-white transition hover:bg-green-700">
            Simpan Perubahan
          </button>
        </form>
      </div>
    </div>
  )
}