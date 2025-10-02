"use client"

import * as React from "react"
import { Check, ChevronsUpDown } from "lucide-react"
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

import { ambilCustomer } from "../actions/auth_actions"

type Customer = {
  value: string
  label: string
  alamat: string
  lat: string
  longi: string
}

export function Combocustedit({custId, username, val, tujuan, lat, long} : any) {
  const [open, setOpen] = React.useState(false)
  const [value, setValue] = React.useState(val)
  const [ambilCust, setAmbilCust] = React.useState<Customer[]>([])
 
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

  return (
    <>
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="border border-black w-full justify-between"
        >
          {value
            ? ambilCust.find((cust) => cust.label === value)?.label ?? value
            : "Pilih Customer..."}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-90" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="h-full w-full p-0">
        <Command>
          <CommandInput placeholder="Pilih customer.." />
          <CommandList>
            <CommandEmpty>Customer tidak ditemukan.</CommandEmpty>
            <CommandGroup>
              {ambilCust.map((cust) => (
                <CommandItem
                  key={cust.value}
                  value={cust.label}
                  defaultValue={val}
                  onSelect={(currentValue) => {
                    setValue(currentValue === value ? "" : currentValue)
                    custId(cust.value)
                    tujuan(cust.alamat)
                    lat(Number(cust.lat))
                    long(Number(cust.longi))
                    setOpen(false)
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      value === cust.label ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {cust.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
    </>
  )
}
