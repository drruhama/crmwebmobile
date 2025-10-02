import { Button, Dialog, DialogPanel, DialogTitle } from '@headlessui/react'
import { useState, useEffect } from 'react'
import { Input } from "@/components/ui/input"
import UploadWidget from './uploadfoto2'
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
import { ambilCheckInOut, simpanVisit, updateVisit } from "../actions/auth_actions"
import { toast } from "@/components/ui/use-toast"
import { AlertCircleIcon} from "lucide-react"
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import { Transition, TransitionChild } from '@headlessui/react'
import { Fragment } from 'react'
import { format} from 'date-fns';


export function MyVisit({berubah, kdjadvis, fullName, stage, custCd, username, tujuan}: any) {
      let [isOpen, setIsOpen] = useState(false)
      let tanggal = new Date()//.toLocaleDateString('en-GB')
     // const waktu = new Date()
      const [checkIn, setCheckIn] = useState <string | null>("")
      const [checkOut, setCheckOut] = useState <string | null>("")
      const [checkinout, setCheckinout] = useState ("Check In")
      const [canTup, setCanTup] = useState ("Cancel")
      const [foto, setFoto] = useState<string | null>(null);
      const [latitude, setLatitude] = useState(0)
      const [longitude, setLongitude] = useState(0)
      const [hidden, setHidden] = useState<boolean>(false)
      const [hiddenSimpan, setHiddenSimpan] = useState<boolean>(false)
      const [errorConn, setErrorConn] = useState<boolean>(false)
      const [userAddress, setUserAddress] = useState <string | null>("")
      const [alamatTujuan, setAlamatTujuan] = useState ("")
      const [noteVisit, setNoteVisit] = useState <any>("")
      const [tanggalan, setTanggalan] = useState <Date | string>(tanggal)
     
      const geo = navigator.geolocation
      //const valuestg = ""
      // 1. Define your form.
        const form = useForm<z.infer<typeof VisitSchema>>({
          resolver: zodResolver(VisitSchema),
          defaultValues: {
          userName:  username,
          custCd: custCd,
          stage:  stage,
          deskripsi: "",
          tujuanVisit:  tujuan,
          personVisited:  "",
          buktiActivity:  "",
          kdJadvis:  kdjadvis,
          note:  "",
          checkinAt: "",
          checkoutAt:  "",
          latAwal: 0,
          longAwal: 0,
          latAkhir: 0,
          longAkhir: 0,
          },
        })

     async function userCoords(position: any) {
      let useLatitude = position.coords.latitude
      let useLongitude = position.coords.longitude
      let url = `https://api.geoapify.com/v1/geocode/reverse?lat=${useLatitude}&lon=${useLongitude}&type=street&lang=en&limit=4&format=json&apiKey=3f5606f69afd4ece82e44c88e808b06e` 
      console.log("latitude:",useLatitude);
      console.log("longitude:",useLongitude);
      setLatitude(useLatitude)
      setLongitude(useLongitude)
      const loc = await fetch(url)
      const data = await loc.json()
      console.log("User Address :", data); 
      setUserAddress(data.results[0].formatted)
     }
    
     //buat mengecek apakah sudah pernah check in atau belum
    const checkinstatus = async(kdjadwal: number) => {
      try {
        const status = await ambilCheckInOut(kdjadwal)
        if (!status?.checkinAt) {
          setAlamatTujuan(tujuan)
          setCheckinout("Check In")
          setCheckIn("")
          setCheckOut("")
          setFoto("")
          setUserAddress("")
          form.setValue("tujuanVisit", tujuan);
          form.setValue("note", "");
          setHiddenSimpan(false)
          setCanTup("Cancel")
          setHidden(false)
          setTanggalan(tanggal)
       //   setHidden(true)
        } else {
          setTanggalan(new Date(status.tglKunjungan))
          setCheckIn(status.checkinAt)
          setCheckOut(status.checkoutAt)
          setFoto(status.buktiActivity)
          setUserAddress(status.personVisited)
          setCheckinout("Check Out")
          setAlamatTujuan(status.tujuanVisit)
          setNoteVisit(status.note)
          form.setValue("tujuanVisit", status.tujuanVisit);
          form.setValue("note", String(status.note));
       //   setHidden(false)
          if (status.checkoutAt === "" || status.checkoutAt === null) {
            setHiddenSimpan(false)
            setCanTup("Cancel")
            setHidden(false)
          } else {
            setHiddenSimpan(true)
            setCanTup("Tutup")
            setHidden(true)
          }
        }
      } catch (error) {
        setErrorConn(true)
      }
    }

    const handleCheckInOut = () => {
     geo.getCurrentPosition(userCoords)
     if (checkinout==='Check In') {
       setCheckIn(new Date().toLocaleTimeString())
     //sini utk coding reversegeocode ke alamat
     } else {
       setCheckOut(new Date().toLocaleTimeString())
      //sini utk coding reversegeocode ke alamat
     }
    };
  
    async function onSubmit(values: z.infer<typeof VisitSchema>) {
    
    };
    
    const [isOpen2, setIsOpen2] = useState(false)
   // const openModal2 = () => setIsOpen2(true)
    const closeModal2 = () => {
      setIsOpen2(false)
    }
    const [pesanKesalahan, setPesanKesalahan] = useState("")
    useEffect(() => {
      if (isOpen2===true) {
        document.body.style.overflow = 'hidden'
      } else {
        document.body.style.overflow = ''
      }
    }, [])

    const simpanUpdate =  async () => {
      //let foto = form.getValues("buktiActivity")
      let alamat = form.getValues("tujuanVisit")
      let note = form.getValues("note")
      //let lokasi = form.getValues("personVisited")
      if (checkinout==="Check In") {
        if (!alamat) {
          setPesanKesalahan("Isi alamat tujuan kunjungan anda")
          setIsOpen2(true)
        } else if(!checkIn) {
          setPesanKesalahan("Klik Check In terlebih dahulu baru klik Simpan")
          setIsOpen2(true)
        } else if(!latitude) {
          setPesanKesalahan("Aktifkan GPS anda lalu refresh tampilan dan coba kembali")
          setIsOpen2(true)
        } else {
          try {
            await simpanVisit(username, kdjadvis, custCd, stage, alamat, note, checkIn, latitude, longitude, foto, userAddress)
            setCheckinout("Check Out")
            setCanTup("Tutup")
          //  setHidden(false)
              toast({
                variant: "default",
                description: "Check In sukses tersimpan" 
              })
            } catch (error) {
              toast({
                variant: 'destructive',
                description: "Check In gagal tersimpan, cek internet anda"                 
              })
          } 
        } 
      } else {
        if (!alamat) {
          setPesanKesalahan("Isi alamat tujuan kunjungan anda")
          setIsOpen2(true)
         } else if(!foto) {
          setPesanKesalahan("Ambil Foto bukti visit terlebih dahulu")
          setIsOpen2(true)  
        } else if(!checkOut) {
          setPesanKesalahan("Klik Check Out terlebih dahulu baru klik Simpan")
          setIsOpen2(true)
        } else if(!latitude) {
          setPesanKesalahan("Aktifkan GPS anda lalu refresh tampilan dan coba kembali")
          setIsOpen2(true)
        } else { 
        try {
           await updateVisit (kdjadvis, latitude, longitude, foto, alamat, note, userAddress);
           toast({
              variant: "default",
              description: "Sukses Check Out"
            })
           setHiddenSimpan(true);
           setCanTup("Tutup")
           setHidden(true)
        } catch (err) {
              toast({
              variant: "destructive",
              description: "Check Out gagal"
          })
        }
       }
      }
    }
  
  function open() {
    setIsOpen(true)
    form.setValue("kdJadvis", kdjadvis)
    form.setValue("stage", stage)
    form.setValue("custCd", custCd)
    form.setValue("userName", username)
    form.setValue("tujuanVisit", tujuan)    
    checkinstatus(kdjadvis)                     
  }

  function close() {
    berubah(kdjadvis+checkIn+checkOut)
    console.log(kdjadvis+checkIn+checkOut)
    setIsOpen(false)
    setErrorConn(false)
    form.clearErrors()
  }

  return (
    <>
      <div role="button" onClick={open} className="mb-1 bg-blue-500 w-full text-white px-5 py-2 rounded-full hover:bg-blue-600">
            <p className='text-xs text-center'>VISIT</p>
          </div>
      <Dialog open={isOpen} as="div" className="relative z-10 focus:outline-none" onClose={close} __demoMode>
        {errorConn===true?(
           <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <DialogPanel
              transition
              className="w-full max-w-md rounded-xl bg-white/5 p-6 backdrop-blur-2xl duration-300 ease-out data-closed:transform-[scale(95%)] data-closed:opacity-0"
            >
              <DialogTitle as="h3" className="text-base/7 text-center font-medium">
                KUNJUNGAN
              </DialogTitle>
              <br/>
              <div>
                <Alert variant="destructive">
                    <AlertCircleIcon />
                    <AlertTitle>Koneksi ke data cloud bermasalah</AlertTitle>
                    <AlertDescription>
                      <p>Cek koneksi internet anda & coba kembali</p>
                        <ul className="list-inside list-disc text-sm">
                          <li>Pastikan ketersedian kuota internet atau wifi</li>
                          <li>Apabila internet lancar, hubungi admin IT</li>
                          <li>Server cloud mungkin ada gangguan</li>
                        </ul>
                    </AlertDescription>
                </Alert>
              </div>       
              <div className="mt-4">
                <Button
                  className="w-full items-center gap-2 rounded-md bg-gray-700 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-inner shadow-white/10 hover:bg-gray-600"
                  onClick={close}
                >
                 Tutup
                </Button>
              </div>
            </DialogPanel>
          </div>
        </div>
        </form>
        </Form>
        ):( <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <DialogPanel
              transition
              className="w-full max-w-md rounded-xl bg-white/5 p-6 backdrop-blur-2xl duration-300 ease-out data-closed:transform-[scale(95%)] data-closed:opacity-0"
            >
              <DialogTitle as="h3" className="text-base/7 text-center font-medium">
                KUNJUNGAN
                <p>{format(tanggalan,'dd MMM yyyy')}</p>
              </DialogTitle>
              <br/>
              <div className='w-full border border-black rounded-md mb-1'>
              <div className='w-full py-1 px-2'>
                <FormLabel>Nama Customer : </FormLabel><p className='text-sm'>{fullName}</p>
              </div>
              <div className='w-full py-1 px-2'>
                <FormLabel>Stage : </FormLabel><p className='text-sm'>{stage}</p>
              </div>
              </div> 
             <div className='w-full py-1 px-2'>
                <div className='mb-4'>
              <FormField
              control={form.control}
              name="tujuanVisit"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Alamat Visit : </FormLabel>
                  <FormControl>
                     <Input className="border-black" defaultValue={alamatTujuan} placeholder="Masukan Alamat Tujuan" {...field} />
                  </FormControl>
                 <FormMessage />
                </FormItem>
              )}
            /> 
            </div>
            {/*
            {" "}  
             <FormField
              control={form.control}
              name="note"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Note : </FormLabel>
                  <FormControl>
                     <Input className="border-black" defaultValue={noteVisit} placeholder="Masukan apabila ada catatan visit" {...field} />
                  </FormControl>
                 <FormMessage />
                </FormItem>
              )}
            />
            */}
           </div>{" "}
          <div className="grid gap-4 px-2">
            <div>
            <FormLabel>Bukti Aktivitas/ Visit :</FormLabel> 
            {hidden===true?(null):(
              <div className="mt-1 flex items-center justify-center">
                <UploadWidget onUpload={(urlfoto) => {
                  setFoto(urlfoto)
                }}/>
            </div>
            )}
              {foto && (
                        <div className="flex items-center justify-center ">
                             <img src={foto} alt="Uploaded" className=" rounded-xl w-64 h-auto mt-2" />
                        </div>
              )}
            </div>   
            {hidden===true?(null):(
              <div className="grid gap-3 mr-2">
              <Button type='submit' className="m-1 bg-blue-500 w-full text-white px-4 py-2 rounded-full text-sm hover:bg-blue-600" onClick={handleCheckInOut}>{checkinout}</Button>
            </div>
            )}   
            <div className="grid gap-3 ml-1 text-sm">
              <div className="justify-self-center">
                <p>Check In &nbsp;&nbsp;&nbsp;: {checkIn}</p>
                <p>Check Out : {checkOut}</p>
              </div>
              <p>Lokasi : {userAddress}</p>
            </div>
          </div>
              <div className="mt-4">
                {hiddenSimpan===true?(null):(<Button className="w-full mb-2 items-center gap-2 rounded-md bg-gray-700 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-inner shadow-white/10 hover:bg-gray-600" onClick={simpanUpdate}>Simpan</Button>)}       
                <Button
                  className="w-full items-center gap-2 rounded-md bg-gray-700 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-inner shadow-white/10 hover:bg-gray-600"
                  onClick={close}
                >
                 {canTup}
                </Button>
              </div>
            </DialogPanel>
            <>
                  <Transition appear show={isOpen2} as={Fragment}>
                    <Dialog as="div" className="relative z-50" onClose={closeModal2}>
                      {/* Backdrop */}
                      <TransitionChild
                        as={Fragment}
                        enter="ease-out duration-300"
                        enterFrom="opacity-0"
                        enterTo="opacity-100"
                        leave="ease-in duration-200"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                      >
                        <div className="fixed inset-0 bg-black/50" aria-hidden="true" />
                      </TransitionChild>
                      {/* Centered Modal */}
                      <div className="fixed inset-0 overflow-y-auto">
                        <div className="flex min-h-full items-center justify-center p-4">
                          <TransitionChild
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0 scale-95"
                            enterTo="opacity-100 scale-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100 scale-100"
                            leaveTo="opacity-0 scale-95"
                          >
                            <DialogPanel className="w-full max-w-md transform overflow-hidden rounded bg-white p-6 text-left align-middle shadow-xl transition-all">
                              <DialogTitle
                                as="h3"
                                className="text-lg font-medium leading-6 text-gray-900"
                              >
                                Kekurangan Input
                              </DialogTitle>
                              <div className="mt-2">
                                <p className="text-sm text-gray-500">
                                  {pesanKesalahan}
                                </p>
                              </div>
                              <div className="mt-4">
                                <button
                                  type="button"
                                  className="px-4 py-2 bg-blue-600 text-white rounded"
                                  onClick={closeModal2}
                                >
                                  Close
                                </button>
                              </div>
                            </DialogPanel>
                          </TransitionChild>
                        </div>
                      </div>
                    </Dialog>
                  </Transition>
                </>
          </div>
        </div>
        </form>
        </Form>)}
      </Dialog>
    </>
  )
}
