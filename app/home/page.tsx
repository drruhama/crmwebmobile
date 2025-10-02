'use server'
//import Image from "next/image";
import { validateRequest } from "../lib/auth";
import { redirect } from "next/navigation";
import { ambilUsername, signOut } from "../actions/auth_actions";
import { Button } from "@/components/ui/button"
import { ambilNama } from "../actions/auth_actions";
import { Component } from "../components/homechart";


export default async function Chart() {
  const { user } = await validateRequest()
  const id = user?.id || ""
  const nama = await ambilNama(id)
  const username = await ambilUsername(id)
  if (!user) {
    return redirect("/sign-in")
  }

  return ( 
    <main className="flex bg-blue-200 border-blue-200 rounded-[8px] flex-col items-center justify-between">
      <div className="bg-blue-200 text-center text-sm items-center justify-between gap-2 border-blue-200 rounded-[8px] p-2">
      <div className="bg-blue-200">
      <p className="font-semibold">PT. Arita Prima Indonesia Tbk</p><br/>
      </div>
      <div className="bg-blue-200 text-sm">
      <p className="text-sm">Hi, {nama}</p>
      <div className="flex flex-col items-center justify-between">
      <div>
        <Component username = {username}/>
      </div>
      <div className="w-full">
      <form action={signOut}>  
        <Button type="submit" className="w-full">Log Out</Button>
      </form> 
      </div><br/>
        </div>
      </div>
      </div>
    </main>
  );
}
