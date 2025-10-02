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
import { useEffect, useState } from "react"
import { ambilAllCustomer, ambilKodeCust, updateCust } from "../actions/auth_actions"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Combocust } from "./combocust"
import { Editcust } from "./editcust"
import { toast } from "@/components/ui/use-toast"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

export function EditCust({custreset, username} : any) {
    const [ambilCust, setAmbilCust] = useState([{}])
    const [edit, setEdit] = useState("");
    const [count, setCount] = useState(0);

    useEffect(() => {
        getCust()
    },[edit])

    const getCust = async () => {
        try {
            const customer = await ambilAllCustomer(username || "")
            setAmbilCust(customer)
            } catch (err) {
                console.error("Gagal mengambil data customer:", err)
            }
    }
    const ambilCustomer = async (cust: any) => {
            try {
                const customer = await ambilKodeCust(cust)
                setAmbilCust(customer);
              } catch (error) {
                console.error("Gagal mengambil data customer:", error)
              }
    } 
    const hapusCust = async (kdcust: any) => {
            try {
                await updateCust(kdcust);
            toast({
                variant: "default",
                description: "Sukses, Customer berhasil dihapus"
            })
            } catch (error) {
             toast({
                variant: "destructive",
                description: "Customer gagal dihapus, cek internet anda"
            })
            }
            getCust()
    }
return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button className="w-full text-sm">Ubah Data</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>List Customer</DialogTitle>
            <DialogDescription>        
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
             <Button className="mb-0 bg-blue-500 w-full text-white px-6 py-0 rounded-full hover:bg-blue-600" onClick={getCust}>DAFTAR SELURUH CUSTOMER</Button>
             <Combocust berubah={edit} custId={(custcd:any) => ambilCustomer(custcd)} username={username}/>  
              <ScrollArea className="border-black h-[300px] w-full rounded-md border p-4">           
                {ambilCust.map((cust: any, index: any) => (
                          <div className="flex flex-row border-black border-b" key={index}>
                            <div className="flex flex-col text-sm w-5/6">
                            <p>{index+1}. Nama : {cust.fullName}</p>
                            <p>Tier : {cust.tier}</p>
                            <p>Type : {cust.type}</p>
                            </div>
                            <div className="flex flex-col items-end mt-1">   
                              <div>
                                <Editcust berubah={(cek:any) => setEdit(cek) }
                                          custCode={cust.custCode}
                                          fullname={cust.fullName}
                                          tier={cust.tier}
                                          type={cust.type}
                                          provinsi={cust.provinsi}
                                          kabKota={cust.kabKota}
                                          kecamatan={cust.kecamatan}
                                          kelurahDs={cust.kelurahDs}
                                          alamat={cust.alamat}
                                          lat={cust.lat}
                                          longi={cust.longi}
                                          phone1={cust.phone1}
                                          phone2={cust.phone2}
                                          email={cust.email}
                                          kdFoto={cust.kdFoto}
                                          foto={cust.foto}
                                          note={cust.note}
                                          remark={cust.remark}
                                          target={cust.target}
                                />
                              </div>        
                                <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                        <Button className="mt-1 mb-1 bg-blue-500 w-full text-white px-4 py-2 rounded-full hover:bg-blue-600"> <p className='text-xs text-center'>DEL</p></Button>
                                     </AlertDialogTrigger>         
                                   <AlertDialogContent>
                                    <AlertDialogHeader>
                                        <AlertDialogTitle>Apakah kamu yakin ingin menghapus customer?</AlertDialogTitle>
                                        <AlertDialogDescription>
                                             Konfirmasi untuk menghapus data customer.
                                        </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                        <AlertDialogCancel className="border-black">Cancel</AlertDialogCancel>
                                        <AlertDialogAction onClick={() => (hapusCust(cust.custCode))}>Ok</AlertDialogAction>
                                    </AlertDialogFooter>
                                   </AlertDialogContent>
                                </AlertDialog>                  
                            </div>
                          </div>
                ))}
               </ScrollArea>                      
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button onClick={()=>{
                getCust()
                setCount(prev => prev + 1); // Update count when button is clicked
                custreset(count)
                }} className="w-full">Close</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}
