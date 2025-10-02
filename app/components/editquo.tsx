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
import { QuotationSchema } from "../types"
import { updateQuotation } from "../actions/auth_actions"
import { Combopyk } from "./proyek"
import { Combocustname } from "./combocustname"
import { Project } from "./project"
import { EditQuoDet} from "./editquodet"
import { Combopyk2 } from "./proyek2"
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

type Quotation = {
        quoteCode: string,
        tglQuote: string | any,
        userName: string,
        custCd: string,
        fullName: string | any,
        namaPic: string,
        jabatanPic: any,
        noKontak: string,
        kodeProyek: string | any,
        note: string | any,
        discount: number | undefined,
        vat: number | undefined,
        namaProyek: string | any
        idkunjungan: string
        berubah: any,
        tglVisit: any
}

export function EditQuo({berubah, tglVisit, userName, quoteCode, tglQuote, custCd, fullName, namaPic, jabatanPic, noKontak, kodeProyek, note, discount, vat, namaProyek, idkunjungan}: Quotation) {
//const [isDialogOpen2, setDialogOpen2] = useState(false)
const [custCd2, setCustCd2] = useState(custCd)
const [quoteCode2, setQuoteCode2] = useState(quoteCode)
const [tglQuote2, settglQuote2] = useState(tglQuote)
const [fullName2, setFullName2] = useState(fullName)
const [namaPic2, setNamaPic2] = useState(namaPic)
const [jabatanPic2, setJabatanPic2] = useState(jabatanPic)
const [noKontak2, setNoKontak2] = useState(noKontak)
const [kodeProyek2, setKodeProyek2] = useState(kodeProyek)
const [note2, setNote2] = useState(note)
const [diskon2, setDiskon2] = useState(discount)
const [ppn2, setPpn2] = useState(vat)
const [count, setCount] = useState(1);
const [selectedDate, setSelectedDate] = useState(tglQuote);
const [pesanTanggal, setPesanTanggal] = useState("")
const tanggal = new Date()
const form = useForm<z.infer<typeof QuotationSchema>>({
    resolver: zodResolver(QuotationSchema),
    defaultValues: {
            custCd: custCd,
            namaPic: namaPic,
            jabatanPic: jabatanPic,
            noKontak: noKontak,
            kodeProyek: kodeProyek,
            note: note,
            discount: discount,
            vat: vat,
            userName: userName,
            idkunjungan: idkunjungan,
            fullName: fullName
    },
  })
 
  //const [nilaiJabatan, setNilaiJabatan] = useState(jabatanPic);
  //const [ambilQuotation, setAmbilQuotation] = useState<Quotation[]>([])
  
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
        berubah(ubah+count)
    }, [ubah])
  // 2. Define a submit handler.
  async function onSubmit(values: z.infer<typeof QuotationSchema>) {
    //setIsOpenInqDet(true)   
      
  }
  //buat cek tanggal 
