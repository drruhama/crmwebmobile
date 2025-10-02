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
import { PoSchema } from "../types"
import { ambilPoDetail2, ambilPoHead, ambilPoHead2 } from "../actions/auth_actions"
import { ambilPoDetail } from "../actions/auth_actions"
import { Combopyk } from "./proyek"
import { Combocustname } from "./combocustname"
import { Project } from "./project"
import { PoDet2 } from "./podet2"
import { EditPo } from "./editpo"
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

type Po = {
        namaPo: string | null,
        nomorPo: string,
        tglPo: any,
        payment: string,
        delivery: string | null,
        fullName: string | null,
        namaProyek: string | null,
        userName: string,
        namaPic: string | null,
        jabatanPic: string | null,
        noKontak: string | null,
        kodeProyek: string | null,
        idKunjungan: string | null,
        note: string | null,
        noSo: string | null,
        discount: number | null,
        vat: number | null,
        poCode: string
}

type PoDet = {
  noBrg: number;
  poCode: string;
  kodeBrg: string | any;
  namaBrg: string | any;
  qty: number | any ;
  harga: number | any ;
  remark: string | any;
};

export function Po2({berubahdata, poCode, idkunjungan, tglVisit, custCd, fullName, username}: any) {
const [isDialogOpen, setDialogOpen] = useState(false)
const [cekAda, setCekAda] = useState("")
const [pesanTanggal, setPesanTanggal] = useState("")
const [nilaiPPN, setNilaiPPN] = useState("0")
const [hitung, setHitung] = useState(1)
const [cekJalankan, setCekJalankan] = useState<Boolean>(false)
//const [fullname, setFullname] = useState(fullName)
const form = useForm<z.infer<typeof PoSchema>>({
    resolver: zodResolver(PoSchema),
    defaultValues: {
            userName: username,
            custCd: custCd,
            fullName: fullName,
            nomorPo: "",
            noSo: "",
            namaPic: "",
            jabatanPic: "Purchasing",
            noKontak: "",
            kodeProyek: "",
            idkunjungan: idkunjungan, 
            note: "",
            payment: "",
            delivery: "",
            discount: 0,
            vat: 0
    },
  })
  const tanggal = new Date()
  let ccd = form.getValues('custCd')
  const [tglPo, setTglPo] = useState(tanggal.toLocaleDateString())
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [nilaiJabatan, setNilaiJabatan] = useState("Purchasing");
  const [ambilPo, setAmbilPo] = useState<Po[]>([
    {
        namaPo: "",
        nomorPo: "",
        tglPo: new Date(),
        fullName: "",
        namaProyek: "",
        payment: "",
        delivery: "",
        userName: "",
        namaPic: "",
        jabatanPic: "",
        noKontak: "",
        kodeProyek: "",
        idKunjungan: "",
        note: "",
        noSo: "",
        discount: 0,
        vat: 0,
        poCode: ""
    }
  ])
  const [ambilPoDet, setAmbilPoDet] = useState<PoDet[]>([
    {   
        noBrg: 0,
        poCode: "",
        kodeBrg: "",
        namaBrg:  "",
        qty: 0,
        harga: 0,
        remark:""
    }
  ])
  const [name, setName] = useState("")
  //const [hide, setHide] = useState(false)
 // const [hitung, setHitung] = useState(0)
 // const [isOpenInqDet, setIsOpenInqDet] = useState(false)

  useEffect(() => {
      form.clearErrors()
    }, [name])
   
  useEffect(() => {
      const fetchData1 = async () => {
        try {
          const Po: Po[] = await ambilPoHead2(poCode)
          setAmbilPo(Po)
        } catch (err) {
          console.error("Gagal mengambil data Po:", err)
        }
      }
      const fetchData2 = async () => {
        try {
          const PoDet: PoDet[] = await ambilPoDetail2(poCode)
          setAmbilPoDet(PoDet)
        } catch (err) {
          console.error("Gagal mengambil data Po:", err)
        }
      }
    if (!poCode) {
        
      } else {
        if (cekJalankan === true) {  
      fetchData1()
      fetchData2()
      }
    }
  }, [cekAda])

  // 2. Define a submit handler.
  async function onSubmit(values: z.infer<typeof PoSchema>) {
    //setIsOpenInqDet(true)    
    if (!tglPo || tglPo =="" || tglPoCek > tglNow) {
      setDialogOpen(false)
    } else {
      setDialogOpen(true)
      setCekJalankan(true)
    }        
  }
     //buat cek tanggal 
function stripTime(date : Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}
const tglPoCek = stripTime(new Date(tglPo));
const tglNow = stripTime(tanggal);
//batas buat cek tanggal
   const cekPesanTgl = () => {
     if (!tglPo || tglPo =="") {
        setPesanTanggal("Isi tanggal PO terlebih dahulu")       
     } else if(tglPoCek > tglNow) {
        setPesanTanggal("Ubah tanggal PO ke tanggal sekarang")         
     } else {
        setPesanTanggal("")      
     }
   }
   const cekValidasi = () => {
    let custcd = form.getValues("custCd")
    let kdproyek = form.getValues("kodeProyek")
    let nomorpo = form.getValues("nomorPo")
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
          } else if(!nomorpo || nomorpo=="") {
              toast({
                  variant: 'destructive',
                  description: 'Isi nomor PO terlebih dahulu'
              })
            } 
            else if (!tglPo || tglPo =="") {
            toast({
                  variant: 'destructive',
                  description: 'Tanggal PO wajib diisi'
              })
          }  
            else if(tglPoCek > tglNow) {
              toast({
                  variant: 'destructive',
                  description: 'Tanggal PO tidak boleh tanggal masa depan'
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
        cekPesanTgl()
  }

      const fetchDataPoCode = async () => {
         const fetchData1 = async () => {
          console.log ('testing 1')
          try {
            const purchase: Po[] = await ambilPoHead2(poCode)
            setAmbilPo(purchase)
          } catch (err) {
            console.error("Gagal mengambil data po:", err)
          }
        }
        const fetchData2 = async () => {
          console.log ('testing 2')
          try {
            const purDet: PoDet[] = await ambilPoDetail2(poCode)
            setAmbilPoDet(purDet)
          } catch (err) {
            console.error("Gagal mengambil data po:", err)
          }
        }
         if (!poCode || poCode.length === 0) {
          setAmbilPo([])
          setAmbilPoDet([])
         } else {
          fetchData1()
          fetchData2()
         }        
      }

return (
  <Dialog>     
        <DialogTrigger asChild>
          <div role="button" onClick={() => {
            form.setValue("custCd", custCd)
            form.setValue("fullName", fullName)
            form.setValue("nomorPo", "")
            form.setValue("jabatanPic", "Purchasing")
            form.setValue("payment", "")
            form.setValue("delivery", "")
            form.setValue("custCd", custCd)
            form.setValue("userName", username)
            form.setValue("idkunjungan", idkunjungan)
            form.setValue("vat", 0)
            form.setValue("discount", 0)
            setCekJalankan(false)
            fetchDataPoCode()
            setNilaiPPN("0")
            setSelectedDate(tanggal)
            setTglPo(tanggal.toLocaleDateString())
            setPesanTanggal("")
            }} className="font-semibold bg-blue-500 w-full text-white px-4 py-2 rounded-full hover:bg-blue-600">
            <p className='text-sm text-center'>OK</p>
          </div>
        </DialogTrigger>
        {ambilPo.length === 0?(
           <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>LAPORAN PO</DialogTitle>
            <DialogDescription>
              Pelaporan kunjungan stage PO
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
                      dari={"po"} custCd={ccd}/> 
                        <div className="ml-2">
                          <Project name={(val: any) => setName(val) } username={username} />
                        </div>
                      </div>
                    </FormControl>
                    <FormMessage />
                </FormItem>
              )}
             />{" "}
            
            <FormField
              control={form.control}
              name="nomorPo"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nomor PO</FormLabel>
                  <FormControl>
                    <Input className="border-black" placeholder="Masukan nomor PO" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />{" "}
           {pesanTanggal==""?(<FormLabel>Tanggal PO</FormLabel>):(<FormLabel className="text-red-500">Tanggal PO</FormLabel>)}
              <DatePicker className='w-full border border-black rounded-[5px] pl-4 p-2'
                                                selected={selectedDate}
                                                onChange={(date : any) => {
                                                setSelectedDate(date)
                                                setTglPo(date)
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
              name="payment"
              render={() => (
                <FormItem>
                  <FormLabel>Jenis Pembayaran</FormLabel>
                   <div className="border border-black rounded-[8px]">
                      <Select value= {form.getValues("payment")} onValueChange={(value: any) => {
                        //setNilaiPPN(value)
                        form.setValue("payment", value)
                        form.clearErrors("payment")
                      }}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih Jenis Pembayaran"/>
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                  <ScrollArea className="border-black h-[160px] w-[350px] rounded-md border p-4">
                    <SelectItem value="Kredit">Kredit</SelectItem>
                    <SelectItem value="Tempo 30 Hari">Tempo 30 Hari</SelectItem>
                    <SelectItem value="Cash">Cash</SelectItem>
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
              name="delivery"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Pengiriman</FormLabel>
                  <FormControl>
                    <Input className="border-black" placeholder="Masukan metode kirim barang" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />{" "}  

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
              name="noSo"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>No SO</FormLabel>
                  <FormControl>
                    <Input className="border-black" placeholder="Masukan No SO" {...field} />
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
                    <Input type="number" className="border-black" placeholder="Masukan diskon" onChange={(e : React.ChangeEvent<HTMLInputElement>) => {
                                          const value = parseFloat(e.target.value);
                                          form.setValue("discount", isNaN(value) ? 0 : value);
                                          form.clearErrors("discount");
                                         // setDiskon2(value)
                                        }}/>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />{" "}  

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
            />{" "}       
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
            <PoDet2 cekAda={(val: any) => setCekAda(val) } open={isDialogOpen} setOpen={setDialogOpen} nomorPo={form.getValues("nomorPo")} poCode={poCode} tglPo={tglPo} noSo={form.getValues("noSo")} payment={form.getValues("payment")} delivery={form.getValues("delivery")} discount={form.getValues("discount")} vat={form.getValues("vat")} idkunjungan={idkunjungan} username={username} custCd={form.getValues("custCd")} fullName={form.getValues("fullName")} namaPic={form.getValues("namaPic")} jabatanPic={form.getValues("jabatanPic")} noKontak={form.getValues("noKontak")} kodeProyek={form.getValues("kodeProyek")} note={form.getValues("note")}/>
          </DialogFooter>
          </form>
        </Form> 
      </DialogContent> 
        ):(
           <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>PO</DialogTitle>
            <DialogDescription>
              PO Report 
            </DialogDescription>
          </DialogHeader>
          <div className="h-[300px] overflow-y-auto">
         {ambilPo.map((Po: any, index) => (
          <div key={Po.poCode} className="text-sm mb-2 border-b border-black">
            <div className="border m-1 p-1 border-black rounded-md">
            <p>ID Po: {Po.namaPo}</p>
            <p>Nomor Po: {Po.nomorPo}</p>
            <p>Tanggal Po: {new Date(Po.tglPo).toLocaleDateString('en-GB')}</p>
            <p>Nama Proyek Stage: {Po.namaProyek}</p>
            <p>Nama Customer: {Po.fullName}</p>
            <p>Nama PIC: {Po.namaPic}</p>
            <p>Jabatan: {Po.jabatanPic}</p>
            <p>No. HP/ Telephone: {Po.noKontak}</p>
            <p>Payment: {Po.payment}</p>
            <p>Delivery: {Po.delivery}</p>
            <p>Note: {Po.note}</p>
            <p>No SO: {Po.noSo}</p>
            <p>Discount: {Po.discount}</p>
            <p>PPN : {Po.vat}</p>
            <p>Total : {Po.total}</p>           
            </div>
            <div className="border m-1 p-1 border-black rounded-md">
              {ambilPoDet.map((det:any, index) => (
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
              <EditPo berubah={(val: any) => setCekAda(val)} tglVisit={tglVisit} userName={Po.userName} poCode={Po.poCode} tglPo={Po.tglPo} custCd={Po.custCd} fullName={Po.fullName} namaPic={Po.namaPic} jabatanPic={Po.jabatanPic} noKontak={Po.noKontak} kodeProyek={Po.kodeProyek} note={Po.note} discount={Po.discount} vat={Po.vat} namaProyek={Po.namaProyek} idkunjungan={Po.idKunjungan} nomorPo={Po.nomorPo} payment={Po.payment} delivery={Po.delivery} noSo={Po.noSo}/>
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
