

import { validateRequest } from "@/app/lib/auth"
import { redirect } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { SignInForm } from "@/app/components/SignInForm"
import { SignUpForm2 } from "@/app/components/SignUpForm2"


    
{/*
    'use client'; 

    import { Customer } from "@/app/customer/page"
    import Tanggalan from "@/app/components/tgljadwal"
    import UploadWidget from "@/app/components/uploadfoto";
    import { useState } from "react"
  
    const [imageUrl, setImageUrl] = useState<string | null>(null);

                <Customer />                
                <Tanggalan />
                <UploadWidget onUpload={(url : any) => setImageUrl(url)} />
                    {imageUrl && (
                        <div className="mt-4">
                         <p>Foto :</p>
                             <img src={imageUrl} alt="Uploaded" className="w-64 h-auto mt-2" />
                        </div>
                    )}
*/}

export default async function SignInPage() {
    const { user } = await validateRequest()
    if (user) {
        return redirect("/")
    }

    return (
        <div className="pt-0 mt-0 mx-auto flex flex-col items-center justify-center px-6 pt-8 dark:bg-blue-500">
            <a href="#" className="mb-8 flex items-center justify-center text-3xl font-semibold dark:text-green-300">
                <img src="/logarita.png" className="mr-4 h-11" />
            </a>
              <div className="w-full max-w-xl space-y-8 rounded-lg bg-blue-300 p-6 shadow dark:bg-red-400">
               <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-center">
                 C R M
               </h2>
               <Tabs defaultValue="login" className="w-full">
      <TabsList className="grid w-full grid-cols-2 bg-blue-100">
        <TabsTrigger value="login">Login</TabsTrigger>
        <TabsTrigger value="daftar">Daftar</TabsTrigger>
      </TabsList>
      <TabsContent value="login">
        <Card>
          <CardHeader>
            <CardTitle>LOGIN</CardTitle>
            <CardDescription>
              Customer Relationship Management
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="space-y-1">
             <SignInForm />
            </div>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="daftar">
        <Card>
          <CardHeader>
            <CardTitle>PENDAFTARAN</CardTitle>
            <CardDescription>
              Isi pendaftaran diri sales
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="space-y-1">
              <SignUpForm2 />
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
             </div>
        <p className="text-sm">belum memiliki Email User login? Silahkan menghubungi <a href="./sign-upadmin" className="text-blue-700 underline">IT</a></p>
      </div>
    )
}