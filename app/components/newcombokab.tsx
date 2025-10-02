"use client"

import * as React from "react"
import { Combobox, ComboboxButton, ComboboxInput, ComboboxOption, ComboboxOptions } from '@headlessui/react';
import {ChevronDownIcon } from '@heroicons/react/20/solid'
import axios from "axios";

type Kabupaten = {
  id: string
  name: string
}

interface ComboKabProps {
  defValue: string
  kabupaten: (value: string) => void
  idkab: (value: string) => void
  provinsi: string
}

export function NewComboKab({defValue, kabupaten,idkab,provinsi} : ComboKabProps) {
  const [selected, setSelected] = React.useState<Kabupaten[]| any>(defValue);
  const [dataKab, setDataKab] = React.useState<{ id: string; name: string }[]>([])
  const API_URL =
    `https://api.binderbyte.com/wilayah/kabupaten?api_key=ddc97f094cea70c05557331f7a5a4305d542f39816f4a18287d5e0ec126d4c1e&id_provinsi=${provinsi}`

  React.useEffect(() => {
    const fetchData = async () => {
      console.log('isinedefaultvalue:',defValue)
      if (provinsi=="") {
        setDataKab([])
      } else {
        console.log('ini isi provinsi: ',provinsi)
         try {
        const response = await axios.get(API_URL)
        setDataKab(response.data.value)
        } catch (err) {
        console.error('Gagal mengambil data kabupaten:', err)
        }
      }
    }
    fetchData()
  }, [provinsi])
 
  const [query, setQuery] = React.useState('');
  const filteredOptions =
    query === ''
      ? dataKab
      : dataKab.filter((option) =>
          option.name.toLowerCase().includes(query.toLowerCase())
        );

  return (
   <div className="w-full">
      <Combobox value={selected} onChange={(val:any) => {val?(
            setSelected(val.name),
            idkab(val.id),
            kabupaten(val.name)):(console.log("null"))          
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
              filteredOptions.map((option) => (
                <ComboboxOption
                  key={option.id}
                  value={option}
                  className={({ active }) =>
                    `cursor-pointer px-4 py-2 ${
                      active ? 'bg-blue-500 text-white' : ''
                    }`
                  }
                >
                  {option.name}
                </ComboboxOption>
              ))
            )}
          </ComboboxOptions>
        </div>
      </Combobox>
    </div>
  )
}
