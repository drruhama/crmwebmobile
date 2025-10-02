"use client"

import { ScrollArea } from "@/components/ui/scroll-area"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { SignUpSchema2 } from "../types"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { signUp2 } from "../actions/auth_actions"
import { toast } from "@/components/ui/use-toast"
import { useRouter } from "next/navigation"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState } from "react"
import UploadWidget from "./uploadfoto"


//import { redirect } from "next/navigation"

export function SignUpForm2() {
 // const router = useRouter()
   const [isiFoto, setIsiFoto] = useState ("");
    // 1. Define your form.
  const form = useForm<z.infer<typeof SignUpSchema2>>({
    resolver: zodResolver(SignUpSchema2),
    defaultValues: {
      userName: "",
      salesCode: "",
      salesName: "",
      jabatan: "",
      alamatDomisili: "",
      alamatKtr: "",
      cabang: "",
      area: "",
      noHandphone: "",
      kdFoto: "",
      foto: "",
      note: ""
    },
  })
 
  const [nilaiJabatan, setNilaiJabatan] = useState("");
  const [nilaiCabang, setNilaiCabang] = useState("");
  const [nilaiArea, setNilaiArea] = useState("");
  
  // 2. Define a submit handler.
  async function onSubmit(values: z.infer<typeof SignUpSchema2>) {
    const res = await signUp2(values)//, nilaiJabatan, nilaiCabang, nilaiArea, isiFoto)
    if(res.error) {
        toast({
            variant: 'destructive',
            description: res.error
        })
    } else if (res.success) {
        toast({
            variant: "default",
            description: "Account created successfully"
        })
        form.reset();
        setNilaiJabatan("");
        setNilaiArea("");
        setNilaiCabang("");
        setIsiFoto("");
        //router.push("/")
        // atau : redirect("/")
    }
  }

    return (
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="userName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email User</FormLabel>
                  <FormControl>
                    <Input className="border-black" placeholder="email user" type="email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />{" "}
            <FormField
              control={form.control}
              name="salesName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nama Sales</FormLabel>
                  <FormControl>
                    <Input className="border-black" placeholder="nama sales" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="jabatan"
              render={() => (
                <FormItem>
                  <FormLabel>Jabatan</FormLabel>
                  <div className="border border-black rounded-[8px]">
                  <Select value= {nilaiJabatan} onValueChange={(value) => {
                     setNilaiJabatan(value)
                     form.setValue("jabatan", value)
                     form.clearErrors("jabatan")
                  }}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih jabatan"/>
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                  <ScrollArea className="border-black h-[200px] w-[350px] rounded-md border p-4">
                    <SelectItem value="Sales">Sales</SelectItem>
                    <SelectItem value="Supervisor">Supervisor</SelectItem>
                    <SelectItem value="Branch Manager">Branch Manager</SelectItem>
                    <SelectItem value="Regional Manager">Regional Manager</SelectItem>
                    <SelectItem value="General Manager">General Manager</SelectItem>
                    <SelectItem value="Direktur">Direktur</SelectItem>
                    <SelectItem value="Price Control">Price Control</SelectItem>
                    <SelectItem value="Admin IT">Admin IT</SelectItem>
                    <SelectItem value="Lainnya">Lainnya</SelectItem>
                    </ScrollArea>
                  </SelectContent>   
                  </Select>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="alamatDomisili"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Alamat Domisili</FormLabel>
                  <FormControl>
                    <Input className="border-black" placeholder="alamat domisili" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="alamatKtr"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Alamat Kantor</FormLabel>
                  <FormControl>
                    <Input className="border-black" placeholder="alamat kantor" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="cabang"
              render={() => (
                <FormItem>
                  <FormLabel>Cabang</FormLabel>
                  <div className="border border-black rounded-[8px]">
                  <Select value= {nilaiCabang} onValueChange={(value) => {
                     setNilaiCabang(value)
                     form.setValue("cabang", value)
                     form.clearErrors("cabang")
                  }}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih cabang"/>
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                  <ScrollArea className="border-black h-[200px] w-[350px] rounded-md border p-4">
                    <SelectItem value="Jakarta">Jakarta</SelectItem>
                    <SelectItem value="Bekasi">Bekasi</SelectItem>
                    <SelectItem value="Cikampek">Cikampek</SelectItem>
                    <SelectItem value="Karawang">Karawang</SelectItem>
                    <SelectItem value="Cirebon">Cirebon</SelectItem>
                    <SelectItem value="Bogor">Bogor</SelectItem>
                    <SelectItem value="Sukabumi">Sukabumi</SelectItem>
                    <SelectItem value="Bandung">Bandung</SelectItem>
                    <SelectItem value="Tangerang">Tangerang</SelectItem>
                    <SelectItem value="Cilegon">Cilegon</SelectItem>
                    <SelectItem value="Cikande">Cikande</SelectItem>
                    <SelectItem value="Pekalongan">Pekalongan</SelectItem>
                    <SelectItem value="Semarang">Semarang</SelectItem>
                    <SelectItem value="Solo">Solo</SelectItem>
                    <SelectItem value="Lamongan">Lamongan</SelectItem>
                    <SelectItem value="Pasuruan">Pasuruan</SelectItem>
                    <SelectItem value="Surabaya">Surabaya</SelectItem>
                    <SelectItem value="Gresik">Gresik</SelectItem>
                    <SelectItem value="Bali">Bali</SelectItem>
                    <SelectItem value="Aceh">Aceh</SelectItem>
                    <SelectItem value="Medan">Medan</SelectItem>
                    <SelectItem value="Pekanbaru">Pekanbaru</SelectItem>
                    <SelectItem value="Padang">Padang</SelectItem>
                    <SelectItem value="Jambi">Jambi</SelectItem>
                    <SelectItem value="Palembang">Palembang</SelectItem>
                    <SelectItem value="Banyuwangi">Banyuwangi</SelectItem>
                    <SelectItem value="Bengkulu">Bengkulu</SelectItem>
                    <SelectItem value="Bandar Lampung">Bandar Lampung</SelectItem>
                    <SelectItem value="Bangka Belitung">Bangka Belitung</SelectItem>
                    <SelectItem value="Tanjung Selor">Tanjung Selor</SelectItem>
                    <SelectItem value="Pontianak">Pontianak</SelectItem>
                    <SelectItem value="Sampit">Sampit</SelectItem>
                    <SelectItem value="Pangkalan Bun">Pangkalan Bun</SelectItem>
                    <SelectItem value="Palangkaraya">Palangkaraya</SelectItem>
                    <SelectItem value="Samarinda">Samarinda</SelectItem>
                    <SelectItem value="Balikpapan">Balikpapan</SelectItem>
                    <SelectItem value="Banjarmasin">Banjarmasin</SelectItem>
                    <SelectItem value="Manado">Manado</SelectItem>
                    <SelectItem value="Palu">Palu</SelectItem>
                    <SelectItem value="Makassar">Makassar</SelectItem>
                    <SelectItem value="Kendari">Kendari</SelectItem>
                    <SelectItem value="Sorong">Sorong</SelectItem>
                    <SelectItem value="Glodok">Glodok</SelectItem>
                    <SelectItem value="Lombok">Lombok</SelectItem>
                    <SelectItem value="Kupang NTT">Kupang NTT</SelectItem>
                    <SelectItem value="Mojokerto">Mojokerto</SelectItem>
                    <SelectItem value="Papua">Papua</SelectItem>
                    <SelectItem value="Cabang Lainnya">Cabang Lainnya</SelectItem>
                    <SelectItem value="Lainnya">Lainnya</SelectItem>
                    </ScrollArea>
                  </SelectContent>   
                  </Select>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="area"
              render={() => (
                <FormItem>
                  <FormLabel>Area</FormLabel>
                  <div className="border border-black rounded-[8px]">
                  <Select value= {nilaiArea} onValueChange={(value) => {
                     setNilaiArea(value)
                     form.setValue("area", value)
                     form.clearErrors("area")
                  }}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih area"/>
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                  <ScrollArea className="border-black h-[200px] w-[350px] rounded-md border p-4">
                    <SelectItem value="Arita Jabar">Arita Jabar</SelectItem>
                    <SelectItem value="Arita Jateng">Arita Jateng</SelectItem>
                    <SelectItem value="Arita Jatim">Arita Jatim</SelectItem>
                    <SelectItem value="Arita Banten">Arita Banten</SelectItem>
                    <SelectItem value="Arita Kalimantan">Arita Kalimantan</SelectItem>
                    <SelectItem value="Arita Sumbagsel">Arita Sumbagsel</SelectItem>
                    <SelectItem value="Arita Sumbagut">Arita Sumbagut</SelectItem>
                    <SelectItem value="Waterwork">Waterwork</SelectItem>
                    <SelectItem value="Sanitary">Sanitary</SelectItem>
                    <SelectItem value="Building">Building</SelectItem>
                    <SelectItem value="Sawit">Sawit</SelectItem>
                    <SelectItem value="Oleo">Oleo</SelectItem>
                    <SelectItem value="Pompa">Pompa</SelectItem>
                    <SelectItem value="Control Valve">Control Valve</SelectItem>
                    <SelectItem value="AIRA">AIRA</SelectItem>
                    <SelectItem value="IAPS">IAPS</SelectItem>
                    <SelectItem value="BONT">BONT</SelectItem>
                    <SelectItem value="ANS">ANS</SelectItem>
                    <SelectItem value="SPI">SPI</SelectItem>
                    <SelectItem value="ISM">ISM</SelectItem>
                    <SelectItem value="GCE">GCE</SelectItem>
                    <SelectItem value="WTP">WTP</SelectItem>
                    <SelectItem value="Lainnya">Lainnya</SelectItem>
                    </ScrollArea>
                  </SelectContent>   
                  </Select>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="noHandphone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>No Handphone</FormLabel>
                  <FormControl>
                    <Input className="border-black" placeholder="no handphone" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />     
            <FormField
              control={form.control}
              name="foto"
              render={() => (
                <FormItem>
                  <FormLabel>Foto</FormLabel>
                  <FormControl>
                    <UploadWidget onUpload={(urlfoto) => {
                        setIsiFoto(urlfoto)
                        form.setValue("foto", urlfoto)
                        form.clearErrors("foto")
                    }}/>
                  </FormControl>
                  <FormMessage />
                 </FormItem>
              )}
            />
            {isiFoto && (
                        <div>
                             <img src={isiFoto} alt="Uploaded" className="w-64 h-auto mt-2" />
                        </div>
                    )}
            <FormField
              control={form.control}
              name="note"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Note</FormLabel>
                  <FormControl>
                    <Input className="border-black" placeholder="note" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full">Register</Button>
          </form>
        </Form>
      )
}