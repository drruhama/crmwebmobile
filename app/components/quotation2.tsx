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
import { ambilQuotationDetail2, ambilQuotationHead, ambilQuotationHead2 } from "../actions/auth_actions"
import { ambilQuotationDetail } from "../actions/auth_actions"
import { Combopyk } from "./proyek"
import { Combocustname } from "./combocustname"
import { Project } from "./project"
import { QuoDet2 } from "./quotationdet2"
import { EditQuo } from "./editquo"
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';


type Quotation = {
        namaQuo: string | null,
        tglQuote: Date | string,
        fullName: string | null,
        namaProyek: string | null,
        userName: string,
        namaPic: string | null,
        jabatanPic: string | null,
        noKontak: string | null,
        kodeProyek: string | null,
        idKunjungan: string | null,
        note: string | null,
        discount: number | null,
        vat: number | null,
        quoteCode: string
}

type QuotationDet = {
  noBrg: number;
  quoteCode: string;
  kodeBrg: string | any;
  namaBrg: string | any;
  qty: number | any ;
  harga: number | any ;
  remark: string | any;
};

export function Quotation2({berubahdata, quoteCode, idkunjungan, tglVisit, custCd, fullName, username}: any) {
const [isDialogOpen, setDialogOpen] = useState(false)
const [cekAda, setCekAda] = useState("")
const [selectedDate, setSelectedDate] = useState(new Date());
const [pesanTanggal, setPesanTanggal] = useState("")
const [nilaiPPN, setNilaiPPN] = useState("0")
const [hitung, setHitung] = useState(1)
const [cekJalankan, setCekJalankan] = useState<Boolean>(false)
//const [fullname, setFullname] = useState(fullName)
const form = useForm<z.infer<typeof QuotationSchema>>({
    resolver: zodResolver(QuotationSchema),
    defaultValues: {
            userName: username,
            custCd: custCd,
            fullName: fullName,
            namaPic: "",
            jabatanPic: "Purchasing",
            noKontak: "",
            kodeProyek: "",
            idkunjungan: idkunjungan, 
            note: "",
            discount: 0,
            vat: 0
    },
  })
  let ccd = form.getValues('custCd')
  const tanggal = new Date()
  const [tglQuote, setTglQuote] = useState(tanggal.toLocaleDateString())
  const [nilaiJabatan, setNilaiJabatan] = useState("Purchasing");
  const [ambilQuotation, setAmbilQuotation] = useState<Quotation[]>([
    {
        namaQuo: "",
        tglQuote: "",
        fullName: "",
        namaProyek: "",
        userName: "",
        namaPic: "",
        jabatanPic: "",
        noKontak: "",
        kodeProyek: "",
        idKunjungan: "",
        note: "",
        discount: 0,
        vat: 0,
        quoteCode: ""
    }
  ])
  const [ambilQuotationDet, setAmbilQuotationDet] = useState<QuotationDet[]>([
    {   
        noBrg: 0,
        quoteCode: "",
        kodeBrg: "",
        namaBrg:  "",
        qty: 0,
        harga: 0,
        remark:""
    }
  ])
  const [name, setName] = useState("")
    //buat cek tanggal 
function stripTime(date : Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}
const tglQuoCek = stripTime(new Date(tglQuote));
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
         } else if(kdproyek.length < 3) {
              toast({
                  variant: 'destructive',
                  description: 'Isi nama proyek untuk rute stage dulu'
              })
          } else if(!tglQuote || tglQuote=="") {
              toast({
                  variant: 'destructive',
                  description: 'Tanggal Quotation wajib diisi'
              })
          } else if(tglQuoCek > tglNow) {
              toast({
                  variant: 'destructive',
                  description: 'Tanggal Quotation tidak boleh tanggal masa depan'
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
          if (!tglQuote || tglQuote =="") {
            setPesanTanggal("Isi tanggal Quote terlebih dahulu")
          }
           else if(tglQuoCek > tglNow) {
            setPesanTanggal("Ubah tanggal Quote ke tanggal sekarang")         
              } else {
            setPesanTanggal("")      
          }
  }
  useEffect(() => {
      form.clearErrors()
    }, [name])
   
  useEffect(() => {
      const fetchData1 = async () => {
        try {
          const quotation: Quotation[] = await ambilQuotationHead2(quoteCode)
          setAmbilQuotation(quotation)
        } catch (err) {
          console.error("Gagal mengambil data quotation:", err)
        }
      }
      const fetchData2 = async () => {
        try {
          const quotationDet: QuotationDet[] = await ambilQuotationDetail2(quoteCode)
          setAmbilQuotationDet(quotationDet)
        } catch (err) {
          console.error("Gagal mengambil data quotation:", err)
        }
      }
      if (!quoteCode) {
        
      } else {
        if (cekJalankan === true) {
        // if (typeof berubahdata === "function") { 
         berubahdata(hitung)
         setHitung(prev => prev+1)
       //  }
         fetchData1()
         fetchData2()
        }
      }
    }, [cekAda])

  
      const fetchDataQuoteCode = async () => {
         const fetchData1 = async () => {
          console.log ('testing 1')
          try {
            const quotation: Quotation[] = await ambilQuotationHead2(quoteCode)
            setAmbilQuotation(quotation)
          } catch (err) {
            console.error("Gagal mengambil data quotation:", err)
          }
        }
        const fetchData2 = async () => {
          console.log ('testing 2')
          try {
            const quoteDet: QuotationDet[] = await ambilQuotationDetail2(quoteCode)
            setAmbilQuotationDet(quoteDet)
          } catch (err) {
            console.error("Gagal mengambil data quote:", err)
          }
        }
         if (!quoteCode || quoteCode.length === 0) {
          setAmbilQuotation([])
          setAmbilQuotationDet([])
         } else {
          fetchData1()
          fetchData2()
         }        
      }

  // 2. Define a submit handler.
  async function onSubmit(values: z.infer<typeof QuotationSchema>) {
    //setIsOpenInqDet(true)   
    if (!tglQuote || tglQuote =="" ||  new Date(tglQuote) > tanggal) {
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
            form.setValue("vat", 0)
            form.setValue("discount", 0)
            setCekJalankan(false)
            fetchDataQuoteCode()
            setNilaiPPN("0")
            setSelectedDate(tanggal)
            setTglQuote(tanggal.toLocaleDateString())
            setPesanTanggal("")
            }} className="font-semibold bg-blue-500 w-full text-white px-4 py-2 rounded-full hover:bg-blue-600">
            <p className='text-sm text-center'>OK</p>
          </div>
        </DialogTrigger>
        {ambilQuotation.length === 0?(
           <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>LAPORAN QUOTATION</DialogTitle>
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
                    {!idkunjungan?(<div className="text-sm">
                    <Combocustname custId={(val: any) => {
               //     setCustCode(val)
                    form.setValue("custCd", val)
                    form.clearErrors("custCd")
                    setName(val)
                    }} fullname={(name: string) => form.setValue("fullName", name)} username={username} val={fullName} tujuan={() => null} lat={() => null} long={() => null}/>
                    </div>):(<div className="border border-black w-full rounded-md p-2"><p>{fullName}</p></div>)}     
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
                   //     setKodePyk(kdpyk)
                        form.setValue("kodeProyek", kdpyk)
                        form.clearErrors("kodeProyek")
                      }}
                      dari={"quotation"} custCd={ccd}/> 
                        <div className="ml-2">
                          <Project name={(val: any) => setName(val) } username={username} />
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
                                    setTglQuote(date)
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
                  <FormLabel>Nomor Kontak (Telp/Hp)</FormLabel>
                  <FormControl>
                    <Input className="border-black" placeholder="Masukan No Kontak hp/ telp" {...field} />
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
            <FormField
              control={form.control}
              name="discount"
              render={() => (
                <FormItem>
                  <FormLabel>Diskon</FormLabel>
                  <FormControl>
                     <Input type="number" className="border-black" placeholder="Masukan Diskon" onChange={(e : React.ChangeEvent<HTMLInputElement>) => {
                                          const value = parseFloat(e.target.value);
                                          form.setValue("discount", isNaN(value) ? 0 : value);
                                          form.clearErrors("discount");
                                         // setDiskon2(value)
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
                      <Select value= {nilaiPPN} onValueChange={(value: any) => {
                        setNilaiPPN(value)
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
                berubahdata(hitung)
                setHitung(prev => prev+1)
                }} className="border-black" variant="outline">Tutup</Button>
            </DialogClose>
            <Button onClick={cekValidasi} type="submit" className="mb-2">
              Produk
            </Button>
            <QuoDet2 cekAda={(val: any) => setCekAda(val) } open={isDialogOpen} setOpen={setDialogOpen} idkunjungan={idkunjungan} username={username} quoteCode={quoteCode} tglQuote={tglQuote} custCd={form.getValues("custCd")} fullName={form.getValues("fullName")} namaPic={form.getValues("namaPic")} jabatanPic={form.getValues("jabatanPic")} noKontak={form.getValues("noKontak")} kodeProyek={form.getValues("kodeProyek")} note={form.getValues("note")}  discount={form.getValues("discount")}  vat={form.getValues("vat")}/>
          </DialogFooter>
          </form>
        </Form> 
      </DialogContent> 
        ):(
           <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>QUOTATION</DialogTitle>
            <DialogDescription>
              Quotation Report 
            </DialogDescription>
          </DialogHeader>
          <div className="h-[300px] overflow-y-auto">
         {ambilQuotation.map((quotation: any, index) => (
          <div key={quotation.quoteCode} className="text-sm mb-2 border-b border-black">
            <div className="border m-1 p-1 border-black rounded-md">
            <p>ID Quotation: {quotation.namaQuo}</p>
            <p>Nama Customer: {quotation.fullName}</p>
            <p>Nama Proyek Stage: {quotation.namaProyek}</p>
            <p>Tanggal Quotation: {new Date(quotation.tglQuote).toLocaleDateString('en-GB')}</p>
            <p>Nama PIC: {quotation.namaPic}</p>
            <p>Jabatan: {quotation.jabatanPic}</p>
            <p>No. HP/ Telephone: {quotation.noKontak}</p>
            <p>Note: {quotation.note}</p>
            <p>Diskon: {quotation.discount}</p>
            <p>PPN: {quotation.vat}</p>
            <p>Total: {quotation.total}</p>
            </div>
            <div className="border m-1 p-1 border-black rounded-md">
              {ambilQuotationDet.map((det:any, index) => (
              <div key={det.noBrg}>
                <div className="border-b m-1 p-1 border-black ">
                  <p>{index+1}. Kode Barang: {det.kodeBrg}</p>
                  <p>Nama Barang: {det.namaBrg}</p>
                  <p>Quantity: {det.qty}</p>
                  <p>Harga: {det.harga}</p>
                  <p>Remark: {det.remark}</p>
                </div>
              </div>
              ))}
            </div>
            <div onClick={() => setCekJalankan(true)} className="mb-1">
             <EditQuo berubah={(val: any) => setCekAda(val)} tglVisit={tglVisit} userName={quotation.userName} quoteCode={quotation.quoteCode} tglQuote={quotation.tglQuote} custCd={quotation.custCd} fullName={quotation.fullName} namaPic={quotation.namaPic} jabatanPic={quotation.jabatanPic} noKontak={quotation.noKontak} kodeProyek={quotation.kodeProyek} note={quotation.note} discount={quotation.discount} vat={quotation.vat} namaProyek={quotation.namaProyek} idkunjungan={quotation.idKunjungan}/>
            </div>  
          </div>
         ))}
         </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button onClick={() => {
                form.reset()
                 berubahdata(hitung)
                 setHitung(prev => prev+1)
                }} className="border-black" variant="outline">Tutup</Button>
            </DialogClose>
          </DialogFooter>
      </DialogContent> 
        )}    
    </Dialog>
  )
}
