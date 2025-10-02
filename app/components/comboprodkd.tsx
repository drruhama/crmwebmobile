"use client"

import * as React from "react"
import { Combobox, ComboboxButton, ComboboxInput, ComboboxOption, ComboboxOptions } from '@headlessui/react';
import {ChevronDownIcon } from '@heroicons/react/20/solid'
import { ambilProduk, ambilProduk2 } from "../actions/auth_actions"

type Produk = {
  value: string
  label: string
  nama: string
  harga: number | null
}


export function Comboprodkd({reset, kodebrg, namabrg, hargabrg, kodebarang} : any) {
 // const [open, setOpen] = React.useState(false)
 // const [value, setValue] = React.useState(val)
  const [ambilProd, setAmbilProd] = React.useState<Produk[]>([{
    value:"",
    label:"",
    nama:"",
    harga: 0
  }])
  const [selected, setSelected] = React.useState<Produk[]| null>([]);
  React.useEffect(() => {
    const fetchData = async () => {
      try {
        const ambilprod = await ambilProduk2()
        setAmbilProd(ambilprod)
      } catch (err) {
        console.error("Gagal mengambil data produk:", err)
      }
    }
      fetchData();
  }, [])

  React.useEffect(() => {
    setSelected(kodebarang)
  }, [kodebarang])

  React.useEffect(() => {
    if (!kodebarang || kodebarang == "") {
      setSelected([])
    } else {
      setSelected(kodebarang)
    }   
  }, [reset])
   
  const [query, setQuery] = React.useState('');
  const filteredData = React.useMemo(() => {
    if (query === '') return ambilProd.slice(0, 100) // initial limit for performance
    return ambilProd
      .filter((user) =>
        user.label.toLowerCase().includes(query.toLowerCase())
      )
      .slice(0, 100) // limit results shown
  }, [query, ambilProd])
 
  
  const filteredOptions =
    query === ''
      ? filteredData
      : filteredData.filter((option) =>
          option.label.toLowerCase().includes(query.toLowerCase())
        );

  return (
   <div className="w-full">
      <Combobox value={selected} onChange={(val:any) => {val?(
            setSelected(val.label),
            namabrg(val.nama),
            hargabrg(val.harga),
            kodebrg(val.value)):(console.log("null"))          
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
