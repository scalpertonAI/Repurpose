// ==============================================
// API Route: Auth Callback
// ==============================================
// Handles OAuth callback from Supabase

import { NextApiRequest, NextApiResponse } from 'next'
import { supabase } from '@/lib/supabase'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { code } = req.query

  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(String(code))

    if (error) {
      return res.redirect(`/login?error=${error.message}`)
    }
  }

  // Redirect to dashboard after successful auth
  res.redirect('/dashboard')
}
