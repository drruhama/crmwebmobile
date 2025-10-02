"use client"

import { ScrollArea } from "@/components/ui/scroll-area"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { CustomerSchema, SignUpSchema2 } from "../types"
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
import { signUpCust } from "../actions/auth_actions"
import { toast } from "@/components/ui/use-toast"
import { useRouter } from "next/navigation"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useEffect, useState } from "react"
import UploadWidget from "../components/uploadfoto"
import { Comboprov } from "../components/comboprovinsi"
import { Combokab } from "../components/combokabupatenkt"
import { Combokec } from "../components/combokecamatan"
import { Combokel } from "../components/combokelurahds"
import LokasiCust from "../components/lokasi"
import { EditCust } from "../components/custedit"


const Customers = ({username} : any) => {
      // 1. Define your form.
    const form = useForm<z.infer<typeof CustomerSchema>>({
      resolver: zodResolver(CustomerSchema),
      defaultValues: {
        fullName: "",
        tier: "",
        type: "",
        provinsi: "",
        kabKota: "",
        kecamatan: "",
        kelurahDs: "",
        alamat: "",
        phone1: "",
        phone2: "",
        email: "",
        note: "",
        remark: "",
        target: "",
        foto: "",
        lat: 0 ,
        long: 0 ,
        username: username
      },
    });
   
    const [idProv, setIdProv] = useState("");
    const [idkab, setIdKab] = useState("");
    const [idkec, setIdKec] = useState("");
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [tier, setTier] = useState("");
    const [type, setType] = useState("");
    const [reset, setReset] = useState<boolean>(false);
    const [resetCust, setResetCust] = useState("")
   
    // 2. Define a submit handler.
    async function onSubmit(values: z.infer<typeof CustomerSchema>) {
      setReset(true)
      const res = await signUpCust(values)//, nilaiJabatan, nilaiCabang, nilaiArea, isiFoto)
      if(res.error) {
          toast({
              variant: 'destructive',
              description: res.error
          })
      } else if (res.success) {
          toast({
              variant: "default",
              description: "Customer tersimpan, minta approval"
          })
          form.reset();
          setIdProv("");
          setIdKab("");
          setIdKec("");
          setImageUrl(null);
          setTier("")
          setType("")
          setReset(true)
      }
    }
 
    useEffect(() => {
     form.reset()
    },[resetCust])
 
  return (
    <div className="h-[400px] overflow-y-auto">
      <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Nama Lengkap</FormLabel>
                        <FormControl>
                          <Input onFocus={() => setReset(false)} className="border-black" placeholder="Masukan Nama Lengkap Customer" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />{" "}
                   <FormField
                    control={form.control}
                    name="tier"
                    render={() => (
                      <FormItem>
                        <FormLabel>Tier</FormLabel>
                        <div className="border border-black rounded-[8px]">
                        <Select value={tier} onValueChange={(value) => {
                         //  setNilaiTier(value)
                           form.setValue("tier", value)
                           form.clearErrors("tier")
                           setTier(value)
                        }}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Pilih Tier"/>
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                        <ScrollArea className="border-black h-[200px] w-[350px] rounded-md border p-4">
                          <SelectItem value="CV">CV</SelectItem>
                          <SelectItem value="End User">End User</SelectItem>
                          <SelectItem value="Kontraktor">Kontraktor</SelectItem>
                          <SelectItem value="Supplier">Supplier</SelectItem>
                          <SelectItem value="Perorangan">Perorangan</SelectItem>
                          <SelectItem value="BUMN & BUMD">BUMN & BUMD</SelectItem>
                          <SelectItem value="Perdagangan">Perdagangan</SelectItem>
                          <SelectItem value="Lainnya">Lainnya</SelectItem>
                          </ScrollArea>
                        </SelectContent>   
                        </Select>
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />{" "}
                   <FormField
                    control={form.control}
                    name="type"
                    render={() => (
                      <FormItem>
                        <FormLabel>Type</FormLabel>
                        <div className="border border-black rounded-[8px]">
                        <Select value={type} onValueChange={(value) => {
                           form.setValue("type", value)
                           form.clearErrors("type")
                           setType(value)
                        }}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Pilih Type"/>
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                        <ScrollArea className="border-black h-[200px] w-[350px] rounded-md border p-4">
                          <SelectItem value="Building & Mining">Building & Mining</SelectItem>
                          <SelectItem value="Customer Goods">Customer Goods</SelectItem>
                          <SelectItem value="F n B Pharmaceutical">F n B Pharmaceutical</SelectItem>
                          <SelectItem value="Marine">Marine</SelectItem>
                          <SelectItem value="Offshore">Offshore</SelectItem>
                          <SelectItem value="Oil & Gas">Oil & Gas</SelectItem>
                          <SelectItem value="Oleo Chemical & Refinery">Oleo Chemical & Refinery</SelectItem>
                          <SelectItem value="Palm Oil">Palm Oil</SelectItem>
                          <SelectItem value="Petrochemical">Petrochemical</SelectItem>
                          <SelectItem value="Power Plant">Power Plant</SelectItem>
                          <SelectItem value="Waterwork">Waterwork</SelectItem>
                          <SelectItem value="Lainnya">Lainnya</SelectItem>
                          </ScrollArea>
                        </SelectContent>   
                        </Select>
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />{" "}
                    <FormField
                      control={form.control}
                      name="provinsi"
                      render={() => (
                      <FormItem>
                      <FormLabel>Provinsi</FormLabel>
                        <div className="border border-black rounded-[8px]">
                          <Comboprov cek={reset} provinsi={(prov : any) => {
                            form.setValue("provinsi", prov)
                            form.clearErrors("provinsi")
                            console.log(idProv)
                            }} idprov={(idprov : any) => (setIdProv(idprov))}/>
                        </div>
                      <FormMessage />
                      </FormItem>
                      )}
                     />{" "}
                     <FormField
                      control={form.control}
                      name="kabKota"
                      render={() => (
                      <FormItem>
                      <FormLabel>Kabupaten/ Kota</FormLabel>
                        <div className="border border-black rounded-[8px]">
                          <Combokab provinsi={idProv} kabupaten={(kab : any) => {
                            form.setValue("kabKota", kab)
                            form.clearErrors("kabKota")
                            }} idkab={(idkab : any) => (setIdKab(idkab))}/>
                        </div>
                      <FormMessage />
                      </FormItem>
                      )}
                     />{" "}
                     <FormField
                      control={form.control}
                      name="kecamatan"
                      render={() => (
                      <FormItem>
                      <FormLabel>Kecamatan</FormLabel>
                        <div className="border border-black rounded-[8px]">
                          <Combokec kabupaten={idkab} kecamatan={(kec : any) => {
                            form.setValue("kecamatan", kec)
                            form.clearErrors("kecamatan")
                            }} idkec={(idkec : any) => (setIdKec(idkec))}/>
                        </div>
                      <FormMessage />
                      </FormItem>
                      )}
                     />{" "}
                     <FormField
                      control={form.control}
                      name="kelurahDs"
                      render={() => (
                      <FormItem>
                      <FormLabel>Kelurahan/ Desa</FormLabel>
                        <div className="border border-black rounded-[8px]">
                          <Combokel kecamatan={idkec} kelurahan={(kel : any) => {
                            form.setValue("kelurahDs", kel)
                            form.clearErrors("kelurahDs")
                            }}/>
                        </div>
                      <FormMessage />
                      </FormItem>
                      )}
                     />                 
                  <FormField
                    control={form.control}
                    name="alamat"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Alamat</FormLabel>
                        <FormControl>
                          <Input className="border-black" placeholder="alamat" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                 {/*  <Combokab provinsi={provinsi} kabupaten={(kab: any) => (setKabupatenKota(kab))}/>*/}
                  <FormField
                    control={form.control}
                    name="phone1"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Telphone 1 : </FormLabel>
                        <FormControl>
                          <Input className="border-black" placeholder="Masukan Nomor Telp" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone2"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Telphone 2 :</FormLabel>
                        <FormControl>
                          <Input className="border-black" placeholder="Masukan Nomor Telp. 2" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input className="border-black" placeholder="Masukan Email" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                 <FormField
                    control={form.control}
                    name="note"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Note</FormLabel>
                        <FormControl>
                          <Input className="border-black" placeholder="Masukan Note" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="remark"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Remark</FormLabel>
                        <FormControl>
                          <Input className="border-black" placeholder="Masukan Remark" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="target"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Target</FormLabel>
                        <FormControl>
                          <Input className="border-black" placeholder="Masukan Target" {...field} />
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
                          <div className="flex items-center justify-center">
                             <UploadWidget onUpload={(urlfoto) => {
                              setImageUrl(urlfoto)
                              form.setValue("foto", urlfoto)
                              form.clearErrors("foto")
                          }}/>
                          </div>       
                        </FormControl>
                        <FormMessage />
                       </FormItem>
                    )}
                  />
                   {imageUrl && (
                        <div className="flex items-center justify-center ">
                             <img src={imageUrl} alt="Uploaded" className=" rounded-xl w-64 h-auto mt-2" />
                        </div>
                    )}
                    <FormField
                    control={form.control}
                    name="lat"
                    render={() => (
                      <FormItem>
                        <FormLabel>Lokasi</FormLabel><br/>
                         <FormControl>
                          <div className="flex items-center justify-center">
                           <LokasiCust latitude={(lat: any) => {
                            //setIsiLat(lat)
                             form.setValue("lat", lat)
                              form.clearErrors("lat")
                            }} longitude={(long: any) => {
                             // setIsiLongi(long)
                              form.setValue("long", long)
                              form.clearErrors("long")
                              }}/>
                          </div>
                         </FormControl>
                        <FormMessage />
                       </FormItem>
                    )}
                  />
                  
                   <FormField
                    control={form.control}
                    name="long"
                    render={() => (
                      <FormItem>
                        <FormControl>
                          <div className="text-center"> 
                            <p className="text-xs">Latitude : {form.getValues("lat")}</p>
                            <p className="text-xs">Longitude: {form.getValues("long")}</p>
                          </div>
                        </FormControl>
                        <FormMessage />
                       </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full">Simpan</Button>
                  <EditCust custreset={(val:any) => setResetCust(val)} username={username}/>
                </form>
              </Form>
    </div>
  )
}

export default Customers