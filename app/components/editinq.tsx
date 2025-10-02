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
import { InquirySchema } from "../types"
import { updateInquiry } from "../actions/auth_actions"
import { Combopyk } from "./proyek"
import { Combocustname } from "./combocustname"
import { Project } from "./project"
import { EditInqDet} from "./editinqdet"
import { Combopyk2 } from "./proyek2"
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

type Inquiry = {
        inqCode: string,
        tglInq: string | any,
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
}

export function EditInq({berubah, tglVisit, userName, inqCode, tglInq, custCd, fullName, namaPic, jabatanPic, noKontak, kodeProyek, note, namaProyek, idkunjungan}: Inquiry) {
//const [isDialogOpen2, setDialogOpen2] = useState(false)
const [custCd2, setCustCd2] = useState(custCd)
const [tglInq2, setTglInq2] = useState(tglInq)
const [fullName2, setFullName2] = useState(fullName)
const [namaPic2, setNamaPic2] = useState(namaPic)
const [jabatanPic2, setJabatanPic2] = useState(jabatanPic)
const [noKontak2, setNoKontak2] = useState(noKontak)
const [kodeProyek2, setKodeProyek2] = useState(kodeProyek)
const [note2, setNote2] = useState(note)
const [count, setCount] = useState(1);
const [selectedDate, setSelectedDate] = useState(new Date());
const [pesanTanggal, setPesanTanggal] = useState("")
const tanggal = new Date()
const form = useForm<z.infer<typeof InquirySchema>>({
    resolver: zodResolver(InquirySchema),
    defaultValues: {
            custCd: custCd,
            namaPic: namaPic,
            jabatanPic: jabatanPic,
            noKontak: noKontak,
            kodeProyek: kodeProyek,
            note: note,
            userName: userName,
            idkunjungan: idkunjungan,
            fullName: fullName
    },
  })
 
  //const [nilaiJabatan, setNilaiJabatan] = useState(jabatanPic);
  //const [ambilInquiry, setAmbilInquiry] = useState<Inquiry[]>([])
  
  const [name, setName] = useState("")
  const [bolehUpdate, setBolehUpdate] = useState<boolean>(true)
  //const [hide, setHide] = useState(false)
 // const [hitung, setHitung] = useState(0)
 // const [isOpenInqDet, setIsOpenInqDet] = useState(false)
  const [ubah, setUbah] = useState(0)

  useEffect(() => {
      form.clearErrors()
    }, [name])
  
    useEffect(() => {
        setCount(prev => prev+1)
        berubah(count)
    }, [ubah])
  // 2. Define a submit handler.
  async function onSubmit(values: z.infer<typeof InquirySchema>) {
    //setIsOpenInqDet(true)   
      
  }
  //buat cek tanggal 
function stripTime(date : Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}
const tglInqCek = stripTime(new Date(tglInq2));
const tglVisitCek = stripTime(new Date(tglVisit));
const tglNow = stripTime(tanggal);
//batas buat cek tanggal
const cekPesanTgl = () => {
  if (!idkunjungan) {
    if(!tglInq2 || tglInq2=="") {
        setPesanTanggal("Isi tanggal Inquiry terlebih dahulu")
     } else if(new Date (tglInq2) > tglNow) {
        setPesanTanggal("Ubah tanggal Inquiry ke tanggal sekarang")  
     } else {
        setPesanTanggal("")      
     }
  } else {
    if(!tglInq2 || tglInq2=="") {
        setPesanTanggal("Isi tanggal Inquiry terlebih dahulu")
     } else if(new Date (tglInq2) < tglInqCek) {
        setPesanTanggal("Ubah tanggal Inquiry ke tanggal kunjungan")            
     } else if(new Date (tglInq2) > tglNow) {
        setPesanTanggal("Ubah tanggal Inquiry ke tanggal sekarang")  
     } else {
        setPesanTanggal("")      
     }
  }
}

const cekUpdate = async () => {
  cekPesanTgl()
  if (!idkunjungan) {
    if (!tglInq2 || tglInq2=="") {
         toast({
              variant: 'destructive',
              description: "Tanggal Inquiry wajib diisi"
          })
     } else if(tglInqCek > tglNow) {
       toast({
        variant: 'destructive',
        description: 'Tanggal Inquiry tidak boleh tanggal masa depan'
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
    } else {
         try {
          await updateInquiry(inqCode, tglInq2, custCd2, namaPic2, jabatanPic2, noKontak2, kodeProyek2, note2)
          toast({
              variant: "default",
              description: "Report inquiry updated successfully"
          })
          setCount(prev => prev+1)
          berubah(count)
        //  setInquiryDetails([])
       //   setOkSimpan(true)
       //   cekAda(inqCode)
      } catch (error) {
          toast({
              variant: 'destructive',
              description: "Cek koneksi internet anda atau "+ error
          })
      }
  }
  } else {
     if (!tglInq2 || tglInq2=="") {
         toast({
              variant: 'destructive',
              description: "Tanggal Inquiry wajib diisi"
          })
      } else if(tglInqCek < tglVisitCek) {
       toast({
        variant: 'destructive',
        description: 'Tanggal Inquiry tidak boleh sebelum tanggal kunjungan'
       })  
      } else if(tglInqCek > tglNow) {
       toast({
        variant: 'destructive',
        description: 'Tanggal Inquiry tidak boleh tanggal masa depan'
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
    } else {
         try {
          await updateInquiry(inqCode, tglInq2, custCd2, namaPic2, jabatanPic2, noKontak2, kodeProyek2, note2)
          toast({
              variant: "default",
              description: "Report inquiry updated successfully"
          })
          setCount(prev => prev+1)
          berubah(count)
        //  setInquiryDetails([])
       //   setOkSimpan(true)
       //   cekAda(inqCode)
      } catch (error) {
          toast({
              variant: 'destructive',
              description: "Cek koneksi internet anda atau "+ error
          })
      }
  }
  } 
}

return (
  <Dialog>     
        <DialogTrigger asChild>
          <Button type="button" onClick={() => {
            form.setValue("custCd", custCd)
            form.setValue("namaPic", namaPic)
            form.setValue("jabatanPic", jabatanPic)
            form.setValue("noKontak", noKontak)
            form.setValue("kodeProyek", kodeProyek)
            form.setValue("note", note)
            setCustCd2(custCd)
            setTglInq2(tglInq)
            setFullName2(fullName)
            setNamaPic2(namaPic)
            setJabatanPic2(jabatanPic)
            setNoKontak2(noKontak)
            setKodeProyek2(kodeProyek)
            setNote2(note)
            setSelectedDate(tglInq)
            }} className="w-full">
            <p className='text-sm text-center'>Edit</p>
          </Button>
        </DialogTrigger>
           <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>LAPORAN INQUIRY</DialogTitle>
            <DialogDescription>
              Pelaporan kunjungan stage Inquiry
            </DialogDescription>
          </DialogHeader>
           <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">  
          <div className="m-1 p-1 grid gap-4 h-[400px] overflow-y-auto text-sm"> 
             <FormField
              control={form.control}
              name="custCd"
              render={() => (
                <FormItem>
                  <FormLabel>Customer</FormLabel>
                  <FormControl>             
                    <Combocustname custId={(val: any) => {
               //     setCustCode(val)
                    form.setValue("custCd", val)
                    setCustCd2(val)
                    }} fullname={(name: string) => {
                        form.setValue("fullName", name)
                        setFullName2(name)
                        }} username={userName} val={fullName} tujuan={() => null} lat={() => null} long={() => null}/> 
                  </FormControl>
                <FormMessage />
             </FormItem>
            )}
            />{" "}

             <FormField
              control={form.control}
              name="kodeProyek"
              render={() => (
                <FormItem>
                  <FormLabel>Nama Proyek Stage</FormLabel><br/>
                    <FormControl>
                      <div className="flex flex-row">
                      <Combopyk2 update={name} username={userName} kodeProyek={(kdpyk: any) => {
                        setKodeProyek2(kdpyk)
                        form.setValue("kodeProyek", kdpyk)
                        form.clearErrors("kodeProyek")
                      }} namaProyek={namaProyek} dari={"inquiry"} custCd={custCd2}/> 
                        <div className="ml-2">
                          <Project name={(val: any) => setName(val) } username={userName} />
                        </div>
                      </div>
                    </FormControl>
                    <FormMessage />
                </FormItem>
              )}
             />{" "}
              {pesanTanggal==""?(<FormLabel>Tanggal Inquiry</FormLabel>):(<FormLabel className="text-red-500">Tanggal Inquiry</FormLabel>)}
             <DatePicker className='w-full border border-black rounded-[5px] pl-4 p-2'
                       selected={selectedDate}
                       onChange={(date : any) => {
                       setSelectedDate(date)
                       setTglInq2(date)
                       setPesanTanggal("")
                     }}
                     dateFormat="dd-MM-yyyy"
                     placeholderText="Pilih tanggal kunjungan"
             />
             {pesanTanggal==""?null:<p className="text-red-500">{pesanTanggal}</p>}
            
            <FormField
              control={form.control}
              name="namaPic"
              render={() => (
                <FormItem>
                  <FormLabel>Bertemu dengan siapa (Nama)</FormLabel>
                  <FormControl>
                    <Input className="border-black" placeholder="Masukan nama PIC" defaultValue={namaPic} onChange={(e : React.ChangeEvent<HTMLInputElement>) => {form.setValue("namaPic", e.target.value)
                            form.clearErrors("namaPic")
                            setNamaPic2(e.target.value)
                          }}/>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />{" "}
             <FormField
              control={form.control}
              name="jabatanPic"
              render={() => (
                <FormItem>
                  <FormLabel>Jabatan</FormLabel>
                  <div className="border border-black rounded-[8px]">
                  <Select value= {jabatanPic2} onValueChange={(value: any) => {
                    // setNilaiJabatan(value)
                     setJabatanPic2(value)
                     form.setValue("jabatanPic", value)
                     form.clearErrors("jabatanPic")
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
              name="noKontak"
              render={() => (
                <FormItem>
                  <FormLabel>Nomor Kontak</FormLabel>
                  <FormControl>
                    <Input className="border-black" placeholder="Masukan No Kontak" defaultValue={noKontak} onChange={(e : React.ChangeEvent<HTMLInputElement>) => {form.setValue("noKontak", e.target.value)
                            form.clearErrors("noKontak")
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
                    <Input className="border-black" placeholder="Masukan Catatan Khusus" defaultValue={note} onChange={(e : React.ChangeEvent<HTMLInputElement>) => {form.setValue("note", e.target.value)
                            form.clearErrors("note")
                            setNote2(e.target.value)
                          }} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />        
          </div>   
          <DialogFooter>
            <DialogClose asChild>
              <Button onClick={() => form.reset()} className="border-black" variant="outline">Tutup</Button>
            </DialogClose>
            <Button onClick={cekUpdate} type="submit" className="mb-2">
              Update
            </Button>
            <EditInqDet inqCode={inqCode} perubahan={(val: any) => setUbah(val)}/>
          </DialogFooter>
          </form>
        </Form> 
      </DialogContent>  
    </Dialog>
  )
}
