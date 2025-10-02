"use client"

import { ScrollArea } from "@/components/ui/scroll-area"
import { any, string, undefined, z } from "zod"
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
import { updatePo } from "../actions/auth_actions"
import { Combopyk } from "./proyek"
import { Combocustname } from "./combocustname"
import { Project } from "./project"
import { EditPoDet} from "./editpodet"
import { Combopyk2 } from "./proyek2"
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

type Po = {
        poCode: string,
        nomorPo: string | any,
        tglPo: string | any,
        userName: string,
        custCd: string,
        fullName: string | any,
        namaPic: string,
        jabatanPic: any,
        noKontak: string,
        kodeProyek: string | any,
        note: string | any,
        payment: string | any,
        delivery: string | any,
        noSo: string | any,
        discount: any,
        vat: any,
        namaProyek: string | any
        idkunjungan: string
        berubah: any
        tglVisit: any
}

export function EditPo({berubah, tglVisit, userName, poCode, tglPo, custCd, fullName, namaPic, jabatanPic, noKontak, kodeProyek, note, discount, vat, namaProyek, idkunjungan, nomorPo, payment, delivery, noSo}: Po) {
//const [isDialogOpen2, setDialogOpen2] = useState(false)
const [custCd2, setCustCd2] = useState(custCd)
const [nomorPo2, setNomorPo2] = useState(nomorPo)
const [noSo2, setNoSo2] = useState(noSo)
const [payment2, setPayment2] = useState(payment)
const [delivery2, setDelivery2] = useState(delivery)
const [tglPo2, settglPo2] = useState(tglPo)
const [fullName2, setFullName2] = useState(fullName)
const [namaPic2, setNamaPic2] = useState(namaPic)
const [jabatanPic2, setJabatanPic2] = useState(jabatanPic)
const [noKontak2, setNoKontak2] = useState(noKontak)
const [kodeProyek2, setKodeProyek2] = useState(kodeProyek)
const [note2, setNote2] = useState(note)
const [diskon2, setDiskon2] = useState(discount)
const [ppn2, setPpn2] = useState(vat)
const [count, setCount] = useState(1);
const [selectedDate, setSelectedDate] = useState(new Date()); 
const tanggal = new Date()
const [pesanTanggal, setPesanTanggal] = useState("")
const form = useForm<z.infer<typeof PoSchema>>({
    resolver: zodResolver(PoSchema),
    defaultValues: {
            custCd: custCd,
            nomorPo: nomorPo,
            namaPic: namaPic,
            jabatanPic: jabatanPic,
            noKontak: noKontak,
            kodeProyek: kodeProyek,
            note: note,
            noSo: noSo,
            payment: payment,
            delivery: delivery,
            userName: userName,
            idkunjungan: idkunjungan,
            fullName: fullName,
            discount: discount,
            vat: vat
    },
  })
 
  //const [nilaiJabatan, setNilaiJabatan] = useState(jabatanPic);
  //const [ambilPo, setAmbilPo] = useState<Po[]>([])
  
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
  async function onSubmit(values: z.infer<typeof PoSchema>) {
    //setIsOpenInqDet(true)   
  }
  //buat cek tanggal 
function stripTime(date : Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}
const tglPoCek = stripTime(new Date(tglPo2));
const tglVisitCek = stripTime(new Date(tglVisit));
const tglNow = stripTime(tanggal);
//batas buat cek tanggal
const cekPesanTgl = () => {
  if (!idkunjungan) {
    if(!tglPo2 || tglPo2=="") {
        setPesanTanggal ("Isi tanggal PO terlebih dahulu")      
              } else if (tglPoCek > tglNow) {
        setPesanTanggal("Ubah tanggal PO ke tanggal sekarang")         
              } else {
        setPesanTanggal ("")      
          }
   } else {
    if(!tglPo2 || tglPo2=="") {
        setPesanTanggal ("Isi tanggal PO terlebih dahulu")
     } else if (tglPoCek < tglVisitCek ) {
        setPesanTanggal ("Ubah tanggal PO ke tanggal kunjungan")         
              } else if(tglPoCek > tglNow) {
        setPesanTanggal ("Ubah tanggal PO ke tanggal sekarang")         
              } else {
        setPesanTanggal ("")      
          }
  }  
}
const cekUpdate = async () => {
     cekPesanTgl()
   if (!idkunjungan) {   
    if (!nomorPo2) {
         toast({
              variant: 'destructive',
              description: "Nomor PO wajib diisi"
          })
    } else if (!tglPo2 || tglPo2=="") {
         toast({
              variant: 'destructive',
              description: "Tanggal PO wajib diisi"
          })
    } else if(tglPoCek > tglNow) {
         toast({
               variant: 'destructive',
               description: 'Tanggal PO tidak boleh tanggal masa depan'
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
          await updatePo(poCode, nomorPo2, noSo2, payment2, delivery2, new Date (tglPo2).toLocaleDateString('sv-SE'), custCd2, namaPic2, jabatanPic2, noKontak2, kodeProyek2, note2, diskon2, ppn2)
          toast({
              variant: "default",
              description: "Report Po updated successfully"
          })
          setCount(prev => prev+1)
          berubah(count)
      } catch (error) {
          toast({
              variant: 'destructive',
              description: "Cek koneksi internet anda atau "+ error
          })
      }
    } 
  } else {
     if (!nomorPo2) {
         toast({
              variant: 'destructive',
              description: "Nomor PO wajib diisi"
          })
    } else if (!tglPo2 || tglPo2=="") {
         toast({
              variant: 'destructive',
              description: "Tanggal PO wajib diisi"
          })
    }  else if(tglPoCek < tglVisitCek) {
              toast({
                  variant: 'destructive',
                  description: 'Tanggal PO tidak boleh sebelum tanggal kunjungan'
              })
          } else if(tglPoCek > tglNow) {
              toast({
                  variant: 'destructive',
                  description: 'Tanggal PO tidak boleh tanggal masa depan'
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
          await updatePo(poCode, nomorPo2, noSo2, payment2, delivery2, new Date (tglPo2).toLocaleDateString('sv-SE'), custCd2, namaPic2, jabatanPic2, noKontak2, kodeProyek2, note2, diskon2, ppn2)
          toast({
              variant: "default",
              description: "Report Po updated successfully"
          })
          setCount(prev => prev+1)
          berubah(count)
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
            form.setValue("nomorPo", nomorPo)
            form.setValue("noSo", noSo)
            form.setValue("payment", payment)
            form.setValue("delivery", delivery)
            form.setValue("vat", vat)
            form.setValue("discount", discount)
            form.setValue("namaPic", namaPic)
            form.setValue("jabatanPic", jabatanPic)
            form.setValue("noKontak", noKontak)
            form.setValue("kodeProyek", kodeProyek)
            form.setValue("note", note)
            setCustCd2(custCd)
            setNomorPo2(nomorPo)
            setNoSo2(noSo)
            setPayment2(payment)
            setDelivery2(delivery)
            setDiskon2(discount)
            setPpn2(vat)
            settglPo2(tglPo)
            setFullName2(fullName)
            setNamaPic2(namaPic)
            setJabatanPic2(jabatanPic)
            setNoKontak2(noKontak)
            setKodeProyek2(kodeProyek)
            setNote2(note)
            setSelectedDate(tglPo)
            setPesanTanggal("")   
            }} className="w-full">
            <p className='text-sm text-center'>Edit</p>
          </Button>
        </DialogTrigger>
           <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>LAPORAN PO</DialogTitle>
            <DialogDescription>
              Pelaporan kunjungan stage Po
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
                      }} namaProyek={namaProyek} dari={"po"} custCd={custCd2}/> 
                        <div className="ml-2">
                          <Project name={(val: any) => setName(val) } username={userName} />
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
              render={() => (
                <FormItem>
                  <FormLabel>Nomor PO</FormLabel>
                  <FormControl>
                    <Input className="border-black" placeholder="Masukan nomor PO" defaultValue={nomorPo} onChange={(e : React.ChangeEvent<HTMLInputElement>) => {
                            form.setValue("nomorPo", e.target.value)
                            form.clearErrors("nomorPo")
                            setNomorPo2(e.target.value)
                          }} />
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
                       settglPo2(date)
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
                            if (namaPic2.length > 1) {
                                form.clearErrors("namaPic")
                            }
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
                            if (noKontak2.length > 4) {
                              form.clearErrors("noKontak")
                            }
                            setNoKontak2(e.target.value)
                          }}/>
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
                                    form.setValue("payment", value)
                                    form.clearErrors("payment")
                                    setPayment2(value)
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
                          render={() => (
                            <FormItem>
                              <FormLabel>Pengiriman</FormLabel>
                              <FormControl>
                                <Input className="border-black" placeholder="Masukan metode kirim barang" defaultValue={delivery} onChange={(e : React.ChangeEvent<HTMLInputElement>) => {form.setValue("delivery", e.target.value)
                            form.clearErrors("delivery")
                            setDelivery2(e.target.value)
                          }} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />{" "}  
            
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
              name="noSo"
              render={() => (
                <FormItem>
                  <FormLabel>No SO</FormLabel>
                  <FormControl>
                    <Input className="border-black" placeholder="Masukan No SO"  defaultValue={noSo} onChange={(e : React.ChangeEvent<HTMLInputElement>) => {form.setValue("noSo", e.target.value)
                            form.clearErrors("noSo")
                            setNoSo2(e.target.value)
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
                                <Select value= {String(form.getValues("vat"))} onValueChange={(value: any) => {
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
              <Button onClick={() => form.reset()} className="border-black" variant="outline">Tutup</Button>
            </DialogClose>
            <Button onClick={cekUpdate} type="submit" className="mb-2">
              Update
            </Button>
        
            <EditPoDet poCode={poCode} perubahan={(val: any) => setUbah(val)}/>
            
          </DialogFooter>
          </form>
        </Form> 
      </DialogContent>  
    </Dialog>
  )
}
