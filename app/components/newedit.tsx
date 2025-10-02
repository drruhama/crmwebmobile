import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { useEffect, useState } from "react"
import { updateJadwal } from "../actions/auth_actions"
import { toast } from "@/components/ui/use-toast"
import { Close } from "@radix-ui/react-popover";
import { Combocustedit } from "./combocustedit";
import NewComboBox from "./Newcombobox";
import { ComboStage } from "./combostage";
import { ScrollArea } from "@/components/ui/scroll-area";

export function Newedit({berubah, kdjadwal, fullName, tanggal, stage, custCd, note, username, tujuan, lat, long} : any) {
const [tanggal2, setTanggal] = useState(tanggal)
const [custCode2, setCustCode] = useState(custCd)
const [stage2, setStage] = useState(stage)
const [note2, setNote] = useState(note)
const [tujuan2, setTujuan] = useState(tujuan)
const [lat2, setLat] = useState(lat)
const [long2, setLong] = useState(long)


useEffect(() => {setTanggal(tanggal)
  setCustCode(custCd)
  setTujuan(tujuan)
  setLat(lat)
  setLong(long)
},[tanggal, custCd, tujuan, lat, long])

    const update =  async () => {
    try {
          await updateJadwal(kdjadwal, tanggal2, custCode2, stage2, note2, tujuan2, lat2, long2);
          berubah(tanggal2+custCode2+stage2+note2);
          toast({
            variant: "default",
            description: "Sukses, Jadwal berhasil diupdate"
        })
   } catch (err) {
          toast({
          variant: "destructive",
          description: "Jadwal gagal diupdate, cek internet anda"
      })
   }
 }
  return (
   <Dialog>
      <form>
        <DialogTrigger asChild>
           <div role="button" className=" bg-blue-500 w-full text-white px-5 py-2 rounded-full hover:bg-blue-600">
                <p className='text-xs text-center'>EDIT</p>
            </div>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>EDIT JADWAL</DialogTitle>
            <DialogDescription>
              Form ubah jadwal kunjungan
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 ">
           
            <div className="grid gap-3">
                     <p>JADWAL VISIT</p>
            </div>
                   <div className="grid gap-3">
                     <Label htmlFor="note-1">Note</Label>
                     <Input className="border-black" id="note-1" name="note" defaultValue={note} onChange={(e : React.ChangeEvent<HTMLInputElement>) => setNote(e.target.value)}/>
                   </div>
                   <div className="grid gap-3">
                     <Label htmlFor="tanggal-1">Tanggal</Label>  
                     <DatePicker className='border border-black rounded-[5px] w-full pl-4 p-2'
                             selected={tanggal2}
                             onChange={(date : any) => {
                               setTanggal(date)  
                             }}
                             dateFormat="dd-MM-yyyy"
                             placeholderText="Pilih tanggal kunjungan"
                           /> 
                   </div>
                   <div className="grid gap-3">
                     <Label htmlFor="customer-1">Customer</Label>              
                     <Combocustedit custId={(cust: any)=> setCustCode(cust)} username={username} val={fullName} tujuan={(tuj:any) => setTujuan(tuj)} lat={(la:any) => setLat(la)} long={(lo:any) => setLong(lo)}/>
                     <p>Alamat : {tujuan2}</p>
                   </div>
                   <div className="grid gap-3">
                     <Label htmlFor="stage-1">Stage</Label>
                     <ComboStage valstg={stage} stage={(stg: string) => setStage(stg)}/>
                   </div>
                   <div>
                    <Button className="w-full" onClick={update} type="submit">Update</Button>
                   </div>
                   
                 </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button className="w-full">Close</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}
