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
import { useState, useEffect } from "react"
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
import { canvassing } from "../actions/auth_actions"
import { ambilCanvassing, ambilCanvassingCd } from "../actions/auth_actions"
import { Combopyk } from "./proyek"
import { Combocustname } from "./combocustname"
import { Project } from "./project"
import { EditCan } from "./editcanvassing"
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { format} from 'date-fns';

type Canvass = {
        canvasCode: string,
        namaCan: string | null,
        tglCanvas: Date | string,
        userName: string,
        metode: string,
        tujuan: string | null,
        hasil: string | null,
        fullName: string | null,
        namaPic: string | null,
        jabatanPic: string | null,
        noKontak: string | null,
        kodeProyek: string | null,
        namaProyek: string | null,
        idKunjungan: string | null,
        note: string | null
}

export function Canvassing({berubah, canvasCode, idkunjungan, tglVisit, custCd, fullName, username}: any) {
const [cekAda, setCekAda] = useState("")
const form = useForm<z.infer<typeof CanvassSchema>>({
    resolver: zodResolver(CanvassSchema),
    defaultValues: {
      proyek: "",
      tglCan: tglVisit,
      custCd: custCd,
      fullName: fullName,
      metode: "Kunjungan/ Visit",
      pic: "",
      jabatan: "Purchasing",
      telephone: "",
      note: "",
      tujuan: "Meeting",
      hasil: "",
      username: username,
      idkunjungan: idkunjungan
    },
  })
 
  const [nilaiJabatan, setNilaiJabatan] = useState("Purchasing");
  const [nilaiTujuan, setNilaiTujuan] = useState("Meeting");
 // const [stage, setStage] = useState("");
  const [nilaiMetode, setNilaiMetode] = useState("Kunjungan/ Visit");
  const [selectedDate, setSelectedDate] = useState(new Date(tglVisit));
  const [pesanTanggal, setPesanTanggal] = useState("")
  const tanggal = new Date()
  const [tglCan, setTglCan] = useState(new Date(tglVisit).toLocaleDateString())
 // const [open, setOpen] = useState(false)
 // const [value, setValue] = useState("")
 // const [ambilPyk, setAmbilPyk] = useState<Proyek[]>([])
 // const [custCode, setCustCode] = useState(custCd)
 // const [kodePyk, setKodePyk] = useState("")
  const [ambilCanvass, setAmbilCanvass] = useState<Canvass[]>([
    {
        canvasCode: "",
        namaCan: "",
        tglCanvas: new Date(tglVisit),
        userName: "",
        metode: "",
        tujuan: "",
        hasil: "",
        fullName: "",
        namaPic: "",
        jabatanPic: "",
        noKontak: "",
        kodeProyek: "",
        namaProyek: "",
        idKunjungan: "",
        note: ""
    }
  ])
  const [name, setName] = useState("")
  const [hide, setHide] = useState(false)
  const [hitung, setHitung] = useState(1)
  const [canvasKode, setCanvasKode] = useState("")
 
  useEffect(() => {
      form.clearErrors()
    }, [name])



  useEffect(() => {
      const fetchData = async () => {
        console.log('jalan ninja 1')
        try {
          const canvassing: Canvass[] = await ambilCanvassing(idkunjungan)
          setAmbilCanvass(canvassing)
        } catch (err) {
          console.error("Gagal mengambil data canvass:", err)
        }
      }
      if (!idkunjungan) {
        console.log('jalan ninja 3', idkunjungan)
        setAmbilCanvass([])
      } else {
        fetchData()
      }
    }, [hitung])
  
  useEffect(() => {
      const fetchData = async () => {
        console.log('jalan ninja 4', idkunjungan)
        try {
          const canvassing: Canvass[] = await ambilCanvassing(idkunjungan)       
            setAmbilCanvass(canvassing)      
        } catch (err) {
          console.error("Gagal mengambil data canvass:", err)
        }
      }
      const fetchData2 = async () => {
        console.log('jalan ninja 2',idkunjungan,"dan", canvasKode)
        try {
          const canvassing: Canvass[] = await ambilCanvassingCd(canvasKode)       
          setAmbilCanvass(canvassing) 
        } catch (err) {
          console.error("Gagal mengambil data canvass:", err)
        }
      }
       if (!idkunjungan && canvasKode.length > 0) {
        fetchData2() 
      } else {
        fetchData()
      }
    }, [cekAda])

  const fetchDataCanCode = async () => {
      if (idkunjungan=="" && canvasCode.length > 0) {
        console.log('jalan ninja 5', hitung)
        try {
          const canvassing: Canvass[] = await ambilCanvassingCd(canvasCode)       
          setAmbilCanvass(canvassing) 
        } catch (err) {
          console.error("Gagal mengambil data canvass:", err)
        }
       } else {
        setHitung(prev => prev+1)
       }
      }
//buat cek tanggal 
function stripTime(date : Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}
const tglCanCek = stripTime(new Date(tglCan));
const tglVisitCek = stripTime(new Date(tglVisit));
const tglNow = stripTime(tanggal);
//batas buat cek tanggal
  const checkValidasi = () => {
    let kdproyek = form.getValues("proyek")
    let namapic = form.getValues("pic") 
    let nokontak = form.getValues("telephone")
     if (!tglCan || tglCan =="") {
            setPesanTanggal("Isi tanggal Canvass terlebih dahulu")
          } else if (tglCanCek < tglVisitCek) {
            setPesanTanggal("Ubah tanggal Canvass ke tanggal kunjungan")   
               }
              else if(tglCanCek > tglNow) {
            setPesanTanggal("Ubah tanggal Canvass ke tanggal sekarang")  
              } else {
            setPesanTanggal("")      
          }
     if(kdproyek.length < 3) {
              toast({
                  variant: 'destructive',
                  description: 'Isi nama proyek untuk rute stage terlebih dahulu'
              })
          } else if(!tglCan || tglCan=="") {
              toast({
                  variant: 'destructive',
                  description: 'Tanggal Canvass wajib diisi'
              })
          } else if(tglCanCek < tglVisitCek) {
              toast({
                  variant: 'destructive',
                  description: 'Tanggal Canvass tidak boleh sebelum tanggal kunjungan'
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
  // 2. Define a submit handler.
  async function onSubmit(values: z.infer<typeof CanvassSchema>) {
    if (!tglCan || tglCan =="" || new Date(tglCanCek) < new Date(tglVisitCek) || new Date(tglCanCek) > tglNow ) {
    } else {
      const res = await canvassing(values)
    if(res.error) {
        toast({
            variant: 'destructive',
            description: res.error
        })
    } else if (res.success) {
        toast({
            variant: "default",
            description: "Report canvassing created successfully"
        })
        form.reset();
        setHide(true)
        setHitung(prev => prev+1)
        berubah(hitung)
    }
    }  
  }

return (
  <Dialog>     
        <DialogTrigger asChild>
          <div role="button" onClick={() => {
          //  setCustCode(custCd)
            form.setValue("tglCan", new Date(tglVisit).toLocaleDateString())
            form.clearErrors("tglCan")  
            form.setValue("custCd", custCd)
            form.setValue("fullName", fullName)
            form.setValue("metode", "Kunjungan/ Visit")
            form.setValue("jabatan", "Purchasing")
            form.setValue("tujuan", "Meeting")
            form.setValue("username", username)
            form.setValue("idkunjungan", idkunjungan)
            setPesanTanggal("")
            fetchDataCanCode()
            }} className="font-semibold bg-blue-500 w-full text-white px-4 py-2 rounded-full hover:bg-blue-600">
            <p className='text-sm text-center'>OK</p>
          </div>
        </DialogTrigger>
        {ambilCanvass.length === 0?(
           <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>LAPORAN CANVASSING</DialogTitle>
            <DialogDescription>
              Pelaporan kunjungan stage canvassing
            </DialogDescription>
          </DialogHeader>
           <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">  
          <div className="m-1 p-1 grid gap-4 h-[400px] overflow-y-auto">             
             <FormField
              control={form.control}
              name="proyek"
              render={() => (
                <FormItem>
                  <FormLabel>Nama Proyek Stage</FormLabel><br/>
                    <FormControl>
                      <div className="flex flex-row">
                      <Combopyk update={name} username={username} kodeProyek={(kdpyk: any) => {
                   //     setKodePyk(kdpyk)
                        form.setValue("proyek", kdpyk)
                        form.clearErrors("proyek")
                      }}
                      dari={"canvassing"} custCd={custCd}/> 
                        <div className="ml-2">
                          <Project name={(val: any) => setName(val) } username={username} />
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
                                    setTglCan(new Date(date).toLocaleDateString())
                                    setPesanTanggal("")
                                    form.setValue("tglCan", new Date(date).toLocaleDateString())
                                    form.clearErrors("tglCan")
                                  }}
                                  dateFormat="dd-MM-yyyy"
                          />):(<p className="border bg-gray-100 border-black w-full rounded-md p-2 text-sm">{format(tglCan,'dd MMM yyyy')}</p>)}
            {pesanTanggal==""?null:<p className="text-red-500 text-sm">{pesanTanggal}</p>}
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
                    }} fullname={(name: string) => form.setValue("fullName", name)} username={username} val={fullName} tujuan={() => null} lat={() => null} long={() => null}/>
                    </div>):(<div className="border bg-gray-100 border-black w-full rounded-md p-2 text-sm"><p>{fullName}</p></div>)} 
                  </FormControl>
                <FormMessage />
             </FormItem>
            )}
            />{" "}
             <FormField
              control={form.control}
              name="metode"
              render={() => (
                <FormItem>
                  <FormLabel>Metode</FormLabel>
                  <div className="border border-black rounded-[8px]">
                  <Select value= {nilaiMetode} onValueChange={(value: any) => {
                     setNilaiMetode(value)
                     form.setValue("metode", value)
                     form.clearErrors("metode")
                  }}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih metode"/>
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                  <ScrollArea className="border-black h-[200px] w-[350px] rounded-md border p-4">
                    <SelectItem value="Kunjungan/ Visit">Kunjungan/ Visit</SelectItem>
                    <SelectItem value="Telepon/ Call">Telepon/ Call</SelectItem>
                    <SelectItem value="Email">Email</SelectItem>
                    <SelectItem value="Chat/ SMS">Chat/ SMS</SelectItem>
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
              name="pic"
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
              name="jabatan"
              render={() => (
                <FormItem>
                  <FormLabel>Jabatan</FormLabel>
                  <div className="border border-black rounded-[8px]">
                  <Select value= {nilaiJabatan} onValueChange={(value: any) => {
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
             <FormField
              control={form.control}
              name="tujuan"
              render={() => (
                <FormItem>
                  <FormLabel>Tujuan Canvassing</FormLabel>
                  <div className="border border-black rounded-[8px]">
                  <Select value= {nilaiTujuan} onValueChange={(value: any) => {
                     setNilaiTujuan(value)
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
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Hasil Canvassing</FormLabel>
                  <FormControl>
                    <div className="pb-20">
                     <Input className="border-black" placeholder="Masukan Hasil Canvassing" {...field} />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />            
          <DialogFooter>
            <DialogClose asChild>
              <Button onClick={() => {
                form.reset()
                setAmbilCanvass([])
                setHide(false)
                setHitung(prev => prev+1)
                berubah(hitung+1)
                }} className="border-black" variant="outline">Tutup</Button>
            </DialogClose>
            {hide===false?( <Button onClick={checkValidasi} type="submit" className="mb-2">Simpan</Button>):(null)}      
          </DialogFooter>
          </div> 
          </form>
        </Form>  
      </DialogContent> 
        ):(
           <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>CANVASSING</DialogTitle>
            <DialogDescription>
              Canvass Report 
            </DialogDescription>
          </DialogHeader>
          <div className="h-[300px] overflow-y-auto">
         {ambilCanvass.map((canvass: any, index) => (
          <div key={canvass.canvasCode} className="text-sm mb-2">
            <p className="text-center">LAPORAN CANVASS</p>
            <div className="border m-1 p-1 border-black rounded-md">
            <p>{index+1}. ID Canvass: {canvass.namaCan}</p>
            <p> Nama Proyek : {canvass.namaProyek}</p>
            <p> Tanggal Canvass: {new Date(canvass.tglCanvas).toLocaleDateString('en-GB')}</p>
            <p> Metode: {canvass.metode}</p>
            <p> Nama Customer: {canvass.fullName}</p>
            <p> Tujuan: {canvass.tujuan}</p>
            <p> Nama PIC: {canvass.namaPic}</p>
            <p> Jabatan: {canvass.jabatanPic}</p>
            <p> No. HP/ Telephone: {canvass.noKontak}</p>
            <p> Hasil Kunjungan: {canvass.hasil}</p>
            <p> Note: {canvass.note}</p>
            </div>
             <div className="mb-1">            
                <EditCan berubah={(val: any) => {
                  setCekAda(val)
                  setCanvasKode(canvass.canvasCode)
                  }} tglVisit={tglVisit} userName={canvass.userName} canvasCode={canvass.canvasCode} tglCan={canvass.tglCanvas} custCd={canvass.custCd} fullName={canvass.fullName} namaPic={canvass.namaPic} jabatanPic={canvass.jabatanPic} noKontak={canvass.noKontak} kodeProyek={canvass.kodeProyek} note={canvass.note} namaProyek={canvass.namaProyek} idkunjungan={canvass.idKunjungan} metode={canvass.metode} tujuan={canvass.tujuan} hasil={canvass.hasil}/>
              </div>  
          </div>
         ))}
         </div>
          <DialogFooter>           
            <DialogClose asChild>
              <Button onClick={() => {
                form.reset()
                setAmbilCanvass([])
                setHide(false)
                setHitung(prev => prev+1)
                berubah(hitung+1)
                }} className="border-black" variant="outline">Tutup</Button>
            </DialogClose>
          </DialogFooter>
      </DialogContent> 
        )}    
    </Dialog>
  )
}
