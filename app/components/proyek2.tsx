"use client"

import * as React from "react"
import { Combobox, ComboboxButton, ComboboxInput, ComboboxOption, ComboboxOptions } from '@headlessui/react';
import {ChevronDownIcon } from '@heroicons/react/20/solid'
import { ambilProyek2 } from "../actions/auth_actions";
import { ambilProyek, ambilProyek3, ambilProyek4, ambilProyek5 } from "../actions/auth_actions";

type Proyek = {
  value: string
  label: string
}


export function Combopyk2({update, username, kodeProyek, namaProyek, dari, custCd} : any) {
 // const [open, setOpen] = React.useState(false)
 // const [value, setValue] = React.useState(val)
  const [ambilPyk, setAmbilPyk] = React.useState<Proyek[]>([{
    value:"",
    label:""
  }])
  const [selected, setSelected] = React.useState<Proyek[]| null>([]);
  React.useEffect(() => {
    const fetchData = async () => {
       const fetchData = async () => {
            try {
             if (!custCd || custCd.length === 0) {
                const ambilproyek = await ambilProyek(username)
                setAmbilPyk(ambilproyek)
             } else {
              if (dari === "inquiry") {
                console.log('dari inquriy')
                const ambilproyek3: any = await ambilProyek3(custCd)
                  if (ambilproyek3.length === 0) {
                    const ambilproyek = await ambilProyek(username)
                    setAmbilPyk(ambilproyek)
                   } else {
                    setAmbilPyk(ambilproyek3)
                   }
              } else if (dari === "quotation") {
                const ambilproyek4 : any = await ambilProyek4(custCd)
                 if (ambilproyek4.length === 0) {
                  const ambilproyek3 : any = await ambilProyek3(custCd)
                   if (ambilproyek3.length === 0) {
                    const ambilproyek = await ambilProyek(username)
                    setAmbilPyk(ambilproyek)
                   } else {
                    setAmbilPyk(ambilproyek3)
                   }
                } else {
                  setAmbilPyk(ambilproyek4)
                }
              } else if (dari === "po") {
                const ambilproyek5 : any = await ambilProyek5(custCd)
                  if (ambilproyek5.length === 0) {
                  const ambilproyek4 : any = await ambilProyek4(custCd)
                  if (ambilproyek4.length === 0) {
                    const ambilproyek3 : any = await ambilProyek3(custCd)
                      if (ambilproyek3.length === 0) {
                        const ambilproyek = await ambilProyek(username)
                        setAmbilPyk(ambilproyek)
                      } else {
                        setAmbilPyk(ambilproyek3)
                      }
                  } else {
                    setAmbilPyk(ambilproyek4)
                  }
                } else {
                  setAmbilPyk(ambilproyek5)
                }
              } else {
                const ambilproyek = await ambilProyek(username)
                setAmbilPyk(ambilproyek)
              }
             }      
            } catch (err) {
              console.error("Gagal mengambil data proyek:", err)
            }
          }
            fetchData();
    }
      fetchData();
  }, [update, custCd])

   React.useEffect(() => {
   setSelected(namaProyek)
  }, [namaProyek])
 
  const [query, setQuery] = React.useState('');
  const filteredOptions =
    query === ''
      ? ambilPyk
      : ambilPyk.filter((option) =>
          option.label.toLowerCase().includes(query.toLowerCase())
        );

  return (
   <div className="w-full text-sm">
      <Combobox value={selected} onChange={(val:any) => {val?(
            setSelected(val.label),
            kodeProyek(val.value)):(console.log("null"))          
      }}>
        <div className="relative">
          <ComboboxInput
            className="w-full border border-black rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Cari..."
            onChange={(event) => setQuery(event.target.value)}
          />
          <ComboboxButton className="group absolute inset-y-0 right-0 px-2.5">
            <ChevronDownIcon className="size-4 fill-black/60 group-data-hover:fill-white" />
          </ComboboxButton>

          <ComboboxOptions className="absolute mt-1 max-h-60 w-full overflow-auto rounded-md bg-white border border-gray-200 shadow-lg z-10">
            {filteredOptions.length === 0 ? (
              <div className="px-4 py-2 text-gray-500">Tidak ditemukan</div>
            ) : (
              filteredOptions.map((option, index) => (
                <ComboboxOption
                  key={index}
                  value={option}
                  className={({ active }) =>
                    `cursor-pointer px-4 py-2 ${
                      active ? 'bg-blue-500 text-white' : ''
                    }`
                  }
                >
                  {option.label}
                </ComboboxOption>
              ))
            )}
          </ComboboxOptions>
        </div>
      </Combobox>
    </div>
  )
}
