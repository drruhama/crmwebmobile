'use client'

import React from 'react'
import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { simpanJadwal } from '../actions/auth_actions'
import { toast } from "@/components/ui/use-toast"
import { JadwalSchema } from '../types'
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Input } from "@/components/ui/input"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
//buat tanggal jadwal
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
//
//buat cust code
//import * as React from "react"
import { Check, ChevronsUpDown } from "lucide-react"
import { cn } from "@/lib/utils"
//import { Button } from "@/components/ui/button"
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
//batas buat cust code
//buat stage
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ScrollArea } from "@/components/ui/scroll-area"
//batas buat stage

type Customer = {
  value: string
  label: string
  alamat: string
  lat: string
  longi: string
}

const Jadwal = ({username} : any) => {
 
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [stage, setStage] = useState("");
  //buat customer code
  const [open, setOpen] = React.useState(false)
  const [value, setValue] = React.useState("")
  const [ambilCust, setAmbilCust] = React.useState<Customer[]>([])
  //const [username, setUsername] = React.useState("")
  const [tujuan, setTujuan] = React.useState("")
//  const [lat, setLat] = React.useState(0)
 // const [longi, setLongi] = React.useState(0)

  React.useEffect(() => {
    const fetchData = async () => {
      try {
        const ambilcust = await ambilCustomer(username || "")
        setAmbilCust(ambilcust)
      } catch (err) {
        console.error("Gagal mengambil data customer:", err)
      }
    }
    fetchData()
  }, [username])
//batas buat customer code
   // const [tglJadwal, setTglJadwal] = useState (new Date())
     // 1. Define your form.
  const form = useForm<z.infer<typeof JadwalSchema>>({
    resolver: zodResolver(JadwalSchema),
    defaultValues: {
      tanggal: new Date(),
      userName: username,
      tujuan: "",
      latAwal: 0,
      longAwal: 0,
      latAkhir: 0,
      longAkhir: 0,
      note: "",
      custCd: "",
      stage: ""
    },
  })
 
  // 2. Define a submit handler.
  async function onSubmit(values: z.infer<typeof JadwalSchema>) {
    const res = await simpanJadwal(values)
    if(res.error) {
        toast({
            variant: 'destructive',
            description: res.error
        })
    } else if (res.success) {
        toast({
            variant: "default",
            description: "Sukses, Jadwal berhasil dibuat"
        })
        form.reset();
        setSelectedDate(new Date());
        setValue("");
        setStage("");
        setTujuan("");
    }
  }

  return (
    <div>
      <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="tanggal"
              render={() => (
                <FormItem>
                  <FormLabel>Tanggal Kunjungan</FormLabel>
                  <FormControl>
                     <main>     
                             <DatePicker className='border border-black rounded-[5px] pl-4 p-2'
                            selected={selectedDate}
                            onChange={(date : any) => {
                              setSelectedDate(date)
                              form.setValue("tanggal", date)
                              form.clearErrors("tanggal")
                            }}
                            dateFormat="dd-MM-yyyy"
                            placeholderText="Pilih tanggal kunjungan"
                          />
                        </main>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />{" "}
            <FormField
              control={form.control}
              name="custCd"
              render={() => (
                <FormItem>
                  <FormLabel>Nama Customer</FormLabel><br/>
                  <FormControl>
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
                          <PopoverContent className="w-[200px] p-0">
                            <Command>
                              <CommandInput placeholder="cari customer..." />
                              <CommandList>
                                <CommandEmpty>Customer tidak ditemukan.</CommandEmpty>
                                <CommandGroup>
                                  {ambilCust.map((cust) => (
                                    <CommandItem
                                      key={cust.value}
                                      value={cust.label}
                                      onSelect={(currentValue) => {
                                        setValue(currentValue === value ? "" : currentValue)
                                        setOpen(false)
                                        form.setValue("custCd", cust.value)
                                        form.setValue("tujuan", cust.alamat)
                                        form.setValue("latAkhir", Number(cust.lat))
                                        form.setValue("longAkhir", Number(cust.longi))
                                        form.clearErrors("custCd")
                                        setTujuan(cust.alamat);
                                      //  setLat(cust.lat);
                                      //  setLongi(cust.longi);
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
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />{" "}
             <FormField
                          control={form.control}
                          name="tujuan"
                          render={() => (
                            <FormItem>
                              <FormLabel>Alamat</FormLabel>
                              <FormControl>
                               <p>{tujuan}</p>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />{" "}
                         <FormField
                          control={form.control}
                          name="note"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Note</FormLabel>
                              <FormControl>
                                <Input className='border-black' placeholder="Note" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />{" "}
            <FormField
              control={form.control}
              name="stage"
              render={() => (
                  <FormItem>
                        <FormLabel>Stage</FormLabel>
                        <div className="border border-black rounded-[8px]">
                        <Select value={stage} onValueChange={(value) => {
                         //  setNilaiTier(value)
                           form.setValue("stage", value)
                           form.clearErrors("stage")
                           setStage(value)
                        }}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Pilih Stage..."/>
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                        <ScrollArea className="border-black h-[200px] w-[350px] rounded-md border p-4">
                          <SelectItem value="Canvass">Canvass</SelectItem>
                          <SelectItem value="Inquiry">Inquiry</SelectItem>
                          <SelectItem value="Quotation">Quotation</SelectItem>
                          <SelectItem value="PO">PO</SelectItem>
                          <SelectItem value="Lainnya">Lainnya</SelectItem>
                          </ScrollArea>
                        </SelectContent>   
                        </Select>
                        </div>
                        <FormMessage />
                      </FormItem>
              )}
            />
             <Button type="submit" className="w-full">Simpan</Button>
          </form>
        </Form>
        </div>
  )
}

export default Jadwal