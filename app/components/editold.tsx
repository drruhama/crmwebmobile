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
import { useEffect, useState } from "react"
import { updateJadwal } from "../actions/auth_actions"
import { toast } from "@/components/ui/use-toast"
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { toDate } from "date-fns"


export function EditForm({berubah, kdjadwal, fullName, tanggal, stage, custCd, note, username} : any) {
//const [kdjadwal2, setKdJadwal] = useState(kdjadwal)   
const [tanggal2, setTanggal] = useState(tanggal)
const [custCode2, setCustCode] = useState(custCd)
const [stage2, setStage] = useState(stage)
const [note2, setNote] = useState(note)
useEffect(() => {setTanggal(tanggal)},[tanggal])

    const update =  async () => {
    try {
          await updateJadwal(kdjadwal, tanggal2, custCode2, stage2, note2);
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
          <div role="button" className=" bg-blue-500 w-full text-white px-4 py-2 rounded-full hover:bg-blue-600">
            <p className='text-xs text-center'>EDIT</p>
          </div>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit Jadwal</DialogTitle>
            <DialogDescription>
              Form untuk edit jadwal kunjungan
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="note-1">Note</Label>
              <Input id="note-1" name="note" defaultValue={note} onChange={(e : React.ChangeEvent<HTMLInputElement>) => setNote(e.target.value)}/>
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
            </div>
            <div className="grid gap-3">
              <Label htmlFor="stage-1">Stage</Label>
              <Input id="stage-1" name="stage" defaultValue={stage} onChange={(e : React.ChangeEvent<HTMLInputElement>) => setStage(e.target.value)}/>
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Close</Button>
            </DialogClose>
            <Button onClick={update} type="submit">Update</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}
