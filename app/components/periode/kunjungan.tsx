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
import VisXls from "./buttonvis/page"
import Tanggalan from "../tgljadwal"
import { useState, useEffect, useMemo } from "react"
import { ambilKunjungan, ambilKunjunganAll, ambilKunjunganKacab, ambilKunjunganRm } from "@/app/actions/auth_actions"

export function KunjunganPertanggal({username, cabang, area, ambilData} : any) {
  const [awal, setAwal] = useState(new Date().toLocaleDateString())
  const [akhir, setAkhir] = useState(new Date().toLocaleDateString())
  const [ambilVisit, setAmbilVisit] = useState<any[]>([])
  const [query, setQuery] = useState("")
  const [page, setPage] = useState(1)
  const limit = 5

  const fetchData = async () => {
    try {
      if (ambilData === "username") {
        const visit = await ambilKunjungan(username, awal, akhir)
        setAmbilVisit(visit)
      } else if (ambilData === "all") {
        const visit = await ambilKunjunganAll(awal, akhir)
        setAmbilVisit(visit)
      } else if (ambilData === "cabang") {
        const visit = await ambilKunjunganKacab(cabang, awal, akhir)
        setAmbilVisit(visit)
      } else if (ambilData === "area") {
        const visit = await ambilKunjunganRm(area, awal, akhir)
        setAmbilVisit(visit)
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
    let data = ambilVisit
    if (query !== "") {
      data = data.filter((user: any) =>
        user.fullName.toLowerCase().includes(query.toLowerCase())
      )
    }
    return data
  }, [query, ambilVisit])

  // pagination logic
  const totalPages = Math.ceil(filteredData.length / limit)
  const start = (page - 1) * limit
  const paginatedData = filteredData.slice(start, start + limit)

  return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button onClick={() => fetchData()} className="w-full m-2 p-2">
            Visit
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Kunjungan</DialogTitle>
            <DialogDescription>Laporan Kunjungan</DialogDescription>
          </DialogHeader>

          <div className="text-sm">
            <div className="grid gap-1 p-2 border border-dashed border-black rounded-[8px]">
              <p>Dari Tanggal Kunjungan</p>
              <Tanggalan tgljadwal={(val: any) => setAwal(val)} />
              <p className="mt-3">Sampai Tanggal Kunjungan</p>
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
                  <p>Tanggal Kunjungan: {item.tglVisit}</p>
                  <p>Nama Sales &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {item.salesName}</p>
                  <p>Stage &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {item.stage}</p>
                  <p>Alamat Kunjungan : {item.tujuan}</p>
                  <p>Check In &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {item.checkIn}</p>
                  <p>Check Out &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {item.checkOut}</p>
                  <p>Foto Kunjungan &nbsp;&nbsp;&nbsp;&nbsp;:</p>
                  <div>
                    <img src={item.buktiActivity} alt="Uploaded" className=" rounded-xl w-64 h-auto mt-1" />
                  </div>
                  <p>Lokasi GPS&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {item.lokasi}</p>      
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
              <Button className="border border-black" variant="outline">
                Tutup
              </Button>
            </DialogClose>
            <div>
            <VisXls ambilKunjungan={filteredData}/>
            </div>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}
