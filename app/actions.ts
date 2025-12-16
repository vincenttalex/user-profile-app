'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function login(formData: FormData) {
  const supabase = await createClient()
  
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  // [DEBUG] Cek data yang dikirim
  console.log("--- MENCOBA LOGIN ---")
  console.log("Email:", email)

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    // [DEBUG] Jika error, tampilkan detailnya di terminal
    console.error(">>> ERROR LOGIN SUPABASE:", error.message)
    // Tampilkan pesan error asli ke URL browser
    return redirect('/login?message=' + encodeURIComponent(error.message))
  }

  // [DEBUG] Jika sukses
  console.log(">>> LOGIN SUKSES! Redirecting to /profile...")

  revalidatePath('/', 'layout')
  redirect('/profile')
}

export async function signup(formData: FormData) {
  const supabase = await createClient()
  
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  console.log("--- MENCOBA REGISTER ---")
  console.log("Email:", email)

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  })

  if (error) {
    console.error(">>> ERROR REGISTER SUPABASE:", error.message)
    return redirect('/login?message=' + encodeURIComponent(error.message))
  }

  if (data.user) {
    // Cek apakah user identitas baru atau sudah ada
    if (data.user.identities && data.user.identities.length === 0) {
        console.warn(">>> User sudah terdaftar sebelumnya (Identity kosong)")
        return redirect('/login?message=Email sudah terdaftar, silakan Login.')
    }
    
    // Buat profile kosong
    const { error: profileError } = await supabase.from('profiles').insert({ id: data.user.id })
    if (profileError) {
        console.error(">>> Gagal membuat profile row:", profileError.message)
    } else {
        console.log(">>> Profile row berhasil dibuat.")
    }
  }

  revalidatePath('/', 'layout')
  redirect('/profile')
}

export async function logout() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/login')
}

export async function updateProfile(formData: FormData) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const fullName = formData.get('fullName') as string
  const address = formData.get('address') as string
  const ktpNo = formData.get('ktpNo') as string
  const file = formData.get('avatar') as File
  
  let avatarUrl = formData.get('existingAvatar') as string

  // Logic upload gambar
  if (file && file.size > 0) {
    const fileExt = file.name.split('.').pop()
    const fileName = `${user.id}-${Date.now()}.${fileExt}`
    
    const { error: uploadError } = await supabase.storage
      .from('avatars')
      .upload(fileName, file)

    if (!uploadError) {
      const { data: publicUrlData } = supabase.storage
        .from('avatars')
        .getPublicUrl(fileName)
      avatarUrl = publicUrlData.publicUrl
    }
  }

  // Update data database
  const { error } = await supabase
    .from('profiles')
    .update({
      full_name: fullName,
      address: address,
      ktp_no: ktpNo,
      avatar_url: avatarUrl,
      updated_at: new Date().toISOString(),
    })
    .eq('id', user.id)

  if (error) {
    console.error('Gagal update profile:', error)
  }

  revalidatePath('/profile')
}