'use client'
import * as XLSX from 'xlsx';
import { Button } from '@/components/ui/button';
//import { join } from 'path';
//import { cwd } from 'process';
import { useState } from 'react'; 

export default function VisXls({ambilKunjungan} : any) {
  const [nama, setNama] = useState ('Excel') 
  return ( 
    <>
    <div className='w-full'>
<Button className="w-full mb-2" onClick={async () => {
    /* fetch JSON data and parse */
    setNama('memproses..')
    //const url = "http://localhost:3000/api/tampil/route";
  //const url ="../../api/visit/route"
  //const raw_data = await (await fetch(url)).json();
   // const rows = raw_data.map((row: any) => ({
    const rows = ambilKunjungan.map((row: any) => ({
      area: row.area,
      cabang: row.cabang,
      salesName: row.salesName,
      tglVisit: row.tglVisit,
      stage: row.stage,
      fullName: row.fullName,
      tujuan: row.tujuan,
      checkIn: row.checkIn,
      checkOut: row.checkOut,
      buktiActivity: row.buktiActivity,
      latAkhir: row.latAkhir,
      longAkhir: row.longAkhir,
      lokasi: row.lokasi
    }));

    /* generate worksheet and workbook */
    const worksheet = XLSX.utils.json_to_sheet(rows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Kunjungan");
  
    /* fix headers */
    XLSX.utils.sheet_add_aoa(worksheet, [["Area", "Cabang", "Nama Sales", "Tgl Kunjungan", "Stage", "Nama Customer", "Alamat Kunjungan", "Check In", "Check Out", "Foto Bukti Kunjungan", "Latitude", "Longitude","Lokasi Reverse Geotagging"]], { origin: "A1" });
  
    /* calculate column width */
   // const max_width = rows.reduce((w, r) => Math.max(w, r.employeId.length), 10);
   // worksheet["!cols"] = [ { wch: max_width } ];
  
    /* create an XLSX file and try to save to Presidents.xlsx */
    XLSX.writeFile(workbook, "Kunjungan.xlsx", { compression: true });
    setNama('Excel')
  }}><b>{nama}</b></Button> 
  </div>
  </>
); }