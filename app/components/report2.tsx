'use client'

import { Label } from "@/components/ui/label"
import { useEffect, useState } from "react"
import {
  RadioGroup,
  RadioGroupItem,
} from "@/components/ui/radio-group"
import { Button } from "@/components/ui/button";
import { ambilAllCanvassing, ambilAllInquiryHead, ambilAllPoHead, ambilAllQuotationHead } from "../actions/auth_actions";
import { Canvassing2 } from "./canvassing2"
import { Inquiry2 } from "./inquiry2";
import { Quotation2} from "./quotation2"
import { Po2 } from "./po2"
import { toast } from "@/components/ui/use-toast"
import { CustomerReport } from "./periode/customer";
import { KunjunganPertanggal } from "./periode/kunjungan";
import { ProyekPertanggal } from "./periode/proyek";
import { CanvasPertanggal } from "./periode/canvass";
import { InquiryPertanggal } from "./periode/inquiry";
import { QuotationPertanggal } from "./periode/quotation";
import { PoPertanggal } from "./periode/po";
//1. Langkah buat ambil username sistem
//import { getUsername } from "../username"
import { ambilArea, ambilCabang, ambilJabatan } from "@/app/actions/auth_actions"
//1


export function ReportUtama({username} : any) {
   const [value, setValue] = useState('');
   const [value2, setValue2] = useState('');
   const [canvassing, setCanvassing] = useState([{}]);
   const [inquiry, setInquiry] = useState([{}]);
   const [quotation, setQuotation] = useState([{}]);
   const [po, setPo] = useState([{}]);
   const [berubah, setBerubah] = useState<String | Number>(0)
   const [berubah2, setBerubah2] = useState<String | Number>(0)
   const [berubah3, setBerubah3] = useState<String | Number>(0)
   const [berubah4, setBerubah4] = useState<String | Number>(0)
   const pilihReport = (val: string) => {
    if (val == 'Canvass') {
        setValue('Canvass')
    } else if (val == 'Inquiry') {
        setValue('Inquiry')
    } else if (val == 'Quotation') {
        setValue('Quotation')
    } else if (val == 'PO') {
        setValue('PO')
    } else if (val == 'Lainnya') {
        setValue('Lainnya')
    }
   }
{/* 
    const pilihReport2 = (val: string) => {
    if (val == 'Customer') {
        setValue2('Customer')
    } else if (val == 'Jadwal') {
        setValue2('Jadwal')
    } else if (val == 'Kunjungan') {
        setValue2('Kunjungan')
    } else if (val == 'Proyek') {
        setValue2('Proyek')
    } else if (val == 'Canvass') {
        setValue2('Canvass')
     } else if (val == 'Inquiry') {
        setValue2('Inquiry')
     } else if (val == 'Quotation') {
        setValue2('Quotation')
     } else if (val == 'PO') {
        setValue2('PO')    
    }
   }
  */}
   useEffect(() => {
    const ambilCanvass = async () => {
      try {
          const canvass = await ambilAllCanvassing(username)
          setCanvassing(canvass)
      } catch (err) {
          console.error("Gagal mengambil data canvassing")
      }
    }    
    ambilCanvass()
   },[berubah])

   useEffect(() => {
    const ambilInquiry = async () => {
      try {
          const inq = await ambilAllInquiryHead(username)
          setInquiry(inq)
      } catch (err) {
          console.error("Gagal mengambil data inquiry")
      }
    }
    ambilInquiry()
   },[berubah2])

   useEffect(() => {
    const ambilQuotation = async () => {
      try {
          const quote = await ambilAllQuotationHead(username)
          setQuotation(quote)
      } catch (err) {
          console.error("Gagal mengambil data quote")
      }
    }
    ambilQuotation()
   },[berubah3])

   useEffect(() => {
    const ambilPo = async () => {
      try {
          const purc = await ambilAllPoHead(username)
          setPo(purc)
      } catch (err) {
          console.error("Gagal mengambil data PO")
      }
    }
    ambilPo()
   },[berubah4])
//2
  const [ambilData, setAmbilData] = useState("all")
  const [area, setArea] = useState<any>("")
  const [cabang, setCabang] = useState<any>("")
{/* 
  const [userName, setUserName] = useState<any>("")
  useEffect(() => {
    getUsername().then(setUsername)
  }, [])
*/}
  useEffect(() => {
    const cekJabatan = async () => {
    try {
      const jabatan = await ambilJabatan(username)
      const area = await ambilArea(username)
      setArea(area)
      const cabang = await ambilCabang(username)
      setCabang(cabang)
      if (jabatan==="Sales") {
        setAmbilData("username")
      } else if (jabatan==="Admin IT" || jabatan==="Price Control" || jabatan==="Leader Lainnya" || jabatan==="Direktur Utama" || jabatan==="Direktur" || jabatan==="General Manager" || jabatan==="Deputy General Manager") {
        setAmbilData("all")
      } else if (jabatan==="Supervisor" || jabatan==="Branch Manager" || jabatan==="Kepala Cabang") {
        setAmbilData("cabang")
      } else {
        setAmbilData("area")
      }
    } catch (err) {
      console.error("Gagal mengambil data jabatan")
    }
  }
    cekJabatan()
  }, [username])
//2    
return (
<>
  {value === 'Canvass'?(
    <div>
    <p className="flex font-semibold items-center justify-center">Laporan Canvass</p>
    <div className="border m-1 p-1 border-black rounded-[8px] h-[300px] overflow-y-auto">
      {canvassing.map((item : any, index) => (
                  <div key={index} className="flex flex-row gap-2 text-sm justify-between border-b border-black">
                    <div className="flex flex-col">
                    <p>{index + 1}. Id Canvas : &nbsp;{item.namaCan}</p> 
                    <p>Tgl.Canvas &nbsp;&nbsp;: &nbsp;{new Date(item.tglCanvas).toLocaleDateString('en-GB')}</p> 
                    <p>Customer&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: &nbsp;{item.fullName}</p>  
                    <div className="p-1 w-[80px] ml-12">
                    <Canvassing2 berubah={(data: any) => {
                      setBerubah(data)
                      }} canvasCode={item.canvasCode} idkunjungan={item.idKunjungan} tglVisit={new Date()} custCd={item.custCd} fullName={item.fullName} username={item.userName}/>  
                    </div>           
                    </div>
                  </div>
                )
      )}
    </div>
    <div className="mb-2 mt-2">
    <Canvassing2 berubah={(data: any) => setBerubah(data) } canvasCode={""} idkunjungan={""} tglVisit={new Date()} custCd={""} fullName={""} username={username}/>   
    </div>
    <Button type="button" className="w-full" onClick={() => setValue("")}>Close</Button>
    </div>
):(<div>{value === 'Inquiry'?(
  <div>
    <p className="flex font-semibold items-center justify-center">Laporan Inquiry</p>
     <div className="border m-1 p-1 border-black rounded-[8px] h-[300px] overflow-y-auto">
      {inquiry.map((item : any, index) => (
                  <div key={index} className="flex flex-row gap-2 text-sm justify-between border-b border-black">
                    <div className="flex flex-col">
                    <p>{index + 1}. Id Inquiry &nbsp;: &nbsp;{item.namaInq}</p> 
                    <p>Tgl.Inquiry &nbsp;&nbsp; : &nbsp;{new Date(item.tglInq).toLocaleDateString('en-GB')}</p> 
                    <p>Customer&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: &nbsp;{item.fullName}</p>
                     <div className="p-1 w-[80px] ml-12">
                    <Inquiry2 berubah={(val: any) => setBerubah2(val)} inqCode={item.inqCode} idkunjungan={item.idKunjungan} tglVisit={new Date()} custCd={item.custCd} fullName={item.fullName} username={item.userName}/>     
                    </div>
                    </div>
                  </div>
                )
      )}
    </div>
     <div className="mb-2 mt-2">
    <Inquiry2 berubah={(val: any) => setBerubah2(val)} inqCode={""} idkunjungan={""} tglVisit={new Date()} custCd={""} fullName={""} username={username}/>   
    </div>
    <Button type="button" className="w-full" onClick={() => setValue("")}>Close</Button>
    </div>
):(<div>{value === 'Quotation'?(
  <div>
    <p className="flex font-semibold items-center justify-center">Laporan Quotation</p>
     <div className="border m-1 p-1 border-black rounded-[8px] h-[300px] overflow-y-auto">
      {quotation.map((item : any, index) => (
                  <div key={index} className="flex flex-row gap-2 text-sm justify-between border-b border-black">
                    <div className="flex flex-col">
                    <p>{index + 1}. Id Quote &nbsp;: &nbsp;{item.namaQuo}</p> 
                    <p>Tgl.Quote &nbsp;&nbsp; : &nbsp;{new Date(item.tglQuote).toLocaleDateString('en-GB')}</p> 
                    <p>Customer&nbsp;&nbsp;&nbsp;&nbsp;: &nbsp;{item.fullName}</p>
                    <div className="p-1 w-[80px] ml-12">
                    <Quotation2 berubahdata={(val: any) => setBerubah3(val)} quoteCode={item.quoteCode} tglVisit={new Date()} custCd={item.custCd} fullName={item.fullName} username={item.userName}/>     
                    </div>
                    </div>
                  </div>
                )
      )}
    </div>
     <div className="mb-2 mt-2">
    <Quotation2 berubahdata={(val: any) => setBerubah3(val)} quoteCode={""} tglVisit={new Date()} custCd={""} fullName={""} username={username}/>   
    </div>
    <Button type="button" className="w-full" onClick={() => setValue("")}>Close</Button>
    </div>
):(<div>{value === 'PO'?(
  <div>
    <p className="flex font-semibold items-center justify-center">Laporan PO</p>
     <div className="border m-1 p-1 border-black rounded-[8px] h-[300px] overflow-y-auto">
      {po.map((item : any, index) => (
                  <div key={index} className="flex flex-row gap-2 text-sm justify-between border-b border-black">
                    <div className="flex flex-col">
                    <p>{index + 1}. No. PO &nbsp;: &nbsp;{item.nomorPo}</p> 
                    <p>Tgl. PO &nbsp;&nbsp;&nbsp;&nbsp; : &nbsp;{new Date(item.tglPo).toLocaleDateString('en-GB')}</p> 
                    <p>Customer &nbsp;: &nbsp;{item.fullName}</p>
                    <div className="p-1 w-[80px] ml-12">
                    <Po2 berubahdata={(val: any) => setBerubah4(val)} poCode={item.poCode} tglVisit={new Date()} custCd={item.custCd} fullName={item.fullName} username={item.userName}/>   
                    </div> 
                    </div>                 
                  </div>
                )
      )}
    </div>
     <div className="mb-2 mt-2">
    <Po2 berubahdata={(val: any) => setBerubah4(val)} poCode={""} tglVisit={new Date()} custCd={""} fullName={""} username={username}/>      
    </div>
    <Button type="button" className="w-full" onClick={() => setValue("")}>Close</Button>
    </div>
):(<div>{value === 'Lainnya'?(
  <div className="grid gap-2 border border-black rounded-[8px] w-full items-center justify-center ">
    <div className="m-1 p-1 flex-col gap-1 w-full">
      <CustomerReport username={username} cabang={cabang} area={area} ambilData={ambilData}/>
      <KunjunganPertanggal username={username} cabang={cabang} area={area} ambilData={ambilData}/>
      <ProyekPertanggal username={username} cabang={cabang} area={area} ambilData={ambilData}/>
      <CanvasPertanggal username={username} cabang={cabang} area={area} ambilData={ambilData}/>
      <InquiryPertanggal username={username} cabang={cabang} area={area} ambilData={ambilData}/>
      <QuotationPertanggal username={username} cabang={cabang} area={area} ambilData={ambilData}/>
      <PoPertanggal username={username} cabang={cabang} area={area} ambilData={ambilData}/>
      <Button className="w-full m-2 p-2 border-black"  variant="outline" onClick={() => setValue('Kembali')}>Kembali</Button>            
    </div>
  </div>
):(<div className="grid gap-4">
            <RadioGroup defaultValue={value} onValueChange={pilihReport}>
                <div className="flex items-center gap-3">
                    <RadioGroupItem value="Canvass" id="r111" />
                     <Label htmlFor="r111">Laporan Canvassing</Label>
                 </div>
                 <div className="flex items-center gap-3">
                     <RadioGroupItem value="Inquiry" id="r2222" />
                     <Label htmlFor="r2222">Laporan Inquiry</Label>
                 </div>
                 <div className="flex items-center gap-3">
                    <RadioGroupItem value="Quotation" id="r3333" />
                    <Label htmlFor="r3333">Laporan Quotation</Label>
                 </div>
                 <div className="flex items-center gap-3">
                    <RadioGroupItem value="PO" id="r3444" />
                    <Label htmlFor="r3444">Laporan PO</Label>
                 </div>
                 <div className="flex items-center gap-3">
                    <RadioGroupItem value="Lainnya" id="r5555" />
                    <Label htmlFor="r3444">Export ke Excel</Label>
                 </div>
            </RadioGroup>
          </div>)}</div>)}</div>)}</div>)}</div>)}
</>
  )
}
