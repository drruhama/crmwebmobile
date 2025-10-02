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
import { useState } from "react"
import { updateKunjungan } from "../actions/auth_actions"
import { toast } from "@/components/ui/use-toast"

export function ApproveVisit({idkunjungan, ubah2} : any) {
const [note, setNote] = useState("")
const [ubah, setUbah] = useState(100)
const simpan = async () => {
            try {
                await updateKunjungan(idkunjungan, note);
                setUbah(prev => prev+1)
                ubah2(ubah)
                setNote("")
                toast({
                    variant: "default",
                    description: "Note atasan sudah tersimpan"
                })
            } catch (error) {
              console.log('gagal approve kunjungan')
            }
    }
  return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button variant="outline" className="text-sm border border-black p-1">Approval</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Form Pengecekan Leader</DialogTitle>
            <DialogDescription>
              Form mengetahui kunjungan Sales oleh Leader dengan memberikan keterangan.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="name-1">Note Atasan</Label>
              <Input id="name-1" name="name" placeholder="Masukan Nama dan Note Atasan" value={note} onChange={(e : React.ChangeEvent<HTMLInputElement>) => setNote(e.target.value)} />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button className="border border-black" type="button" variant="outline">Tutup</Button>
            </DialogClose>
            <Button className="mb-2" type="button" onClick={simpan}>Simpan</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}
