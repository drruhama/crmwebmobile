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
  provinsi: (value: string) => void
  idprov: (value: string) => void
  cek: boolean
}

export function Comboprov({ provinsi, idprov, cek }: ComboProvProps) { 
  const [open, setOpen] = React.useState(false)
  const [value, setValue] = React.useState("")
  const [dataProv, setDataProv] = React.useState<{ id: string; name: string }[]>([])
  const API_URL =
    'https://api.binderbyte.com/wilayah/provinsi?api_key=ddc97f094cea70c05557331f7a5a4305d542f39816f4a18287d5e0ec126d4c1e'

  useEffect(() => {
    const fetchData = async () => {
      if (cek == true) {
        setDataProv([])
      } else {
         try {
        const response = await axios.get(API_URL)
        setDataProv(response.data.value)
        } catch (err) {
        console.error('Gagal mengambil data provinsi:', err)
        }
      }
    }
    fetchData()
  }, [cek])
  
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
            ? dataProv.find((prov) => prov.name === value)?.name
            : "Pilih Provinsi..."}
          <ChevronsUpDown className="opacity-80" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="border-black p-0">
        <Command>
          <CommandInput placeholder="Pilih Provinsi..." className="h-9" />
          <CommandList>
            <CommandEmpty>Provinsi tidak ditemukan</CommandEmpty>
            <CommandGroup>
              {dataProv.map((prov) => (
                <CommandItem
                  key={prov.name}
                  value={prov.name}
                  onSelect={(currentValue) => {
                    setValue(currentValue === value ? "" : currentValue)
                    provinsi(currentValue)
                    idprov(prov.id)
                    setOpen(false)
                  }}
                >
                  {prov.name}
                  <Check
                    className={cn(
                      "ml-auto",
                      value === prov.name ? "opacity-100" : "opacity-0"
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
