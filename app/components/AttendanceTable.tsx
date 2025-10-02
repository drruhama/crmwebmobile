'use client'

import React, { useState} from "react";
import * as XLSX from "xlsx";
import { Button } from "@/components/ui/button";
import { attendanceTable } from "../lib/db/schema";
import { AttProps, createbulkAttendance, deleteAttendance } from "../actions/auth_actions";


export default function AttendanceTable({attendances, username} : any) {
    //file
    const [file, setFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const [jsonData, setJsonData] = useState("");
    console.log(file);
    // json stringified (purpose of previewing)
    function previewData() {
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const data = e.target?.result;
                if (data) {
                    const workbook = XLSX.read(data, { type: "binary"});
                    const sheetName = workbook.SheetNames[0];
                    const workSheet = workbook.Sheets[sheetName];
                    const json = XLSX.utils.sheet_to_json(workSheet)
                    setJsonData(JSON.stringify(json, null, 2))
                    
                }
            }
            reader.readAsBinaryString(file)
        }
    }

    function importData() {
        if (file) {
            setLoading(true);
            const reader = new FileReader();
            reader.onload = async(e) => {
                const data = e.target?.result;
                if (data) {
                    const workbook = XLSX.read(data, { type: "binary"});
                    const sheetName = workbook.SheetNames[0];
                    const workSheet = workbook.Sheets[sheetName];
                    const json: AttProps[] = XLSX.utils.sheet_to_json(workSheet)
                    try { 
                        await createbulkAttendance(json, username)
                        setLoading(false)
                    } catch (error) {
                      console.log(error)  
                    }
                }
            }
            reader.readAsBinaryString(file)
        }
    }

    async function deleteData() {
        try {
            await deleteAttendance()
        } catch (error) {
            console.log(error)
        }
    }

    return (
       <div className="py-2">
         <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white" htmlFor="file_input">Upload file</label>   
         <div className="flex items-center mb-2 gap-3">                
           <div className="w-full">          
              <input className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 dark:text-gray-400 focus:outline-none dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400" id="file_input" type="file" accept=".xls,.xlsx" onChange={(e)=>setFile(e.target.files?e.target.files[0]:null)} />
            </div>
            <Button className="bg-red-400" onClick={importData}>Upload</Button>      
        </div>
        <pre>{jsonData}</pre>
        {
            loading?(
                <p>Sedang menyimpan data, harap ditunggu..</p>
            ):(
                <div className="relative overflow-x-auto overflow-y-auto h-[350px] w-[350px]">
    {attendances&&attendances.length>0 &&
    <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
                <th scope="col" className="px-2 py-2">
                    Nama Lengkap Customer
                </th>
                <th scope="col" className="px-2 py-2">
                    Tier
                </th>
                <th scope="col" className="px-2 py-2">
                    Type
                </th>
                <th scope="col" className="px-2 py-2">
                    Provinsi
                </th>
                 <th scope="col" className="px-2 py-2">
                    Kabupaten Kota
                </th>
                <th scope="col" className="px-2 py-2">
                    Kecamatan
                </th>
                <th scope="col" className="px-2 py-2">
                    Kelurahan Desa
                </th>
                <th scope="col" className="px-2 py-2">
                    Alamat
                </th>
                <th scope="col" className="px-2 py-2">
                    Phone 1
                </th>
                <th scope="col" className="px-2 py-2">
                    Phone 2
                </th>
                <th scope="col" className="px-2 py-3">
                    Email
                </th>
                <th scope="col" className="px-2 py-2">
                    Note
                </th>
                 <th scope="col" className="px-2 py-2">
                    Remark
                </th>
                <th scope="col" className="px-2 py-2">
                    Target
                </th>
                <th scope="col" className="px-2 py-2">
                    Latitude
                </th>
                <th scope="col" className="px-2 py-2">
                    Longitude
                </th>
            </tr>
        </thead>
        <tbody>
            {attendances.map((attendance : any)=>{
                return(
                    <tr key={attendance.custCode} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                <th scope="row" className="px-2 py-2 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                {attendance.fullName}
                </th>
                <td className="px-2 py-2">
                {attendance.tier}
                </td>
                <td className="px-2 py-2">
                {attendance.type}
                </td>
                <td className="px-2 py-2">
                {attendance.provinsi}
                </td>
                 <td className="px-2 py-2">
                {attendance.kabKota}
                </td>
                <td className="px-2 py-2">
                {attendance.kecamatan}
                </td>
                <td className="px-2 py-2">
                {attendance.kelurahDs}
                </td>
                 <td className="px-2 py-2">
                {attendance.alamat}
                </td>
                <td className="px-2 py-2">
                {attendance.phone1}
                </td>
                <td className="px-2 py-2">
                {attendance.phone2}
                </td>
                 <td className="px-2 py-2">
                {attendance.email}
                </td>
                <td className="px-2 py-2">
                {attendance.note}
                </td>
                <td className="px-2 py-2">
                {attendance.remark}
                </td>
                 <td className="px-2 py-2">
                {attendance.target}
                </td>
                <td className="px-2 py-2">
                {attendance.lat}
                </td>
                <td className="px-2 py-2">
                {attendance.longi}
                </td>
            </tr>        
                )
            })}
    
        </tbody>
    </table>}
</div>
            )
        }

       </div>
    );
};