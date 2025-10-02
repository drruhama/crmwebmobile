'use client'
import * as XLSX from 'xlsx';
import { Button } from '@/components/ui/button';
//import { join } from 'path';
//import { cwd } from 'process';
import { useState } from 'react';

export default function CanXls({ambilCanvas} : any) { 
  const [nama, setNama] = useState ('Excel') 
  return ( 
    <>
    <div className='w-full'>
<Button className="w-full mb-2" onClick={async () => {
    /* fetch JSON data and parse */
    setNama('memproses..')
    //const url = "http://localhost:3000/api/tampil/route";
    //const url ="../../api/canvass/route"
    //const raw_data = await (await fetch(url)).json();
  
    /* filter for the Presidents */
    //const prez = raw_data.filter(row => row.terms.some(term => term.type === "prez"));
  
    /* sort by first presidential term 
    prez.forEach(row => row.start = row.terms.find(term => term.type === "prez").start);
    prez.sort((l,r) => l.start.localeCompare(r.start));
  */
    /* flatten objects */
    //di excell juga bisa datatype nya diubah menjadi custom hh:mm utk manipulasi waktu string
    //const rows = raw_data.map((row: any) => ({
     const rows = ambilCanvas.map((row: any) => ({
              area: row.area,
              cabang: row.cabang,
              salesName: row.salesName,
              namaCan: row.namaCan,
              tglCanvas: row.tglCanvas,
              metode: row.metode,
              fullName: row.fullName,
              tujuan: row.tujuan,
              hasil: row.hasil,
              namaPic: row.namaPic,
              jabatanPic: row.jabatanPic,
              noKontak: row.noKontak,
              idVisit: !row.idKunjungan ? "Non Kunjungan" : "Kunjungan",
              note: row.note
      //Working: row.ClockOut ? Number((row.ClockOut).substring(0,2))-Number((row.ClockIn).substring(0,2)) : "",//+":"+(Number((row.ClockOut).substring(3))-Number((row.ClockIn).substring(3))),
     // StatusHadir: !row.ClockIn ? "Hadir" : "Tidak Hadir",
    }));

    /* generate worksheet and workbook */
    const worksheet = XLSX.utils.json_to_sheet(rows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Canvass");
  
    /* fix headers */
    XLSX.utils.sheet_add_aoa(worksheet, [["Area", "Cabang", "Nama Sales", "ID Canvass", "Tgl Canvass", "Metode", "Nama Customer", "Tujuan", "Hasil", "Nama PIC", "Jabatan PIC","No Kontak PIC","Status", "Note"]], { origin: "A1" });
  
    /* calculate column width */
   // const max_width = rows.reduce((w, r) => Math.max(w, r.employeId.length), 10);
   // worksheet["!cols"] = [ { wch: max_width } ];
  
    /* create an XLSX file and try to save to Presidents.xlsx */
    XLSX.writeFile(workbook, "Canvass.xlsx", { compression: true });
    setNama('Excel')
  }}><b>{nama}</b></Button> 
  </div>
  </>
); }