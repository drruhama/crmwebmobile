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
import PoXls from "./buttonpo/page"
import Tanggalan from "../tgljadwal"
import { useState, useEffect, useMemo } from "react"
import { ambilPoAll, ambilPoKacab, ambilPoRm, ambilPoSales } from "@/app/actions/auth_actions"

export function PoPertanggal({username, cabang, area, ambilData}: any) {
          const [awal, setAwal] = useState(new Date().toLocaleDateString())
          const [akhir, setAkhir] = useState(new Date().toLocaleDateString())
          const [ambilPo, setAmbilPo] = useState<any[]>([])
          const [query, setQuery] = useState("")
          const [page, setPage] = useState(1)
          const limit = 5
        
          const fetchData = async () => {
            try {
              if (ambilData === "username") {
                const po = await ambilPoSales(username, awal, akhir)
                setAmbilPo(po)          
              } else if (ambilData === "all") {
                const po = await ambilPoAll(awal, akhir)
                setAmbilPo(po)           
              } else if (ambilData === "cabang") {
                const po = await ambilPoKacab(cabang, awal, akhir)
                setAmbilPo(po)       
              } else if (ambilData === "area") {
                const po = await ambilPoRm(area, awal, akhir)
                setAmbilPo(po)       
              }  
              setPage(1) // reset to first page when refetch
            } catch (err) {
              console.error("Gagal mengambil data canvass:", err)
            }
          } 
          useEffect(() => {
            fetchData()
          }, [awal, akhir])
        
          const filteredData = useMemo(() => {
            let data = ambilPo
            if (query !== "") {
              data = data.filter((user: any) =>
                user.fullName.toLowerCase().includes(query.toLowerCase())
              )
            }
            return data
          }, [query, ambilPo])
        
          // pagination logic
          const totalPages = Math.ceil(filteredData.length / limit)
          const start = (page - 1) * limit
          const paginatedData = filteredData.slice(start, start + limit)
  return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button className="w-full m-2 p-2">PO</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>PO</DialogTitle>
            <DialogDescription>
              Laporan PO
            </DialogDescription>
          </DialogHeader>
          <div className="text-sm">
                                          <div className="grid gap-1 p-2 border border-dashed border-black rounded-[8px]">
                                            <p>Dari Tanggal PO</p>
                                            <Tanggalan tgljadwal={(val: any) => setAwal(val)} />
                                            <p className="mt-3">Sampai Tanggal PO</p>
                                            <Tanggalan tgljadwal={(val: any) => setAkhir(val)} />
                                          </div>
                              
                                          {/* search box */}
                                          <div className="mt-2 rounded-[8px] border border-black">
                                            <input
                                              type="text"
                                              placeholder="Cari customer..."
                                              value={query}
                                              onChange={(e) => {
                                                setQuery(e.target.value)
                                                setPage(1) // reset to first page when searching
                                              }}
                                              className="border p-1 w-full rounded-md"
                                            />
                                          </div>
                              
                                          {/* list with pagination */}
                                          <div className="max-w-sm mt-2 border border-black p-2 rounded-[8px] overflow-y-auto h-[300px]">
                                            {paginatedData.map((item: any, index) => (
                                              <div className="border-b border-black" key={index}>   
                                                <p>{start + index + 1}. Nama Customer : {item.fullName}</p>
                                                <p>Nomor PO &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {item.nomorPo}</p>
                                                <p>Tanggal PO&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {item.tglPo}</p>
                                                <p>Nama Sales &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {item.salesName}</p>
                                                <p>Payment &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {item.payment}</p>
                                                <p>Delivery &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {item.delivery}</p>
                                                <p>Nama PIC&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {item.namaPic}</p>
                                                <p>Jabatan PIC&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {item.jabatanPic}</p>
                                                <p>No Kontak&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {item.noKontak} </p> 
                                                <p>Status&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {!item.idVisit ? "Non Kunjungan" : "Kunjungan"}</p>    
                                                <p>Note&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {item.note}</p>
                                                <p>Discount&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {item.discount}</p>    
                                                <p>VAT&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {item.vat}</p>
                                                <p>Total&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {item.total}</p>
                                              </div>
                                            ))}
                                            {paginatedData.length === 0 && <p>Tidak ada data</p>}
                                          </div>
                              
                                          {/* pagination controls */}
                                          <div className="flex justify-between items-center mt-2">
                                            <Button className="border border-black"
                                              variant="outline"
                                              disabled={page === 1}
                                              onClick={() => setPage((p) => Math.max(p - 1, 1))}
                                            >
                                              Prev
                                            </Button>
                                            <p>
                                              Page {page} of {totalPages || 1}
                                            </p>
                                            <Button className="border border-black"
                                              variant="outline"
                                              disabled={page === totalPages || totalPages === 0}
                                              onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                                            >
                                              Next
                                            </Button>
                                          </div>
                                        </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button className="border border-black" variant="outline">Tutup</Button>
            </DialogClose>
            <PoXls ambilPo={filteredData}/>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}
