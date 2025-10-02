"use client"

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
import 'react-datepicker/dist/react-datepicker.css';
import { useEffect, useState } from "react"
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

//percobaan buat foto tdk freeze
declare global {
  interface Window {
    cloudinary: any;
  }
}
//batas percobaan buat foto tdk freeze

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
  //percobaan buat foto tdk freeze
  const script = document.createElement('script');
    script.src = 'https://widget.cloudinary.com/v2.0/global/all.js';
    script.async = true;
    document.body.appendChild(script);
  //batas percobaan buat foto tdk freeze
},[])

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
//percobaan buat foto tdk freeze
const handleUpload = () => {
    if (!window.cloudinary) return;

    const widget = window.cloudinary.createUploadWidget(
      {
        cloudName: 'dzywdla2j',
        uploadPreset: 'fotocrm',
        sources: ['local', 'url', 'camera'],
        resourceType: 'image',
        //clientAllowedFormats: ['jpg', 'png', 'gif', 'webp'],
       // cropping: true, // optional
        multiple: false,
       // folder: 'uploads', // optional
        transformation: [
          { width: 100, height: 100, crop: 'limit' }, // example transformation
        ],
      },
      (error: any, result: any) => {
        if (!error && result.event === 'success') {
          const transformedUrl = result.info.secure_url;
        //  onUpload(transformedUrl);
            setImageUrl(transformedUrl)
            form.setValue("foto", transformedUrl)
            form.clearErrors("foto")
        }
      }
    );

 widget.open();
  };
//batas percobaan buat foto tdk freeze
  return (
   <Dialog>
      <form onSubmit={form.handleSubmit(onSubmit2)}>
        <DialogTrigger asChild>
          <Button className="mb-0 bg-blue-500 w-full text-white px-6 py-0 rounded-full hover:bg-blue-600">
             <p className='text-xs text-center'>EDIT</p>
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>EDIT CUSTOMER</DialogTitle>
            <DialogDescription>
              Form ubah data customer
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 "> 
            <div className="grid gap-3">
              <div hidden={aktif}>
                <Button onClick={aktikanedit} type="submit" className="w-full bg-blue-500">AKTIFKAN MODE EDIT</Button>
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
                  <iframe width ="250" height="250" src= { lokasiku }></iframe>
               </div> }</p>  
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
                          <Input className="border-black" placeholder="Masukan Nama Lengkap Customer" defaultValue={fullname} onChange={(e : React.ChangeEvent<HTMLInputElement>) => form.setValue("fullName", e.target.value)}/>
                        </FormControl>
                        <FormMessage />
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
                            console.log('idkab:',idkab)
                            }} idkab={(idkab : any) => (setIdKab(idkab))} provinsi={idProv}/>
                        </div>
                      <FormMessage />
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
                            }} idkec={(idkec : any) => (setIdKec(idkec))}/>
                        </div>
                      <FormMessage />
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
                            }}/>
                        </div>
                      <FormMessage />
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
                          <Input className="border-black" placeholder="alamat" defaultValue={alamat} onChange={(e : React.ChangeEvent<HTMLInputElement>) => form.setValue("alamat", e.target.value)}/>
                        </FormControl>
                        <FormMessage />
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
                          <Input className="border-black" placeholder="Masukan Nomor Telp" defaultValue={phone1} onChange={(e : React.ChangeEvent<HTMLInputElement>) => form.setValue("phone1", e.target.value)} />
                        </FormControl>
                        <FormMessage />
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
                          <Button onClick={handleUpload}>TESTING</Button>
                          {/*
                          <div
      role="button"
      onClick={handleUpload}
      className="m-1 bg-blue-500 w-full text-white px-4 py-2 rounded-full hover:bg-blue-600"
    >
      <p className='text-sm text-center'>Ambil Foto</p>

    </div>
                        
                          <div className="flex items-center justify-center">
                             <UploadWidget onUpload={(urlfoto) => {
                              setImageUrl(urlfoto)
                              form.setValue("foto", urlfoto)
                              form.clearErrors("foto")
                          }}/>
                          </div> 
                         */}      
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
          <DialogFooter>
            <DialogClose asChild>
              <Button onClick={() => {
                setAktifkan(false)
                setAktif(false)
                form.reset()
              }} className="w-full">Close</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}

