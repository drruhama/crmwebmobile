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
import ImportXls from "../importxls/page"

export function UploadData() {
  return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button className="border border-black" variant="outline">Upload</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Upload Bulk</DialogTitle>
            <DialogDescription>
             Form upload sejumlah customer sekaligus
            </DialogDescription>
          </DialogHeader>
          <div>         
              <ImportXls />
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button className="border border-black" variant="outline">Tutup</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}
