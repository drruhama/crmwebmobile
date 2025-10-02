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
import { ambilInquiryHead2 } from "../actions/auth_actions"
import { ambilInquiryDetail2 } from "../actions/auth_actions"
import { Combopyk } from "./proyek"
import { Combocustname } from "./combocustname"
import { Project } from "./project"
import { InqDet } from "./inquirydet"
import { EditInq } from "./editinq"
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { InqDet2 } from "./inquirydet2"
import { Combocustname2 } from "./combocustname2"

type Inquiry = {
        namaInq: string | null,
        tglInq: Date | string,
        fullName: string | null,
        namaProyek: string | null,
        userName: string,
        namaPic: string | null,
        jabatanPic: string | null,
        noKontak: string | null,
        kodeProyek: string | null,
        idKunjungan: string | null,
        note: string | null,
        inqCode: string
}

type InquiryDet = {
  noBrg: number;
  inqCode: string;
  kodeBrg: string | any;
  namaBrg: string | any;
  qty: number | any ;
  remark: string | any;
};

export function Inquiry2({berubah, inqCode, idkunjungan, tglVisit, custCd, fullName, username}: any) {
const [isDialogOpen, setDialogOpen] = useState(false)
const [cekAda, setCekAda] = useState("")
const [selectedDate, setSelectedDate] = useState(new Date());
const [pesanTanggal, setPesanTanggal] = useState("")
const tanggal = new Date()
const [tglInq, setTglInq] = useState(tanggal.toLocaleDateString())
const [hitung, setHitung] = useState(1)
const [cekJalankan, setCekJalankan] = useState<Boolean>(false)
//const [fullname, setFullname] = useState(fullName)
const form = useForm<z.infer<typeof InquirySchema>>({
    resolver: zodResolver(InquirySchema),
    defaultValues: {
            userName: username,
            custCd: custCd,
            fullName: fullName,
            namaPic: "",
            jabatanPic: "Purchasing",
            noKontak: "",
            kodeProyek: "",
            idkunjungan: "",
            note: ""
    },
  })
  let ccd = form.getValues('custCd')
  const [nilaiJabatan, setNilaiJabatan] = useState("Purchasing");
  const [ambilInquiry, setAmbilInquiry] = useState<Inquiry[]>([
    {
        namaInq: "",
        tglInq: new Date(),
        fullName: "",
        namaProyek: "",
        userName: "",
        namaPic: "",
        jabatanPic: "",
        noKontak: "",
        kodeProyek: "",
        idKunjungan: "",
        note: "",
        inqCode: ""
    }
  ])
  const [ambilInquiryDet, setAmbilInquiryDet] = useState<InquiryDet[]>([
    {   
        noBrg: 0,
        inqCode: "",
        kodeBrg: "",
        namaBrg:  "",
        qty: 0,
        remark:""
    }
  ])
  const [name, setName] = useState("")
  //buat cek tanggal 
function stripTime(date : Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}
const tglInqCek = stripTime(new Date(tglInq));
const tglVisitCek = stripTime(new Date(tglVisit));
const tglNow = stripTime(tanggal);
//batas buat cek tanggal
  const cekValidasi = () => {
    let custcd = form.getValues("custCd")
    let kdproyek = form.getValues("kodeProyek")
    let namapic = form.getValues("namaPic")
    let nokontak = form.getValues("noKontak")
     if (!custcd || custcd.length === 0) {
       toast({
                  variant: 'destructive',
                  description: 'Isi nama customer terlebih dahulu'
              })
     } else if (kdproyek.length < 3) {
              toast({
                  variant: 'destructive',
                  description: 'Isi nama proyek untuk rute stage dulu'
              })
          } else if(!tglInq || tglInq=="") {
              toast({
                  variant: 'destructive',
                  description: 'Tanggal Inquiry wajib diisi'
              }) 
          } else if(tglInqCek > tglNow) {
              toast({
                  variant: 'destructive',
                  description: 'Tanggal Inquiry tidak boleh tanggal masa depan'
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
          if (!tglInq || tglInq =="") {
            setPesanTanggal("Isi tanggal Inquiry terlebih dahulu")
          } else if (tglInqCek > tglNow) {
            setPesanTanggal("Ganti tanggal Inquiry ke tanggal sekarang")
          }  else {
            setPesanTanggal("")      
          }
  }

  useEffect(() => {
      form.clearErrors()
    }, [name])
   
  useEffect(() => {
      const fetchData1 = async () => {
        console.log ('testing 1')
        try {
          const inquiry: Inquiry[] = await ambilInquiryHead2(inqCode)
          setAmbilInquiry(inquiry)
        } catch (err) {
          console.error("Gagal mengambil data inquiry:", err)
        }
      }
      const fetchData2 = async () => {
        console.log ('testing 2')
        try {
          const inquiryDet: InquiryDet[] = await ambilInquiryDetail2(inqCode)
          setAmbilInquiryDet(inquiryDet)
        } catch (err) {
          console.error("Gagal mengambil data inquiry:", err)
        }
      }
      if (!inqCode) {
        
      } else {
        if (cekJalankan === true) {
         berubah(hitung)
         setHitung(prev => prev+1)
         fetchData1()
         fetchData2()
        }
      }
    }, [cekAda])

    const fetchDataInqCode = async () => {
       const fetchData1 = async () => {
        console.log ('testing 1')
        try {
          const inquiry: Inquiry[] = await ambilInquiryHead2(inqCode)
          setAmbilInquiry(inquiry)
        } catch (err) {
          console.error("Gagal mengambil data inquiry:", err)
        }
      }
      const fetchData2 = async () => {
        console.log ('testing 2')
        try {
          const inquiryDet: InquiryDet[] = await ambilInquiryDetail2(inqCode)
          setAmbilInquiryDet(inquiryDet)
        } catch (err) {
          console.error("Gagal mengambil data inquiry:", err)
        }
      }
       if (!inqCode || inqCode.length === 0) {
        setAmbilInquiry([])
        setAmbilInquiryDet([])
       } else {
        fetchData1()
        fetchData2()
       }        
    }

  // 2. Define a submit handler.
  async function onSubmit(values: z.infer<typeof InquirySchema>) {
    //setIsOpenInqDet(true)
    if (!tglInq || tglInq =="" || new Date (tglInq) > tglNow) {
      setDialogOpen(false)
    } else {
      setDialogOpen(true)
      setCekJalankan(true)
    }
  }
 
return (
  <Dialog>     
        <DialogTrigger asChild>
          <div role="button" onClick={() => {
            form.setValue("custCd", custCd)
            form.setValue("fullName", fullName)
            form.setValue("jabatanPic", "Purchasing")
            form.setValue("userName", username)
            form.setValue("idkunjungan", idkunjungan)   
            setCekJalankan(false)
            fetchDataInqCode()
            }} className="font-semibold bg-blue-500 w-full text-white px-4 py-2 rounded-full hover:bg-blue-600">
            <p className='text-sm text-center'>Open</p>
          </div>
        </DialogTrigger>
        {ambilInquiry.length === 0?(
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
                    
                    <div className="text-sm">
                    <Combocustname2 custId={(val: any) => {
               //     setCustCode(val)
                    form.setValue("custCd", val)
                    form.clearErrors("custCd")
                    setName(val)
                    }} fullname={(name: string) => form.setValue("fullName", name)} username={username} val={fullName} tujuan={() => null} lat={() => null} long={() => null}/>
                    </div>  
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
                      <Combopyk update={name} username={username} kodeProyek={(kdpyk: any) => {
                        //setKodePyk(kdpyk)
                        form.setValue("kodeProyek", kdpyk)
                        form.clearErrors("kodeProyek")
                      }} dari={"inquiry"} custCd={ccd}/> 
                        <div className="ml-2">
                          <Project name={(val: any) => setName(val) } username={username} />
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
                        setTglInq(date)
                        setPesanTanggal("")
                      }}
                      dateFormat="dd-MM-yyyy"
                  />
                {pesanTanggal==""?null:<p className="text-red-500">{pesanTanggal}</p>}
            
            <FormField
              control={form.control}
              name="namaPic"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Bertemu dengan siapa (Nama)</FormLabel>
                  <FormControl>
                    <Input className="border-black" placeholder="Masukan nama PIC" {...field} />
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
                  <Select value= {nilaiJabatan} onValueChange={(value: any) => {
                     setNilaiJabatan(value)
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
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nomor Kontak</FormLabel>
                  <FormControl>
                    <Input className="border-black" placeholder="Masukan No Kontak" {...field} />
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
                    <Input className="border-black" placeholder="Masukan Catatan Khusus" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />        
          </div>   
          <DialogFooter>
            <DialogClose asChild>
              <Button onClick={() => {
                form.reset()
                berubah(hitung)
                setHitung(prev => prev+1) 
              }} className="border-black" variant="outline">Tutup</Button>
            </DialogClose>
            <Button onClick={cekValidasi} type="submit" className="mb-2">
              Produk
            </Button>
            <InqDet2 cekAda={(val: any) => setCekAda(val) } open={isDialogOpen} setOpen={setDialogOpen} idkunjungan={idkunjungan} inquiryCode={inqCode} tglInq={tglInq} username={username} custCd={form.getValues("custCd")} fullName={form.getValues("fullName")} namaPic={form.getValues("namaPic")} jabatanPic={form.getValues("jabatanPic")} noKontak={form.getValues("noKontak")} kodeProyek={form.getValues("kodeProyek")} note={form.getValues("note")}/>
          </DialogFooter>
          </form>
        </Form> 
      </DialogContent> 
        ):(
           <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>INQUIRY</DialogTitle>
            <DialogDescription>
              Inquiry Report 
            </DialogDescription>
          </DialogHeader>
          <div className="h-[300px] overflow-y-auto">
         {ambilInquiry.map((inquiry: any, index) => (
          <div key={inquiry.inqCode} className="text-sm mb-2 border-b border-black">
            <div className="border m-1 p-1 border-black rounded-md">
            <p>ID Inquiry: {inquiry.namaInq}</p>
            <p>Nama Customer: {inquiry.fullName}</p>
            <p>Nama Proyek Stage: {inquiry.namaProyek}</p>
            <p>Tanggal Inquiry: {new Date(inquiry.tglInq).toLocaleDateString('en-GB')}</p>
            <p>Nama PIC: {inquiry.namaPic}</p>
            <p>Jabatan: {inquiry.jabatanPic}</p>
            <p>No. HP/ Telephone: {inquiry.noKontak}</p>
            <p>Note: {inquiry.note}</p>
            </div>
            <div className="border m-1 p-1 border-black rounded-md">
              {ambilInquiryDet.map((det:any, index) => (
              <div key={det.noBrg}>
                <div className="border-b m-1 p-1 border-black ">
                  <p>{index+1}. Kode Barang: {det.kodeBrg}</p>
                  <p>Nama Barang: {det.namaBrg}</p>
                  <p>Quantity: {det.qty}</p>
                  <p>Remark: {det.remark}</p>
                </div>
              </div>
              ))}
            </div>
            <div onClick={() => setCekJalankan(true)} className="mb-1">
            <EditInq berubah={(val: any) => setCekAda(val)} tglVisit={tglVisit} userName={inquiry.userName} inqCode={inquiry.inqCode} tglInq={inquiry.tglInq} custCd={inquiry.custCd} fullName={inquiry.fullName} namaPic={inquiry.namaPic} jabatanPic={inquiry.jabatanPic} noKontak={inquiry.noKontak} kodeProyek={inquiry.kodeProyek} note={inquiry.note} namaProyek={inquiry.namaProyek} idkunjungan={inquiry.idKunjungan}/>
            </div>  
          </div>
         ))}
         </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button onClick={() => {
                form.reset()
                berubah(hitung)
                setHitung(prev => prev+1)
              }} className="border-black" variant="outline">Tutup</Button>
            </DialogClose>
          </DialogFooter>
      </DialogContent> 
        )}    
    </Dialog>
  )
}
