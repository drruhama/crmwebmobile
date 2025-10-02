'use server'

import { validateRequest } from "../lib/auth";
import { redirect } from "next/navigation";
import { ambilUsername, signOut } from "../actions/auth_actions";
import { Button } from "@/components/ui/button"
import Customers from "../customers/page";
//import { ambilNama } from "../actions/auth_actions";



export default async function Homecust() {
  const { user } = await validateRequest()
  const id = user?.id || ""
 // const nama = await ambilNama(id)
  const username = await ambilUsername(id)
  if (!user) {
    return redirect("/sign-in")
  }

  return ( 
    <main>
      <div className="mb-2">
        <Customers username = {username}/>
      </div>
      <form action={signOut}>
        <div className="mt-4">
        <Button type="submit" className="w-full">Log Out</Button>
        </div>
      </form>
    </main>
  );
}
