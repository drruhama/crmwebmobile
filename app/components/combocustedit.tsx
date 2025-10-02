"use client"

import * as React from "react"
import { Combobox, ComboboxButton, ComboboxInput, ComboboxOption, ComboboxOptions } from '@headlessui/react';
import {ChevronDownIcon } from '@heroicons/react/20/solid'
import { ambilCustomer } from "../actions/auth_actions"

type Customer = {
  value: string
  label: string
  alamat: string
  lat: string
  longi: string
}


export function Combocustedit({custId, username, val, tujuan, lat, long} : any) {
 // const [open, setOpen] = React.useState(false)
 // const [value, setValue] = React.useState(val)
  const [ambilCust, setAmbilCust] = React.useState<Customer[]>([{
    value:"",
    label:"",
    alamat:"",
    lat:"",
    longi:""
  }])
  const [selected, setSelected] = React.useState<Customer[]| null>(val);
  React.useEffect(() => {
    const fetchData = async () => {
      try {
        const ambilcust = await ambilCustomer(username)
        setAmbilCust(ambilcust)
       
      } catch (err) {
        console.error("Gagal mengambil data customer:", err)
      }
    }
      fetchData();
  }, [])
 
  const [query, setQuery] = React.useState('');
  const filteredOptions =
    query === ''
      ? ambilCust
      : ambilCust.filter((option) =>
          option.label.toLowerCase().includes(query.toLowerCase())
        );

  return (
   <div className="w-full">
      <Combobox value={selected} onChange={(val:any) => {val?(
            setSelected(val.label),
        //onSelect(val);
            custId(val.value),
            tujuan(val.alamat),
            lat(Number(val.lat)),
            long(Number(val.longi))
          ):(console.log("null"))          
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
