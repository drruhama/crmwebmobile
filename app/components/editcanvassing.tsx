"use client"

import { ScrollArea } from "@/components/ui/scroll-area"
import { any, undefined, z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { toast } from "@/components/ui/use-toast"
//import { useRouter } from "next/navigation"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState, useEffect, Fragment } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { CanvassSchema } from "../types"
import { updateCanvass } from "../actions/auth_actions"
import { Combopyk } from "./proyek"
import { Combocustname } from "./combocustname"
import { Project } from "./project"
import { Combopyk2 } from "./proyek2"
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { format} from 'date-fns';

type Canvass = {
        canvasCode: string,
        tglCan: string | any,
        userName: string,
        custCd: string,
        fullName: string | any,
        namaPic: string,
        jabatanPic: any,
        noKontak: string,
        kodeProyek: string | any,
        note: string | any,
        namaProyek: string | any
        idkunjungan: string
        berubah: any
        tglVisit: any
        metode: any
        tujuan: any
        hasil: any
}

export function EditCan({berubah, tglVisit, userName, canvasCode, tglCan, custCd, fullName, namaPic, jabatanPic, noKontak, kodeProyek, note, namaProyek, idkunjungan, metode, tujuan, hasil}: Canvass) {
//const [isDialogOpen2, setDialogOpen2] = useState(false)
const [custCd2, setCustCd2] = useState(custCd)
const [tglCan2, settglCan2] = useState(tglCan)
const [fullName2, setFullName2] = useState(fullName)
const [namaPic2, setNamaPic2] = useState(namaPic)
const [jabatanPic2, setJabatanPic2] = useState(jabatanPic)
const [noKontak2, setNoKontak2] = useState(noKontak)
const [kodeProyek2, setKodeProyek2] = useState(kodeProyek)
const [note2, setNote2] = useState(note)
const [namaProyek2, setNamaProyek2] = useState(namaProyek)
const [metode2, setMetode2] = useState(metode)
const [tujuan2, setTujuan2] = useState(tujuan)
const [hasil2, setHasil2] = useState(hasil)
const [count, setCount] = useState(1);
const [selectedDate, setSelectedDate] = useState(new Date());
const [pesanTanggal, setPesanTanggal] = useState("")
const tanggal = new Date()



const form = useForm<z.infer<typeof CanvassSchema>>({
    resolver: zodResolver(CanvassSchema),
    defaultValues: {
      proyek: kodeProyek,
      custCd: custCd,
      fullName: fullName,
      metode: metode,
      pic: namaPic,
      jabatan: jabatanPic,
      telephone: noKontak,
      note: note,
      tujuan: tujuan,
      hasil: hasil,
      username: userName,
      idkunjungan: idkunjungan
    },
  })
 
  const [nilaiJabatan, setNilaiJabatan] = useState(jabatanPic);
  const [nilaiTujuan, setNilaiTujuan] = useState(tujuan);
 // const [stage, setStage] = useState("");
  const [nilaiMetode, setNilaiMetode] = useState(metode);
 // const [open, setOpen] = useState(false)
 // const [value, setValue] = useState("")
 // const [ambilPyk, setAmbilPyk] = useState<Proyek[]>([])
 // const [custCode, setCustCode] = useState(custCd)
 // const [kodePyk, setKodePyk] = useState("")
 {/* 
  const [ambilCanvass, setAmbilCanvass] = useState<Canvass[]>([
    {
        canvasCode: "",
        tglCan: new Date(),
        userName: "",
        metode: "",
        tujuan: "",
        hasil: "",
        fullName: "",
        namaPic: "",
        jabatanPic: "",
        noKontak: "",
        kodeProyek: "",
        note: "",
        custCd: "",
        namaProyek:"",
        idkunjungan: "",
        berubah: "",
        tglVisit: ""
    }
  ])
    */}
  const [name, setName] = useState("")
  const [hide, setHide] = useState(false)
//  const [hitung, setHitung] = useState(0)
 
  useEffect(() => {
      form.clearErrors()
    }, [name])

//  const [bolehUpdate, setBolehUpdate] = useState<boolean>(true)
  const [ubah, setUbah] = useState(0)

  useEffect(() => {
      form.clearErrors()
    }, [name])
  
    useEffect(() => {
        setCount(prev => prev+1)
        berubah(count)
    }, [ubah])
  // 2. Define a submit handler.
  async function onSubmit(values: z.infer<typeof CanvassSchema>) {
     
      
  }

const cekPesanTgl = () => {
    if(!tglCan2 || tglCan2=="") {
        setPesanTanggal("Isi tanggal Canvass terlebih dahulu")
     } else if (new Date(tglCan2) < new Date(tglVisit)) {
        setPesanTanggal("Ubah tanggal Canvass ke tanggal kunjungan")         
              } else if(new Date(tglCan2) > tanggal) {
        setPesanTanggal("Ubah tanggal Canvass ke tanggal sekarang")         
              } else {
        setPesanTanggal("")      
          }
}
//buat cek tanggal 
function stripTime(date : Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}
const tglCanCek = stripTime(new Date(tglCan2));
const tglVisitCek = stripTime(new Date(tglVisit));
const tglNow = stripTime(tanggal);
//batas buat cek tanggal
  const checkValidasi = () => {
    let namapic = form.getValues("pic") 
    let nokontak = form.getValues("telephone")
     if (!tglCan || tglCan =="") {
            setPesanTanggal("Isi tanggal Canvass terlebih dahulu")
          } else if(tglCanCek > tglNow) {
            setPesanTanggal("Ubah tanggal Canvass ke tanggal sekarang")  
              } else {
            setPesanTanggal("")      
          }
     if (!tglCan || tglCan=="") {
              toast({
                  variant: 'destructive',
                  description: 'Tanggal Canvass wajib diisi'
              })
          } else if(tglCanCek > tglNow) {
              toast({
                  variant: 'destructive',
                  description: 'Tanggal Canvass tidak boleh tanggal masa depan'
              })  
          } else if(namapic.length < 3) {
              toast({
                  variant: 'destructive',
                  description: 'Isi nama PIC dengan benar'
              }) 
            } else if(nokontak.length < 6) {
              toast({
                  variant: 'destructive',
                  description: 'Isi nomor kontak hp/telp dengan benar'
              })
          }
  }

const cekUpdate = async () => {
   cekPesanTgl()
   checkValidasi()
   if (!tglCan2 || tglCan2=="") {
         toast({
              variant: 'destructive',
              description: "Tanggal Canvass wajib diisi"
          })
          } else if(tglCanCek > tglNow) {
              toast({
                  variant: 'destructive',
                  description: 'Tanggal Canvass tidak boleh tanggal masa depan'
              })
    } else if (namaPic2.length < 3) {
         toast({
              variant: 'destructive',
              description: "Nama PIC wajib diisi"
          })
    } else if (noKontak2.length < 6) {
         toast({
              variant: 'destructive',
              description: "No Kontak wajib diisi"
          })
     } else if (hasil2.length < 4) {
         toast({
              variant: 'destructive',
              description: "Hasil wajib diisi"
          })      
    } else {
         try {
          await updateCanvass(canvasCode, kodeProyek2, tglCan2, custCd2, metode2, namaPic2, jabatanPic2, noKontak2, tujuan2, note2, hasil2)
          toast({
              variant: "default",
              description: "Report Canvass updated successfully"
          })
        //  setCount(prev => prev+1)
       //   berubah(count)
          setUbah(prev=>prev+1)
        //  setCanvassDetails([])
       //   setOkSimpan(true)
       //   cekAda(canvasCode)
      } catch (error) {
          toast({
              variant: 'destructive',
              description: "Cek koneksi internet anda atau "
          })
      }
  }
}

return (
  <Dialog>     
        <DialogTrigger asChild>
          <Button type="button" onClick={() => {
            form.setValue("custCd", custCd)
            form.setValue("pic", namaPic)
            form.setValue("jabatan", jabatanPic)
            form.setValue("telephone", noKontak)
            form.setValue("proyek", kodeProyek)
            form.setValue("note", note)
            setSelectedDate(tglCan)
            setCustCd2(custCd)
            settglCan2(tglCan)
            setFullName2(fullName)
            setNamaPic2(namaPic)
            setJabatanPic2(jabatanPic)
            setNoKontak2(noKontak)
            setKodeProyek2(kodeProyek)
            setNote2(note)
            setSelectedDate(tglCan)
            setMetode2(metode)
            }} className="w-full">
            <p className='text-sm text-center'>Edit</p>
          </Button>
        </DialogTrigger>
           <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                      <DialogTitle>LAPORAN CANVASSING</DialogTitle>
                      <DialogDescription>
                        Pelaporan kunjungan stage canvassing</DialogDescription>
                    </DialogHeader>
                     <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">  
                    <div className="m-1 p-1 grid gap-4 h-[400px] overflow-y-auto">
                       <FormField
                        control={form.control}
                        name="custCd"
                        render={() => (
                          <FormItem>
                            <FormLabel>Customer</FormLabel>
                            <FormControl>
                              <div className="text-sm">
                              {!idkunjungan || idkunjungan == ""? (
                              <Combocustname custId={(val: any) => {
                                form.setValue("custCd", val)
                                form.clearErrors("custCd")
                                setCustCd2(val)
                              }} fullname={(name: string) => {
                                form.setValue("fullName", name)
                                setFullName2(name)
                              }} username={userName} val={fullName} tujuan={() => null} lat={() => null} long={() => null}/> 
                              ):(<p className="border bg-gray-100 border-black w-full rounded-md p-2 text-sm">{fullName}</p>)}
                              </div>
                            </FormControl>
                          <FormMessage />
                       </FormItem>
                      )}
                      />{" "}

                       <FormField
                        control={form.control}
                        name="proyek"
                        render={() => (
                          <FormItem>
                            <FormLabel>Nama Proyek Stage</FormLabel><br/>
                              <FormControl>
                                <div className="flex flex-row">
                                  <Combopyk2 update={name} username={userName} kodeProyek={(kdpyk: any) => {
                                    setKodeProyek2(kdpyk)
                                    form.setValue("proyek", kdpyk)
                                    form.clearErrors("proyek")
                                  }} namaProyek={namaProyek} dari={"canvassing"} custCd={custCd2}/> 
                                <div className="ml-2">
                          <Project name={(val: any) => setName(val) } username={userName} />
                        </div>
                      </div>
                              </FormControl>
                              <FormMessage />
                          </FormItem>
                        )}
                       />{" "}
                       {pesanTanggal==""?(<FormLabel>Tanggal Canvassing</FormLabel>):(<FormLabel className="text-red-500">Tanggal Canvassing</FormLabel>)}
                                   {!idkunjungan || idkunjungan == ""? (<DatePicker className='w-full border border-black rounded-[5px] pl-4 p-2'
                                              selected={selectedDate}
                                              onChange={(date : any) => {
                                              setSelectedDate(date)
                                              settglCan2(date)
                                              setPesanTanggal("")
                                            }}
                                            dateFormat="dd-MM-yyyy"
                                    />):(<p className="border bg-gray-100 border-black w-full rounded-md p-2 text-sm">{format(tglCan,'dd MMM yyyy')}</p>)}
                       {pesanTanggal==""?null:<p className="text-red-500 text-sm">{pesanTanggal}</p>}
                      
                       <FormField
                        control={form.control}
                        name="metode"
                        render={() => (
                          <FormItem>
                            <FormLabel>Metode</FormLabel>
                            <div className="border border-black rounded-[8px]">
                            <Select value= {nilaiMetode} onValueChange={(value: any) => {
                               setNilaiMetode(value)
                               setMetode2(value)
                               form.setValue("metode", value)
                               form.clearErrors("metode")
                            }}
                             >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Pilih metode"/>
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                            <ScrollArea className="border-black h-[200px] w-[350px] rounded-md border p-4">
                               <div className="flex flex-col gap-1">
                              <SelectItem value="Kunjungan/ Visit">Kunjungan/ Visit</SelectItem>
                              <SelectItem value="Telepon/ Call">Telepon/ Call</SelectItem>
                              <SelectItem value="Email">Email</SelectItem>
                              <SelectItem value="Chat/ SMS">Chat/ SMS</SelectItem>
                              <SelectItem value="Lainnya">Lainnya</SelectItem>
                              </div>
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
                        name="pic"
                        render={() => (
                          <FormItem>
                            <FormLabel>Bertemu dengan siapa (Nama)</FormLabel>
                            <FormControl>
                              <Input className="border-black" placeholder="Masukan nama PIC" defaultValue={namaPic} onChange={(e : React.ChangeEvent<HTMLInputElement>) => {form.setValue("pic", e.target.value)
                                form.clearErrors("pic")
                                setNamaPic2(e.target.value)
                              }}/>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />{" "}
                       <FormField
                        control={form.control}
                        name="jabatan"
                        render={() => (
                          <FormItem>
                            <FormLabel>Jabatan</FormLabel>
                            <div className="border border-black rounded-[8px]">
                            <Select value= {nilaiJabatan} onValueChange={(value: any) => {
                               setNilaiJabatan(value)
                               setJabatanPic2(value)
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
                              <SelectItem value="CEO">CEO</SelectItem>
                              <SelectItem value="Marketing">Marketing</SelectItem>
                              <SelectItem value="Purchasing">Purchasing</SelectItem>
                              <SelectItem value="Engineer">Engineer</SelectItem>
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
                        name="telephone"
                        render={() => (
                          <FormItem>
                            <FormLabel>Nomor Kontak</FormLabel>
                            <FormControl>
                              <Input className="border-black" placeholder="Masukan nomor kontak" defaultValue={noKontak} onChange={(e : React.ChangeEvent<HTMLInputElement>) => {form.setValue("telephone", e.target.value)
                                form.clearErrors("telephone")
                                setNoKontak2(e.target.value)
                              }}/>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      /> 
                      <FormField
                        control={form.control}
                        name="note"
                        render={() => (
                          <FormItem>
                            <FormLabel>Note</FormLabel>
                            <FormControl>
                              <Input className="border-black" placeholder="Masukan note" defaultValue={note} onChange={(e : React.ChangeEvent<HTMLInputElement>) => {form.setValue("note", e.target.value)
                                form.clearErrors("note")
                                setNote2(e.target.value)
                              }}/>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                       <FormField
                        control={form.control}
                        name="tujuan"
                        render={() => (
                          <FormItem>
                            <FormLabel>Tujuan Canvassing</FormLabel>
                            <div className="border border-black rounded-[8px]">
                            <Select value= {nilaiTujuan} onValueChange={(value: any) => {
                               setNilaiTujuan(value)
                               setTujuan2(value)
                               form.setValue("tujuan", value)
                               form.clearErrors("tujuan")
                            }}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Pilih tujuan"/>
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                            <ScrollArea className="border-black h-[160px] w-[350px] rounded-md border p-4">
                              <SelectItem value="Meeting">Meeting</SelectItem>
                              <SelectItem value="Survey">Survey</SelectItem>
                              <SelectItem value="Maintenance">Maintenance</SelectItem>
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
                        name="hasil"
                        render={() => (
                          <FormItem>
                            <FormLabel>Hasil Canvassing</FormLabel>
                            <FormControl>
                              <div className="pb-20">
                              <Input className="border-black" placeholder="Masukan hasil" defaultValue={hasil} onChange={(e : React.ChangeEvent<HTMLInputElement>) => {form.setValue("hasil", e.target.value)
                                form.clearErrors("hasil")
                                setHasil2(e.target.value)
                              }}/>
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />             
                    <DialogFooter>
                      <DialogClose asChild>
                        <Button onClick={() => form.reset()} className="border-black" variant="outline">Tutup</Button>
                      </DialogClose>
                      {hide===false?( <Button onClick={cekUpdate} type="submit" className="mb-2">Update</Button>):(null)}
                    </DialogFooter>
                     </div>
                    </form>
                  </Form>  
                </DialogContent>  
    </Dialog>
  )
}
