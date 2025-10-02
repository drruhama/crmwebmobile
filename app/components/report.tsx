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
import {
  RadioGroup,
  RadioGroupItem,
} from "@/components/ui/radio-group"
import { Canvassing } from "./canvassing"
import { Inquiry } from "./inquiry"
import { Quotation } from "./quotation"
import { Po } from "./po"



export function Report({idkunjungan, tglVisit, custCd, fullName, stage, username}: any) {
 const [value, setValue] = useState(stage);
// const [name, setName] = useState("")
   const pilihReport = (val: string) => {
    if (val == 'Canvass') {
        setValue('Canvass')
    } else if (val == 'Inquiry') {
        setValue('Inquiry')
    } else if (val == 'Quotation') {
        setValue('Quotation')
    } else if (val == 'PO') {
        setValue('PO')
    }
   }

return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <div role="button" onClick={() => setValue(stage)} className="mb-1 bg-blue-500 w-full text-white px-3 py-2 rounded-full hover:bg-blue-600">
            <p className='text-xs text-center'>REPORT</p>
          </div>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>LAPORAN KUNJUNGAN</DialogTitle>
            <DialogDescription>
              Pilih laporan kunjungan 
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <RadioGroup defaultValue={stage} onValueChange={pilihReport}>
                <div className="flex items-center gap-3">
                    <RadioGroupItem value="Canvass" id="r111" />
                     <Label htmlFor="r111">Laporan Canvassing</Label>
                 </div>
                 <div className="flex items-center gap-3">
                     <RadioGroupItem value="Inquiry" id="r2222" />
                     <Label htmlFor="r2222">Laporan Inquiry</Label>
                 </div>
                 <div className="flex items-center gap-3">
                    <RadioGroupItem value="Quotation" id="r3333" />
                    <Label htmlFor="r3333">Laporan Quotation</Label>
                 </div>
                 <div className="flex items-center gap-3">
                    <RadioGroupItem value="PO" id="r3444" />
                    <Label htmlFor="r3444">Laporan PO</Label>
                 </div>
            </RadioGroup>
          </div>
          <DialogFooter>
            <div className="w-full flex flex-col">
            <DialogClose asChild>
                {value=="Canvass"? (<Canvassing berubah={(data: any) => {}} canvasCode={""} idkunjungan={idkunjungan} tglVisit={tglVisit} custCd={custCd} fullName={fullName} username={username}/>) : (value=="Inquiry"?(<Inquiry idkunjungan={idkunjungan} tglVisit={tglVisit} custCd={custCd} fullName={fullName} username={username}/>):(value=="Quotation"?(<Quotation idkunjungan={idkunjungan} tglVisit={tglVisit} custCd={custCd} fullName={fullName} username={username}/>):(<Po idkunjungan={idkunjungan} tglVisit={tglVisit} custCd={custCd} fullName={fullName} username={username}/>)))}
            </DialogClose>
            <DialogClose asChild>
              <div role="button" className="font-semibold mt-2 mb-2 bg-blue-500 w-full text-white px-4 py-2 rounded-full hover:bg-blue-600">
                  <p className='text-sm text-center'>TUTUP</p>
              </div>
            </DialogClose>
            </div>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}
