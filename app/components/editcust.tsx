"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import 'react-datepicker/dist/react-datepicker.css';
import { Fragment, useEffect, useState } from "react"
import { updateCustomer } from "../actions/auth_actions"
import { toast } from "@/components/ui/use-toast"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { CustomerSchema} from "../types"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import UploadWidget from "../components/uploadfoto"
import LokasiCust from "../components/lokasi"
import TierComboBox from "./Tiercombobox"
import TypeComboBox from "./Typecombobox"
import { NewComboProv } from "./newcomboprov"
import { NewComboKab } from "./newcombokab";
import { NewComboKec } from "./newcombokec";
import { NewComboKel } from "./newcombokel";
import { Dialog, DialogPanel, DialogTitle ,Transition, TransitionChild} from '@headlessui/react'


export function Editcust({berubah, 
      custCode,
      fullname,
      tier,
      type,
      provinsi,
      kabKota,
      kecamatan,
      kelurahDs,
      alamat,
      lat,
      longi,
      phone1,
      phone2,
      email,
      kdFoto,
      foto,
      note,
      remark,
      target
} : any) {
//const [custCode2, setCustCode] = useState(custCode)
const form = useForm<z.infer<typeof CustomerSchema>>({
      resolver: zodResolver(CustomerSchema),
      defaultValues: {
        fullName: fullname,
        tier: tier,
        type: type,
        provinsi: provinsi,
        kabKota: kabKota,
        kecamatan: kecamatan,
        kelurahDs: kelurahDs,
        alamat: alamat,
        phone1: phone1,
        phone2: phone2,
        email: email,
        note: note,
        remark: remark,
        target: target,
        foto: foto,
        lat: Number(lat),
        long: Number(longi),
      },
    });

    const [idProv, setIdProv] = useState("");
    const [idkab, setIdKab] = useState("");
    const [idkec, setIdKec] = useState("");
    const [imageUrl, setImageUrl] = useState<string | null>(foto);
    const [aktifkan, setAktifkan] = useState<boolean>(false);
    const [aktif, setAktif] = useState<boolean>(false);
    const lokasiku= `https://maps.geoapify.com/v1/staticmap?style=osm-bright-grey&width=250&height=250&center=lonlat:${longi},${lat}&zoom=14.8713&marker=lonlat:${longi},${lat};type:material;color:%231f63e6;size:x-large;icon:cloud;icontype:awesome;text:1;whitecircle:no&apiKey=11ab9969387c4312918d3ce957cb1111`

useEffect(() => {
  form.setValue("fullName", fullname)
  form.setValue("tier", tier)
  form.setValue("type", type)
  form.setValue("provinsi", provinsi)
  form.setValue("kabKota", kabKota)
  form.setValue("kecamatan", kecamatan)
  form.setValue("kelurahDs", kelurahDs)
  form.setValue("note", note)
  form.setValue("remark", remark)
  form.setValue("target", target)
  form.setValue("foto", foto)
  form.setValue("alamat", alamat)
  form.setValue("lat", Number(lat))
  form.setValue("long", Number(longi))
  form.setValue("phone1", phone1)
  form.setValue("phone2", phone2)
  form.setValue("email", email)
},[])

 const [isOpenError, setIsOpenError] = useState(false)
 const openModalError = () => setIsOpenError(true)
 const closeModal = () => setIsOpenError(false)

useEffect(() => {
    if (isOpenError) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [isOpenError])

const aktikanedit = () => {
  form.setValue("fullName", fullname)
  form.setValue("tier", tier)
  form.setValue("type", type)
  form.setValue("provinsi", provinsi)
  form.setValue("kabKota", kabKota)
  form.setValue("kecamatan", kecamatan)
  form.setValue("kelurahDs", kelurahDs)
  form.setValue("note", note)
  form.setValue("remark", remark)
  form.setValue("target", target)
  form.setValue("foto", foto)
  form.setValue("alamat", alamat)
  form.setValue("lat", Number(lat))
  form.setValue("long", Number(longi))
  form.setValue("phone1", phone1)
  form.setValue("phone2", phone2)
  form.setValue("email", email)
  setAktifkan(true)
  setAktif(true)
  setImageUrl(foto)
}

{/* 
const ceknilai = () => {
  let fullName3 = form.getValues("fullName")
  let tier3 = form.getValues("tier")
  let type3 = form.getValues("type")
  let provinsi3 = form.getValues("provinsi")
  let kabKota3 = form.getValues("kabKota")
  let kecamatan3 = form.getValues("kecamatan")
  let kelurahDs3 = form.getValues("kelurahDs")
  let note3 = form.getValues("note")
  let remark3 = form.getValues("remark")
  let target3 = form.getValues("target")
  let foto3 = form.getValues("foto")
  let alamat3 = form.getValues("alamat")
  let lat3 = form.getValues("lat")
  let long3 = form.getValues("long")
  let phone13 = form.getValues("phone1")
  let phone23 = form.getValues("phone2")
  let email3 = form.getValues("email")
  console.log('Nilai fullName dikirimkan :',fullname)
  console.log('Nilai tier yg dikirimkan: ', tier)
  console.log('Nilai type yg dikirimkan :',type)
  console.log('Nilai provinsi yg dikirimkan: ', provinsi)
  console.log('Nilai kabKota yg dikirimkan :',kabKota)
  console.log('Nilai kecamatan yg dikirimkan: ', kecamatan)
  console.log('Nilai kelurahDs yg dikirimkan :',kelurahDs)
  console.log('Nilai note yg dikirimkan: ', note)
  console.log('Nilai remark yg dikirimkan :',remark)
  console.log('Nilai target yg dikirimkan: ', target)
  console.log('Nilai foto yg dikirimkan :',foto)
  console.log('Nilai alamat yg dikirimkan: ', alamat)
  console.log('Nilai lat yg dikirimkan :',lat)
  console.log('Nilai long yg dikirimkan: ', longi)
  console.log('Nilai phone1 yg dikirimkan :',phone1)
  console.log('Nilai phone2 yg dikirimkan: ', phone2)
  console.log('Nilai email yg dikirimkan: ', email)
  console.log('Nilai yg di form fullName :',fullName3)
  console.log('Nilai yg di form tier: ', tier3)
  console.log('Nilai yg di form type:',type3)
  console.log('Nilai yg di form provinsi: ', provinsi3)
  console.log('Nilai yg di form kabkota :',kabKota3)
  console.log('Nilai yg di form kecamatan: ', kecamatan3)
  console.log('Nilai yg di form kelurahds :',kelurahDs3)
  console.log('Nilai yg di form note: ', note3)
  console.log('Nilai yg di form remark :',remark3)
  console.log('Nilai yg di form target: ', target3)
  console.log('Nilai yg di form foto :',foto3)
  console.log('Nilai yg di form alamat: ', alamat3)
  console.log('Nilai yg di form lat :',lat3)
  console.log('Nilai yg di form long: ', long3)
  console.log('Nilai yg di form phone1 :',phone13)
  console.log('Nilai yg di form phone2 :',phone23)
  console.log('Nilai yg di form email: ', email3)
}
*/}

 const update =  async () => {
  cek()
  let fullName3 = form.getValues("fullName")
  let tier3 = form.getValues("tier")
  let type3 = form.getValues("type")
  let provinsi3 = form.getValues("provinsi")
  let kabKota3 = form.getValues("kabKota")
  let kecamatan3 = form.getValues("kecamatan")
  let kelurahDs3 = form.getValues("kelurahDs")
  let note3 = form.getValues("note")
  let remark3 = form.getValues("remark")
  let target3 = form.getValues("target")
  let foto3 = form.getValues("foto")
  let alamat3 = form.getValues("alamat")
  let lat3 = form.getValues("lat")
  let long3 = form.getValues("long")
  let phone13 = form.getValues("phone1")
  let phone23 = form.getValues("phone2")
  let email3 = form.getValues("email")
  if (fullName3 === "" || kabKota3 ==="" || kecamatan3 === "" || kelurahDs3 === "" || alamat3 === "" || phone13 === "") {  
    console.log('isi dulu data yg wajib!')
    console.log('fullName: ', fullName3)
    console.log('Kabupaten/ Kota: ', kabKota3)
    console.log('Kecamatan: ', kecamatan3)
    console.log('Kelurahan/ Desa: ', kelurahDs3)
    console.log('alamat:', alamat3)
    console.log('phone1:', phone13)
    openModalError()
   } else {
try {
       await updateCustomer(custCode,fullName3, tier3, type3, provinsi3, kabKota3, kecamatan3, kelurahDs3, note3, remark3, target3, foto3, alamat3, lat3, long3, phone13, phone23, email3);
       berubah(fullName3+ tier3+ type3+ provinsi3+ kabKota3+ kecamatan3+ kelurahDs3+ note3+ remark3+ target3+ foto3+ alamat3+ lat3+ long3+ phone13+ phone23+ email3); 
       toast({
          variant: "default",
          description: "Sukses, Customer berhasil diupdate"
        })
   } catch (err) {
          toast({
          variant: "destructive",
          description: "Customer gagal diupdate"
      })
   }
   }
 }
 async function onSubmit2(values: z.infer<typeof CustomerSchema>) {
  console.log("cek validasi")
 }

 let [isOpen, setIsOpen] = useState(false)

  function open() {
    setIsOpen(true)
  }

  function close() {
    setAktif(false)
    setAktifkan(false)
    setIsOpen(false)
    form.reset()
  }
  
  const [cekNama, setCekNama] = useState("")
  const [cekKab, setCekKab] = useState("")
  const [cekKec, setCekKec] = useState("")
  const [cekKel, setCekKel] = useState("")
  const [cekAlamat, setCekAlamat] = useState("")
  const [cekPhone, setCekPhone] = useState("")
  const cek = () => {
    let fullName3 = form.getValues("fullName")
    let kabKota3 = form.getValues("kabKota")
    let kecamatan3 = form.getValues("kecamatan")
    let kelurahDs3 = form.getValues("kelurahDs")
    let alamat3 = form.getValues("alamat")
    let phone13 = form.getValues("phone1")
    if (fullName3==="") {
      setCekNama("Nama Customer wajib diisi")
    } else {
      setCekNama ("")
    }
    if (kabKota3==="") {
      setCekKab("Nama Kabupaten/ Kota masih salah")
    } else {
      setCekKab("")
    }
    if (kecamatan3==="") {
      setCekKec("Nama Kecamatan masih salah")
    } else {
      setCekKec("")
    }
    if (kelurahDs3==="") {
      setCekKel("Kelurahan/ Desa wajib diisi")
    } else {
      setCekKel("")
    }
    if (alamat3==="") {
       setCekAlamat("Alamat customer wajib diisi")
    } else {
      setCekAlamat("")
    }
    if (phone13==="") {
      setCekPhone("Telephone 1 wajib diisi")
    } else {
      setCekPhone("")
    }
  }

  return (
     <>
      <Button
        onClick={open}
        className="mb-0 bg-blue-500 w-full text-white px-6 py-0 rounded-full hover:bg-blue-600"
      >
        <p className='text-xs text-center'>EDIT</p>
      </Button>

      <Dialog open={isOpen} as="div" className="relative z-10 focus:outline-none" onClose={close}>
         <form onSubmit={form.handleSubmit(onSubmit2)}></form>
        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <DialogPanel
              transition
              className="w-full max-w-md rounded-xl bg-white/5 p-6 backdrop-blur-2xl duration-300 ease-out data-closed:transform-[scale(95%)] data-closed:opacity-0"
            >
              <DialogTitle as="h3" className="text-base/7 font-medium text-center">
                EDIT CUSTOMER
              </DialogTitle>
              <div className="grid gap-4 "> 
            <div className="grid gap-3">
              <div hidden={aktif}>
                <Button onClick={aktikanedit} type="submit" className="w-full inline-flex items-center gap-2 rounded-md bg-gray-700 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-inner shadow-white/10 focus:not-data-focus:outline-none data-focus:outline data-focus:outline-white data-hover:bg-gray-600 data-open:bg-gray-700">AKTIFKAN MODE EDIT</Button>
              </div>
            </div>
            {aktifkan==false?(<div className="h-[400px] m-1 p-1 overflow-y-auto">
              <p>Nama Lengkap : {fullname}</p>
              <p>Tier : {tier}</p>
              <p>Type : {type}</p>
              <p>Provinsi : {provinsi}</p>
              <p>Kabupaten/ Kota: { kabKota}</p>
              <p>Kecamatan : {kecamatan}</p>
              <p>Kelurahan/ Desa : {kelurahDs}</p>
              <p>Alamat : {alamat}</p>
              <p>Telepon 1 : {phone1}</p>
              <p>Telepon 2 : { phone2}</p>
              <p>Email : { email}</p>  
              <p>Note : { note}</p>
              <p>Remark : { remark}</p>
              <p>Target : {target}</p>
              <p>Foto : {foto && ( 
                        <div className="flex items-center justify-center ">
                             <img src={foto} alt="Uploaded" className=" rounded-xl w-64 h-auto mt-2" />
                        </div>
                    )}</p>
              <p>Lokasi : {<div className='flex items-center justify-center'>
                  <iframe className="rounded-xl" width ="250" height="250" src= { lokasiku }></iframe>
               </div> }</p><br/>  
              <p>Latitude : { lat}</p>
              <p>Longitude : {longi}</p>         
            </div>):(<div className="h-[400px] m-1 p-1 overflow-y-auto">
      <Form {...form}>
                <form className="space-y-4">
                  <FormField
                    control={form.control}
                    name="fullName"
                    render={() => (
                      <FormItem>
                        <FormLabel>Nama Lengkap</FormLabel>
                        <FormControl>
                          <Input className="border-black" placeholder="Masukan Nama Lengkap Customer" defaultValue={fullname} onChange={(e : React.ChangeEvent<HTMLInputElement>) => {form.setValue("fullName", e.target.value)
                            cek()
                          }}/>
                        </FormControl>
                        <p className="text-xs text-red-600">{cekNama}</p>
                      </FormItem>
                    )}
                  />{" "}
                   <FormField
                    control={form.control}
                    name="tier"
                    render={() => (
                      <FormItem>
                        <FormLabel>Tier</FormLabel>
                        <div>
                          <TierComboBox defValue={tier} onSelect={(value:any) => {
                            form.setValue("tier", value)
                            form.clearErrors("tier")
                          }}/>  
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />{" "}
                   <FormField
                    control={form.control}
                    name="type"
                    render={() => (
                      <FormItem>
                        <FormLabel>Type</FormLabel>
                        <div>
                          <TypeComboBox defValue={type} onSelect={(value:any) => {
                            form.setValue("type", value)
                            form.clearErrors("type")
                          }}/> 
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />{" "}
                    <FormField
                      control={form.control}
                      name="provinsi"
                      render={() => (
                      <FormItem>
                      <FormLabel>Provinsi</FormLabel>
                        <div>
                          <NewComboProv defValue={provinsi} provinsi={(prov : any) => {
                            form.setValue("provinsi", prov)
                            form.setValue("kabKota", "")
                            form.setValue("kecamatan", "")
                            form.setValue("kelurahDs", "")
                            form.clearErrors("provinsi")
                            console.log(idProv)
                            }} idprov={(idprov : any) => (setIdProv(idprov))}/>
                        </div>
                      <FormMessage />
                      </FormItem>
                      )}
                     />{" "}
                     <FormField
                      control={form.control}
                      name="kabKota"
                      render={() => (
                      <FormItem>
                      <FormLabel>Kabupaten/ Kota</FormLabel>
                        <div>
                          <NewComboKab defValue={kabKota} kabupaten={(kab : any) => {
                            form.setValue("kabKota", kab)
                            form.clearErrors("kabKota")
                            form.setValue("kecamatan", "")
                            form.setValue("kelurahDs", "")
                            cek()
                            }} idkab={(idkab : any) => (setIdKab(idkab))} provinsi={idProv}/>
                        </div>
                      <p className="text-xs text-red-600">{cekKab}</p>
                      </FormItem>
                      )}
                     />{" "}
                     <FormField
                      control={form.control}
                      name="kecamatan"
                      render={() => (
                      <FormItem>
                      <FormLabel>Kecamatan</FormLabel>
                        <div>
                          <NewComboKec defValue={kecamatan} kabupaten={idkab} kecamatan={(kec : any) => {
                            form.setValue("kecamatan", kec)
                            form.setValue("kelurahDs", "")
                            form.clearErrors("kecamatan")
                            cek()
                            }} idkec={(idkec : any) => (setIdKec(idkec))}/>
                        </div>
                      <p className="text-xs text-red-600">{cekKec}</p>
                      </FormItem>
                      )}
                     />{" "}
                     <FormField
                      control={form.control}
                      name="kelurahDs"
                      render={() => (
                      <FormItem>
                      <FormLabel>Kelurahan/ Desa</FormLabel>
                        <div>
                          <NewComboKel defValue={kelurahDs} kecamatan={idkec} kelurahan={(kel : any) => {
                            form.setValue("kelurahDs", kel)
                            form.clearErrors("kelurahDs")
                            cek()
                            }}/>
                        </div>
                      <p className="text-xs text-red-600">{cekKel}</p>
                      </FormItem>
                      )}
                     />                 
                  <FormField
                    control={form.control}
                    name="alamat"
                    render={() => (
                      <FormItem>
                        <FormLabel>Alamat</FormLabel>
                        <FormControl>
                          <Input className="border-black" placeholder="alamat" defaultValue={alamat} onChange={(e : React.ChangeEvent<HTMLInputElement>) => {form.setValue("alamat", e.target.value)
                            cek()
                          }}/>
                        </FormControl>
                        <p className="text-xs text-red-600">{cekAlamat}</p>
                      </FormItem>
                    )}
                  />
                 {/*  <Combokab provinsi={provinsi} kabupaten={(kab: any) => (setKabupatenKota(kab))}/>*/}
                  <FormField
                    control={form.control}
                    name="phone1"
                    render={() => (
                      <FormItem>
                        <FormLabel>Telephone 1 : </FormLabel>
                        <FormControl>
                          <Input className="border-black" placeholder="Masukan Nomor Telp" defaultValue={phone1} onChange={(e : React.ChangeEvent<HTMLInputElement>) => {form.setValue("phone1", e.target.value)
                            cek()
                          }} />
                        </FormControl>
                      <p className="text-xs text-red-600">{cekPhone}</p> 
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone2"
                    render={() => (
                      <FormItem>
                        <FormLabel>Telphone 2 :</FormLabel>
                        <FormControl>
                          <Input className="border-black" placeholder="Masukan Nomor Telp. 2" defaultValue={phone2} onChange={(e : React.ChangeEvent<HTMLInputElement>) => form.setValue("phone2", e.target.value)} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={() => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input className="border-black" placeholder="Masukan Email" defaultValue={email} onChange={(e : React.ChangeEvent<HTMLInputElement>) => form.setValue("email", e.target.value)} />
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
                          <Input className="border-black" placeholder="Masukan Note" defaultValue={note} onChange={(e : React.ChangeEvent<HTMLInputElement>) => form.setValue("note", e.target.value)} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="remark"
                    render={() => (
                      <FormItem>
                        <FormLabel>Remark</FormLabel>
                        <FormControl>
                          <Input className="border-black" placeholder="Masukan Remark" defaultValue={remark} onChange={(e : React.ChangeEvent<HTMLInputElement>) => form.setValue("remark", e.target.value)}/>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="target"
                    render={() => (
                      <FormItem>
                        <FormLabel>Target</FormLabel>
                        <FormControl>
                          <Input className="border-black" placeholder="Masukan Target" defaultValue={target} onChange={(e : React.ChangeEvent<HTMLInputElement>) => form.setValue("target", e.target.value)}/>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="foto"
                    render={() => (
                      <FormItem>
                        <FormLabel>Foto</FormLabel>
                        <FormControl>
                          <div className="flex items-center justify-center">
                             <UploadWidget onUpload={(urlfoto) => {
                              setImageUrl(urlfoto)
                              form.setValue("foto", urlfoto)
                              form.clearErrors("foto")
                          }}/>
                          </div>       
                        </FormControl>
                        <FormMessage />
                       </FormItem>
                    )}
                  />
                   {imageUrl && (
                        <div className="flex items-center justify-center ">
                             <img src={imageUrl} alt="Uploaded" className=" rounded-xl w-64 h-auto mt-2" />
                        </div>
                    )}
                    <FormField
                    control={form.control}
                    name="lat"
                    render={() => (
                      <FormItem>
                        <FormLabel>Lokasi</FormLabel><br/>
                         <FormControl>
                          <div className="flex items-center justify-center">
                           <LokasiCust latitude={(lat: any) => {
                            //setIsiLat(lat)
                             form.setValue("lat", Number(lat))
                             form.clearErrors("lat")
                            }} longitude={(long: any) => {
                             // setIsiLongi(long)
                              form.setValue("long", Number(long))
                              form.clearErrors("long")
                              }}/>
                          </div>
                         </FormControl>
                        <FormMessage />
                       </FormItem>
                    )}
                  />
                   <FormField
                    control={form.control}
                    name="long"
                    render={() => (
                      <FormItem>
                        <FormControl>
                          <div className="text-center"> 
                            <p className="text-xs">Latitude : {form.getValues("lat")}</p>
                            <p className="text-xs">Longitude: {form.getValues("long")}</p>
                          </div>
                        </FormControl>
                        <FormMessage />
                       </FormItem>
                    )}
                  />
                  <Button onClick={update} type="submit" className="w-full">Update</Button>
                </form>
               </Form>
              </div> )}   
           </div>
          <div className="mt-4 m-2">
                <Button
                  className="w-full inline-flex items-center gap-2 rounded-md bg-gray-700 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-inner shadow-white/10 focus:not-data-focus:outline-none data-focus:outline data-focus:outline-white data-hover:bg-gray-600 data-open:bg-gray-700"
                  onClick={close}
                >
                  Close
                </Button>
              </div>
            </DialogPanel>
          </div>
        </div>
     </Dialog>

      <Transition appear show={isOpenError} as={Fragment}>
             <Dialog as="div" className="relative z-50" onClose={closeModal}>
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
                         className="text-lg text-center font-medium leading-6 text-gray-900"
                       >
                         PESAN KESALAHAN
                       </DialogTitle>
                       <div className="mt-2">
                         <p className="text-sm text-gray-500 text-center">
                          DATA WAJIB TIDAK BOLEH KOSONG </p><br/>
                           <p>Nama Customer...:{form.getValues("fullName")===""?(<label className="text-red-600">Harus diisi</label>):(<label>{form.getValues("fullName")}</label>)}<br/>
                              Kabupaten/Kota...: {form.getValues("kabKota")===""?(<label className="text-red-600">Harus diisi sesuai kabupaten/ kotanya</label>):(<label>{form.getValues("kabKota")}</label>)}<br/>
                              Kecamatan...........: {form.getValues("kecamatan")===""?(<label className="text-red-600">Harus diisi sesuai kecamatanya</label>):(<label>{form.getValues("kecamatan")}</label>)}<br/>
                              Kelurahan/ Desa..: {form.getValues("kelurahDs")===""?(<label className="text-red-600">Harus diisi sesuai kelurahanya</label>):(<label>{form.getValues("kelurahDs")}</label>)}<br/>
                              Alamat..................: {form.getValues("alamat")===""?(<label className="text-red-600">Harus diisi</label>):(<label>{form.getValues("alamat")}</label>)}<br/>
                              Telephone 1..........: {form.getValues("phone1")===""?(<label className="text-red-600">Harus diisi</label>):(<label>{form.getValues("phone1")}</label>)}<br/> 
                           </p>      
                       </div>
                       <div className="mt-4">
                         <button
                           type="button"
                           className="px-4 py-2 bg-blue-600 text-white rounded w-full"
                           onClick={closeModal}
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
  )
}
