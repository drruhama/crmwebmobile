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
  kelurahan: (value: string) => void
  kecamatan: string
}

export function Combokel({ kecamatan, kelurahan }: ComboProvProps) { 
  const [open, setOpen] = React.useState(false)
  const [value, setValue] = React.useState("")
  const [dataKel, setDataKel] = React.useState<{ id: string; name: string }[]>([])
  const API_URL = `https://api.binderbyte.com/wilayah/kelurahan?api_key=ddc97f094cea70c05557331f7a5a4305d542f39816f4a18287d5e0ec126d4c1e&id_kecamatan=${kecamatan}` 
  
  useEffect(() => {
    const fetchData = async () => {
      if (kecamatan == "" || kecamatan == null ) {
        console.log("isi dulu kecamatanya")
        setDataKel([])
      } else {
      try {
        const response = await axios.get(API_URL)
        setDataKel(response.data.value)
      } catch (err) {
        console.error('Gagal mengambil data kelurahan:', err)
      }
      }
    }
    fetchData()
  }, [kecamatan])
  
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between"
        >
          {value
            ? dataKel.find((kel) => kel.name === value)?.name
            : "Pilih Kelurahan..."}
          <ChevronsUpDown className="opacity-80" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="border-black p-0">
        <Command>
          <CommandInput placeholder="Pilih Kelurahan..." className="h-9" />
          <CommandList>
            <CommandEmpty>Kelurahan tidak ditemukan</CommandEmpty>
            <CommandGroup>
              {dataKel.map((kel) => (
                <CommandItem
                  key={kel.name}
                  value={kel.name}
                  onSelect={(currentValue) => {
                    setValue(currentValue === value ? "" : currentValue)
                    kelurahan(currentValue)
                    setOpen(false)
                  }}
                >
                  {kel.name}
                  <Check
                    className={cn(
                      "ml-auto",
                      value === kel.name ? "opacity-100" : "opacity-0"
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
