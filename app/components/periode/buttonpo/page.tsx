'use client'
import * as XLSX from 'xlsx';
import { Button } from '@/components/ui/button';
//import { join } from 'path';
//import { cwd } from 'process';
import { useState } from 'react';

export default function PoXls({ambilPo} : any) { 
  const [nama, setNama] = useState ('Excel')
  return ( 
    <>
    <div className='mb-2'>
<Button className="w-full" onClick={async () => {
    /* fetch JSON data and parse */
    setNama('memproses..')
    //const url = "http://localhost:3000/api/tampil/route";
    //const test = "gani.praditya@arita.co.id"
    //const url =`../../api/po/route?userName=${test}`
    //const url ="../../api/po/route"
   // const raw_data = await (await fetch(url)).json();
  
    /* filter for the Presidents */
    //const prez = raw_data.filter(row => row.terms.some(term => term.type === "prez"));
  
    /* sort by first presidential term 
    prez.forEach(row => row.start = row.terms.find(term => term.type === "prez").start);
    prez.sort((l,r) => l.start.localeCompare(r.start));
  */
    /* flatten objects */
    //di excell juga bisa datatype nya diubah menjadi custom hh:mm utk manipulasi waktu string
  //  const rows = raw_data.map((row: any) => ({
    const rows = ambilPo.map((row: any) => ({  
                      area: row.area,
                      cabang: row.cabang,
                      salesName: row.salesName,                     
                      namaPo: row.namaPo,
                      nomorPo: row.nomorPo,
                      tglPo: row.tglPo,
                      payment: row.payment,
                      delivery: row.delivery,
                      fullName: row.fullName,
                      namaPic: row.namaPic,
                      jabatanPic: row.jabatanPic,
                      noKontak: row.noKontak,
                    //  namaProyek: projectTable.nama,
                      idVisit: row.idVisit,
                      note: row.note,
                      approval: row.approval,
                      approveAt: row.approveAt,
                      approver: row.approver,
                      discount: row.discount,
                      vat: row.vat,
                      total: row.total
    }));

    /* generate worksheet and workbook */
    const worksheet = XLSX.utils.json_to_sheet(rows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "PO");
  
    /* fix headers */
    XLSX.utils.sheet_add_aoa(worksheet, [["Area", "Cabang", "Nama Sales", "ID PO", "Nomor PO", "Tgl PO", "Payment", "Delivery", "Nama Customer", "Nama PIC", "Jabatan PIC", "No Kontak PIC", "Status", "Note", "Approval", "Approve At", "Approver", "Diskon", "PPN", "Total"]], { origin: "A1" });
  
    /* calculate column width */
   // const max_width = rows.reduce((w, r) => Math.max(w, r.employeId.length), 10);
   // worksheet["!cols"] = [ { wch: max_width } ];
  
    /* create an XLSX file and try to save to Presidents.xlsx */
    XLSX.writeFile(workbook, "PO.xlsx", { compression: true });
    setNama('Excel')
  }}><b>{nama}</b></Button> 
  </div>
  </>
); }