function stripTime(date : Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}
const tglQuoCek = stripTime(new Date(tglQuote2));
const tglVisitCek = stripTime(new Date(tglVisit));
const tglNow = stripTime(tanggal);
//batas buat cek tanggal
const cekPesanTgl = () => {
   if (!idkunjungan) {
     if(!tglQuote2 || tglQuote2=="") {
        setPesanTanggal("Isi tanggal Quotation terlebih dahulu")
     } else if(tglQuoCek > tglNow) {
        setPesanTanggal("Ubah tanggal Quotation ke tanggal sekarang")         
     } else {
        setPesanTanggal("")      
     }
   } else {
     if(!tglQuote2 || tglQuote2=="") {
        setPesanTanggal("Isi tanggal Quotation terlebih dahulu")
     } else if (tglQuoCek < tglVisitCek) {
        setPesanTanggal("Ubah tanggal Quotation ke tanggal kunjungan")         
     } else if(tglQuoCek > tglNow) {
        setPesanTanggal("Ubah tanggal Quotation ke tanggal sekarang")         
     } else {
        setPesanTanggal("")      
     }
   }
}
const cekUpdate = async () => {
  cekPesanTgl()
   if (!idkunjungan) {
    if (!tglQuote2 || tglQuote2=="") {
         toast({
              variant: 'destructive',
              description: "Tanggal Quotation wajib diisi"
          })
          } else if(tglQuoCek > tglNow) {
              toast({
                  variant: 'destructive',
                  description: 'Tanggal Quotation tidak boleh tanggal masa depan'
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
          await updateQuotation(quoteCode2, new Date(tglQuote2).toLocaleDateString('sv-SE'), custCd2, namaPic2, jabatanPic2, noKontak2, kodeProyek2, note2, diskon2, ppn2)
          toast({
              variant: "default",
              description: "Report Quotation updated successfully"
          })
          setCount(prev => prev+1)
          berubah(count)
        //  setQuotationDetails([])
       //   setOkSimpan(true)
       //   cekAda(quoteCode)
      } catch (error) {
          toast({
              variant: 'destructive',
              description: "Cek koneksi internet anda atau "+ error
          })
      }
    }
   } else {
    if (!tglQuote2 || tglQuote2=="") {
         toast({
              variant: 'destructive',
              description: "Tanggal Quotation wajib diisi"
          })
    }  else if(tglQuoCek < tglVisitCek) {
              toast({
                  variant: 'destructive',
                  description: 'Tanggal Quotation tidak boleh sebelum tanggal kunjungan'
              })
          } else if(tglQuoCek > tglNow) {
              toast({
                  variant: 'destructive',
                  description: 'Tanggal Quotation tidak boleh tanggal masa depan'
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
          await updateQuotation(quoteCode2, new Date(tglQuote2).toLocaleDateString('sv-SE'), custCd2, namaPic2, jabatanPic2, noKontak2, kodeProyek2, note2, diskon2, ppn2)
          toast({
              variant: "default",
              description: "Report Quotation updated successfully"
          })
          setCount(prev => prev+1)
          berubah(count)
        //  setQuotationDetails([])
       //   setOkSimpan(true)
       //   cekAda(quoteCode)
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
            form.setValue("discount", discount)
            form.setValue("vat", vat)
            setQuoteCode2(quoteCode)
            setCustCd2(custCd)
            settglQuote2(tglQuote)
            setFullName2(fullName)
            setNamaPic2(namaPic)
            setJabatanPic2(jabatanPic)
            setNoKontak2(noKontak)
            setKodeProyek2(kodeProyek)
            setNote2(note)
            setDiskon2(discount)
            setPpn2(vat)
            setSelectedDate(tglQuote)
            }} className="w-full">
            <p className='text-sm text-center'>Edit</p>
          </Button>
        </DialogTrigger>
           <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>LAPORAN QUOTATION </DialogTitle>
            <DialogDescription>
              Pelaporan kunjungan stage Quotation 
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
                      }} namaProyek={namaProyek} dari={"quotation"} custCd={custCd2}/> 
                        <div className="ml-2">
                          <Project name={(val: any) => setName(val) } username={userName} />
                        </div>
                      </div>
                    </FormControl>
                    <FormMessage />
                </FormItem>
              )}
             />{" "}
            {pesanTanggal==""?(<FormLabel>Tanggal Quotation</FormLabel>):(<FormLabel className="text-red-500">Tanggal Quotation</FormLabel>)}
             <DatePicker className='w-full border border-black rounded-[5px] pl-4 p-2'
                       selected={selectedDate}
                       onChange={(date : any) => {
                       setSelectedDate(date)
                       settglQuote2(date)
                       setPesanTanggal("")
                     }}
                     dateFormat="dd-MM-yyyy"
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
             <FormField
              control={form.control}
              name="discount"
              render={() => (
                <FormItem>
                  <FormLabel>Diskon</FormLabel>
                  <FormControl>
                    <Input type="number" className="border-black" placeholder="Masukan Diskon" defaultValue={discount} onChange={(e : React.ChangeEvent<HTMLInputElement>) => {
                      const value = parseFloat(e.target.value);
                      form.setValue("discount", isNaN(value) ? 0 : value);
                      form.clearErrors("discount");
                      setDiskon2(value)
                    }} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />  
            <FormField
              control={form.control}
              name="vat"
              render={() => (
                <FormItem>
                  <FormLabel>PPN (%)</FormLabel>
                   <div className="border border-black rounded-[8px]">
                      <Select value= {String(ppn2)} onValueChange={(value: any) => {
                        setPpn2(value)
                        form.setValue("vat", Number(value))
                        form.clearErrors("vat")
                      }}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih PPN"/>
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                  <ScrollArea className="border-black h-[120px] w-[350px] rounded-md border p-4">
                    <SelectItem value="0">0</SelectItem>
                    <SelectItem value="10">10 %</SelectItem>
                    <SelectItem value="11">11 %</SelectItem>
                    </ScrollArea>
                  </SelectContent>   
                  </Select>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />         
          </div>   
          <DialogFooter>
            <DialogClose asChild>
              <Button onClick={() => {
                form.reset()
                }} className="border-black" variant="outline">Tutup</Button>
            </DialogClose>
            <Button onClick={cekUpdate} type="submit" className="mb-2">
              Update
            </Button>
            <EditQuoDet quoteCode={quoteCode} perubahan={(val: any) => setUbah(val)}/>
          </DialogFooter>
          </form>
        </Form> 
      </DialogContent>  
    </Dialog>
  )
}
