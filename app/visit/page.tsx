'use client'

import { format, parseISO  } from 'date-fns';
import { toast } from "@/components/ui/use-toast"
import React, { useEffect } from 'react'
import { Label } from "@/components/ui/label"
import {
  RadioGroup,
  RadioGroupItem,
} from "@/components/ui/radio-group"
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { ambilJadwal, ambilJadwalCust, ambilJadwalCust2, deleteJadwal } from '../actions/auth_actions';
import { Combocust } from "../components/combocust"
import { ambilJadwalSudah } from '../actions/auth_actions';
import { ambilTglBelum } from '../actions/auth_actions';
import { ambilTglRealisasi } from '../actions/auth_actions';
import Foto from "../components/foto"
import { Report } from "../components/report"
import { Newedit } from "../components/newedit"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

import { MyVisit } from '../components/newvisit';


const Visit = ({username} : any) => {
  const [selectedDate, setSelectedDate] = React.useState(new Date());
  const [ambilJad, setAmbilJad] = React.useState([{}]);
  const [ambilCust, setAmbilCust]= React.useState("");
  const [edit, setEdit] = React.useState("");
  const [ubah, setUbah] = React.useState("");

  React.useEffect(() => {  
    ambilDataAllBelum(); 
  }, [edit]);

  React.useEffect(() => {  
     if (value=='seluruhjadwal' && value2=='belum') {
            ambilDataAllBelum()
          } else if (value=='seluruhjadwal' && value2=='sudah') {
            ambilDataAllSudah()
          } else if (value=='tanggal' && value2=='belum') {
            tanggalBelum()
          } else if (value=='tanggal' && value2=='sudah') {
            tanggalRealisasi()
          }
  }, [ubah]);

const ambilDataAllBelum = async () => { //seluruh jadwal belum realisasi
        try {
          const jadwal = await ambilJadwal(username || "")
          setAmbilJad(jadwal)
          console.log(jadwal)
        } catch (err) {
          console.error("Gagal mengambil data jadwal customer:", err)
        }
      }
const ambilDataAllSudah = async () => {  //seluruh jadwal sudah realisasi
        try {
          const jadwal = await ambilJadwalSudah(username || "")
          setAmbilJad(jadwal)
        } catch (err) {
          console.error("Gagal mengambil data jadwal customer:", err)
        }
      }

const tanggalRealisasi = async () => {  //tanggal sudah realisasi
        try {
          const jadwal = await ambilTglRealisasi(username || "", selectedDate)
          console.log(selectedDate)
          setAmbilJad(jadwal)
        } catch (err) {
          console.error("Gagal mengambil data jadwal customer:", err)
        }
      }
const tanggalBelum = async () => {  //tanggal belum realisasi
        try {
          const jadwal = await ambilTglBelum(username || "", selectedDate)
          setAmbilJad(jadwal)
        } catch (err) {
          console.error("Gagal mengambil data jadwal customer:", err)
        }
      }
const ambiljadcust = async (cust: any) => {
        try {
            const jadwal = await ambilJadwalCust(cust)
            setAmbilJad(jadwal);
            setValue("");
          } catch (err) {
            console.error("Gagal mengambil data jadwal customer:", err)
          }
}
const ambiljadcust2 = async (cust: any) => {
        try {
            const jadwal = await ambilJadwalCust2(cust)
            setAmbilJad(jadwal);
            setValue("");
          } catch (err) {
            console.error("Gagal mengambil data jadwal customer:", err)
          }
}

 const [value, setValue] = React.useState("seluruhjadwal")
 const [value2, setValue2] = React.useState("belum")

 const delet =  async (kdjadwal : any) => {
    try {
          await deleteJadwal(kdjadwal);
          toast({
            variant: "default",
            description: "Sukses, Jadwal berhasil dihapus"
        })
   } catch (err) {
          toast({
          variant: "destructive",
          description: "Jadwal gagal dihapus, cek internet anda"
      })
   }
      if (value=='seluruhjadwal' && value2=='belum') {
            ambilDataAllBelum()
          } else if (value=='seluruhjadwal' && value2=='sudah') {
            ambilDataAllSudah()
          } else if (value=='tanggal' && value2=='belum') {
            tanggalBelum()
          } else if (value=='tanggal' && value2=='sudah') {
            tanggalRealisasi()
          }
 }

 const pilihJadwal1 = (val1: string) => {
  setValue(val1);
  if (val1=='seluruhjadwal' && value2=='belum') {
    ambilDataAllBelum()
  } else if (val1=='seluruhjadwal' && value2=='sudah') {
    ambilDataAllSudah()
  } else if (val1=='tanggal' && value2=='belum') {
    tanggalBelum()
  } else if (val1=='tanggal' && value2=='sudah') {
    tanggalRealisasi()
  }
 }
 const pilihJadwal2 = (val2: string) => {
  setValue2(val2);
  if (val2=='belum' && value=='seluruhjadwal')  {
    ambilDataAllBelum()
  } else if (val2=='belum' && value=='tanggal') {
    tanggalBelum()
  } else if (val2=='sudah' && value=='seluruhjadwal') {
    ambilDataAllSudah()
  } else if (val2=='sudah' && value=='tanggal') {
    tanggalRealisasi()
  } else if (val2=='belum' && value=='') {
    ambiljadcust(ambilCust)
  } else if (val2=='sudah' && value=='') {
    ambiljadcust2(ambilCust)
  }
 }
  return (
   <>
   <div className='mb-4'>
       <RadioGroup value={value} onValueChange={pilihJadwal1} className="flex flex-row gap-3">
      <div className="flex items-center gap-2">
        <RadioGroupItem value="seluruhjadwal" id="r1x" />
        <Label htmlFor="r1x">Seluruh Jadwal</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="tanggal" id="r2" className="flex flex-row"/>    
          <DatePicker className='text-sm px-2 py-1 border border-black rounded-[4px] w-[100px]'
                  selected={selectedDate}
                  onChange={ async (date : any) => {
                    setSelectedDate(date);
                    setValue("tanggal");
                    if (value2 == 'belum') {
                     try {
                        const jadwal = await ambilTglBelum(username || "", date)
                        setAmbilJad(jadwal)
                     } catch (err) {
                        console.error("Gagal mengambil data jadwal customer:", err)
                     }
                    } else {
                    try {
                        const jadwal = await ambilTglRealisasi(username || "", date)
                        setAmbilJad(jadwal)
                     } catch (err) {
                        console.error("Gagal mengambil data jadwal customer:", err)
                     } 
                    }
                  }}
                  dateFormat="dd-MM-yyyy"
                  placeholderText="Pilih tanggal kunjungan"
          />
      </div>
    </RadioGroup><br/>
       <RadioGroup defaultValue={value2} onValueChange={pilihJadwal2} className="flex flex-row gap-3">
      <div className="flex items-center gap-2">
        <RadioGroupItem value="sudah" id="r1y" />
        <Label htmlFor="r1y">Realisasi</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="belum" id="r2w" />
        <Label htmlFor="r2w">Belum Realisasi</Label>
      </div>
        </RadioGroup>
      </div>  
    <div className="mb-4">  
     <Combocust username={username} custId={(cust: string) => {
      setAmbilCust(cust)
      if (value2=='belum') {
            ambiljadcust(cust)
      } else if (value2=='sudah') {
            ambiljadcust2(cust)
      } 
      }}/>
    </div>       
      <div className="border m-1 p-1 border-black rounded-[8px] h-[300px] overflow-y-auto flex flex-row">
        <div className="flex flex-col">
        {value2=="belum"? (ambilJad.map((jadwal: any, index: any) => (
          <div className="flex flex-row border-black border-b" key={index}>
            <div className="flex flex-col text-sm w-5/6">
            <p>{index+1}. Nama : {jadwal.fullName}</p>
            <p>Stage : {jadwal.stage}</p>
            <p>Tgl. Jadwal : {new Date(jadwal.tanggal).toLocaleDateString('en-GB')}</p>
            <p>Alamat : {jadwal.tujuan}</p>
            <p>Note: {jadwal.note}</p>
            </div>
            <div className="flex flex-col items-end">
              <div className='mb-1 mt-1'>
                <Newedit berubah={(cek: any) => (setEdit(cek))} kdjadwal={jadwal.kdjadwal} fullName={jadwal.fullName} tanggal={jadwal.tanggal} stage={jadwal.stage} custCd={jadwal.custCd} note={jadwal.note} username={username} tujuan={jadwal.tujuan} lat={jadwal.latitude} long={jadwal.longitude}/>
              </div>
                    <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                        <div role="button" className="mb-1 bg-blue-500 w-full text-white px-5 py-2 rounded-full hover:bg-blue-600">
                                          <p className='text-xs text-center'>DEL</p>
                                        </div>
                                     </AlertDialogTrigger>
                                  <AlertDialogContent>
                                    <AlertDialogHeader>
                                        <AlertDialogTitle>Apakah kamu yakin untuk menghapus jadwal visit tanggal {new Date(jadwal.tanggal).toLocaleDateString('en-GB')} ke {jadwal.fullName} ?</AlertDialogTitle>
                                        <AlertDialogDescription>
                                             Konfirmasi untuk menghapus jadwal visit.
                                        </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                       <AlertDialogCancel className="border-black">Cancel</AlertDialogCancel>
                                        <AlertDialogAction onClick={() => {delet(jadwal.kdjadwal)}} >Ok</AlertDialogAction>
                                    </AlertDialogFooter>
                                  </AlertDialogContent>
                    </AlertDialog>      
              <div>
                <MyVisit berubah={(val: string) => setUbah(val)} kdjadvis={jadwal.kdjadwal} fullName={jadwal.fullName} stage={jadwal.stage} custCd={jadwal.custCd} username={username} tujuan={jadwal.tujuan}/>
              </div>
            </div>
          </div>
        ))):(ambilJad.map((jadwal: any, index: any) => (
          <div className="flex flex-row border-black border-b" key={index}>
            <div className="flex flex-col text-sm w-5/6">
            <p>{index+1}. Nama : {jadwal.fullName}</p>
            <p>Stage : {jadwal.stage}</p>
            <p>Tgl. Jadwal : {new Date(jadwal.tanggal).toLocaleDateString('en-GB')}</p>
            <p>Alamat : {jadwal.tujuan}</p>
            <p className="border border-black rounded-[5px] p-1 m-1">Tgl. Visit : {new Date(jadwal.tanggal2).toLocaleDateString('en-GB')}<br/>Checkin : {jadwal.checkin}<br/>
               Checkout : {jadwal.checkout}
            </p>
            </div>
            <div className="flex flex-col items-end mt-1">   
              <div>
                <Foto foto={jadwal.foto} bukti={jadwal.bukti} lat={jadwal.latitude} long={jadwal.longitude}/>
              </div>
              <div>
                <Report idkunjungan={jadwal.idkunjungan} tglVisit={jadwal.tanggal2} custCd={jadwal.custCd} fullName={jadwal.fullName} stage={jadwal.stage} username={username}/>
              </div>
              <div>
                <MyVisit berubah={(val: string) => setUbah(val)} kdjadvis={jadwal.kdjadwal} fullName={jadwal.fullName} stage={jadwal.stage} custCd={jadwal.custCd} username={username} tujuan={jadwal.tujuan}/>
              </div>
            </div>
          </div>
        )))}
        </div>
      </div>
   
    </>
  )
}

export default Visit