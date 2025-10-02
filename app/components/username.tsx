// Server component
'use server'
import { ambilUsername } from "../actions/auth_actions"
import { validateRequest } from "../lib/auth"
import { redirect } from "next/navigation";

export async function getUsername() {  
  const { user } = await validateRequest()
  if (!user) return redirect("/sign-in")

  return ambilUsername(user.id)
}
