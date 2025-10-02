"use client"

import * as React from "react"
import { Check, ChevronsUpDown } from "lucide-react"
import axios from 'axios'
import { useEffect } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

interface ComboProvProps {
  kabupaten: (value: string) => void
  idkab: (value: string) => void
  provinsi: string
}

export function Combokab({ kabupaten, idkab, provinsi }: ComboProvProps) { 
  const [open, setOpen] = React.useState(false)
  const [value, setValue] = React.useState("")
  const [dataKab, setDataKab] = React.useState<{ id: string; name: string }[]>([])
  const API_URL =
    `https://api.binderbyte.com/wilayah/kabupaten?api_key=ddc97f094cea70c05557331f7a5a4305d542f39816f4a18287d5e0ec126d4c1e&id_provinsi=${provinsi}`
  
  useEffect(() => {
    const fetchData = async () => {
       if (provinsi == "" || provinsi == null ) {
        console.log("isi dulu provinsinya")
        setDataKab([])
      } else {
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
  
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between "
        >
          {value
            ? dataKab.find((kab) => kab.name === value)?.name
            : "Pilih Kabupaten..."}
          <ChevronsUpDown className="opacity-80" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="border-black p-0">
        <Command>
          <CommandInput placeholder="Pilih Kabupaten..." className="h-9" />
          <CommandList>
            <CommandEmpty>Kabupaten tidak ditemukan</CommandEmpty>
            <CommandGroup>
              {dataKab.map((kab) => (
                <CommandItem
                  key={kab.name}
                  value={kab.name}
                  onSelect={(currentValue) => {
                    setValue(currentValue === value ? "" : currentValue)
                    kabupaten(currentValue)
                    idkab(kab.id)
                    setOpen(false)
                  }}
                >
                  {kab.name}
                  <Check
                    className={cn(
                      "ml-auto",
                      value === kab.name ? "opacity-100" : "opacity-0"
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
