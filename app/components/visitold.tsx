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
import { Label } from "@/components/ui/label"
import { useState } from "react"
import UploadWidget from "./uploadfoto"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { VisitSchema } from "../types"
import { simpanVisit, updateVisit } from "../actions/auth_actions"
import { toast } from "@/components/ui/use-toast"

interface ComboProvProps {
  kdjadvis: string
}

export function Kunjungan({ kdjadvis }: ComboProvProps) {
    const waktu = new Date()
    const [checkIn, setCheckIn] = useState ("")
    const [checkOut, setCheckOut] = useState ("")
    const [checkinout, setCheckinout] = useState ("Check In")
    const [canTup, setCanTup] = useState ("Cancel")
    const [foto, setFoto] = useState<string | null>(null);
    const [latitude, setLatitude] = useState(0)
    const [longitude, setLongitude] = useState(0)
    const geo = navigator.geolocation
    const valuestg = ""
    // 1. Define your form.
      const form = useForm<z.infer<typeof VisitSchema>>({
        resolver: zodResolver(VisitSchema),
        defaultValues: {
        userName:  "",
        custCd: "",
        stage:  "Canvass",
        deskripsi: "",
        tujuanVisit:  "",
        personVisited:  "",
        buktiActivity:  "",
        kdJadvis:  "",
        note:  "",
        checkinAt: "",
        checkoutAt:  "",
        latAwal: 0,
        longAwal: 0,
        latAkhir: 0,
        longAkhir: 0,
        },
      })
   
   function userCoords(position: any) {
    let useLatitude = position.coords.latitude
    let useLongitude = position.coords.longitude 
    console.log("latitude:",useLatitude);
    console.log("longitude:",useLongitude);
    setLatitude(useLatitude)
    setLongitude(useLongitude)
   }
  
  const handleCheckInOut = () => {
   geo.getCurrentPosition(userCoords)
   //sini utk coding reversegeocode ke alamat
  };

  async function onSubmit(values: z.infer<typeof VisitSchema>) {
   try {
     await simpanVisit (values)
     setCheckinout("Check Out")
     setCanTup("Tutup")
      toast({
                   variant: "default",
                   description: "Customer tersimpan, minta approval"
            })
   } catch (error) {
     toast({
                  variant: 'destructive',
                  description: "Kunjungan gagal tersimpan, cek internet anda"                 
            })
   }
  };

  const update =  async () => {
    let foto = form.getValues("buktiActivity")
    let alamat = form.getValues("tujuanVisit")
    let note = form.getValues("note")
    let lokasi = form.getValues("personVisited")  
  try {
         await updateVisit(kdjadvis, latitude, longitude, foto, alamat, note, lokasi);
         toast({
            variant: "default",
            description: "Sukses Check Out"
          })
     } catch (err) {
            toast({
            variant: "destructive",
            description: "Check Out gagal"
        })
     }
   }

  return (
    <Dialog>
       <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <DialogTrigger asChild>
            <div role="button" className="mb-1 bg-blue-500 w-full text-white px-6 py-2 rounded-full hover:bg-blue-600">
                <p className='text-xs text-center'>VISIT</p>
            </div>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>KUNJUNGAN</DialogTitle>
            <DialogDescription>
              Ketika sampai lokasi customer, klik checkin lalu klik simpan. Setelah selesai bertemu customer ambil foto bukti visit lalu klik simpan kembali.
            </DialogDescription>
          </DialogHeader>
           <FormField
              control={form.control}
              name="tujuanVisit"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Alamat Tujuan</FormLabel>
                  <FormControl>
                     <Input className="border-black" placeholder="Masukan Alamat Tujuan" {...field} />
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
                     <Input className="border-black" placeholder="Masukan apabila ada catatan khusus terkait visit" {...field} />
                  </FormControl>
                 <FormMessage />
                </FormItem>
              )}
            />{" "} 
          <div className="grid gap-4">
            <p>Bukti Aktivitas/ Visit</p>
            <div className="flex items-center justify-center">
                             <UploadWidget onUpload={(urlfoto) => {
                              setFoto(urlfoto)
                          }}/>
            </div>
             {foto && (
                        <div className="flex items-center justify-center ">
                             <img src={foto} alt="Uploaded" className=" rounded-xl w-64 h-auto mt-2" />
                        </div>
                    )}
           <div className="grid gap-3">
              <Button onClick={handleCheckInOut}>{checkinout}</Button>
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">{canTup}</Button>
            </DialogClose>
            <Button type="submit">Simpan</Button>
          </DialogFooter>
        </DialogContent>
      </form>
     </Form>
    </Dialog>
  )
}
