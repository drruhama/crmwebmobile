// app/page.tsx or app/page.jsx

'use client'; // Required for client-side interaction

import { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { any } from 'zod';

export default function Tanggalan({tgljadwal} : any) {
  const [selectedDate, setSelectedDate] = useState(new Date());
  return (
    <main>     
         <DatePicker className='border border-black rounded-[5px] pl-4 p-2'
        selected={selectedDate}
        onChange={(date : any) => {
          setSelectedDate(date)
          tgljadwal(date)
        }}
        dateFormat="dd-MM-yyyy"
        placeholderText="Pilih tanggal kunjungan"
      />
    </main>
  );
}
