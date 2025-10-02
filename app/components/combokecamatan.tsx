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
  kecamatan: (value: string) => void
  idkec: (value: string) => void
  kabupaten: string
}

export function Combokec({ kecamatan, idkec, kabupaten }: ComboProvProps) { 
  const [open, setOpen] = React.useState(false)
  const [value, setValue] = React.useState("")
  const [dataKec, setDataKec] = React.useState<{ id: string; name: string }[]>([])
  const API_URL = `https://api.binderbyte.com/wilayah/kecamatan?api_key=ddc97f094cea70c05557331f7a5a4305d542f39816f4a18287d5e0ec126d4c1e&id_kabupaten=${kabupaten}`
   
  useEffect(() => {
    const fetchData = async () => {
      if (kabupaten == "" || kabupaten == null ) {
        console.log("isi dulu kabupatenya")
        setDataKec([])
      } else {
      try {
        const response = await axios.get(API_URL)
        setDataKec(response.data.value)
      } catch (err) {
        console.error('Gagal mengambil data kabupaten:', err)
      }
      }
    }
    fetchData()
  }, [kabupaten])
  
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
            ? dataKec.find((kec) => kec.name === value)?.name
            : "Pilih Kecamatan..."}
          <ChevronsUpDown className="opacity-80" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="border-black p-0">
        <Command>
          <CommandInput placeholder="Pilih Kecamatan..." className="h-9" />
          <CommandList>
            <CommandEmpty>Kecamatan tidak ditemukan</CommandEmpty>
            <CommandGroup>
              {dataKec.map((kec) => (
                <CommandItem
                  key={kec.name}
                  value={kec.name}
                  onSelect={(currentValue) => {
                    setValue(currentValue === value ? "" : currentValue)
                    kecamatan(currentValue)
                    idkec(kec.id)
                    setOpen(false)
                  }}
                >
                  {kec.name}
                  <Check
                    className={cn(
                      "ml-auto",
                      value === kec.name ? "opacity-100" : "opacity-0"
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
