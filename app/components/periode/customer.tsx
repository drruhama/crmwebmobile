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
import CusXls from "./button/page"
import Tanggalan from "../tgljadwal"
import { useState, useEffect, useMemo } from "react"
import { ambilCustomerAll, ambilCustomerKacab, ambilCustomerRm, ambilCustSales } from "@/app/actions/auth_actions"


export function CustomerReport({username, cabang, area, ambilData}: any) {
          const [awal, setAwal] = useState(new Date().toLocaleDateString())
          const [akhir, setAkhir] = useState(new Date().toLocaleDateString())
          const [ambilCustomer, setAmbilCustomer] = useState<any[]>([])
          const [query, setQuery] = useState("")
          const [page, setPage] = useState(1)
          const limit = 5
        
          const fetchData = async () => {
            try {
              if (ambilData === "username") {
                const customer = await ambilCustSales(username, awal, akhir)
                setAmbilCustomer(customer)          
              } else if (ambilData === "all") {
                const customer = await ambilCustomerAll(awal, akhir)
                setAmbilCustomer(customer)           
              } else if (ambilData === "cabang") {
                const customer = await ambilCustomerKacab(cabang, awal, akhir)
                setAmbilCustomer(customer)       
              } else if (ambilData === "area") {
                const customer = await ambilCustomerRm(area, awal, akhir)
                setAmbilCustomer(customer)       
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
            let data = ambilCustomer
            if (query !== "") {
              data = data.filter((user: any) =>
                user.fullName.toLowerCase().includes(query.toLowerCase())
              )
            }
            return data
          }, [query, ambilCustomer])
        
          // pagination logic
          const totalPages = Math.ceil(filteredData.length / limit)
          const start = (page - 1) * limit
          const paginatedData = filteredData.slice(start, start + limit)
          
  return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button className="w-full m-2 p-2">Customer</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Customer</DialogTitle>
            <DialogDescription>
              Laporan Customer
            </DialogDescription>
          </DialogHeader>
 <div className="text-sm">
                                          <div className="grid gap-1 p-2 border border-dashed border-black rounded-[8px]">
                                            <p>Dari Tanggal Pendaftaran</p>
                                            <Tanggalan tgljadwal={(val: any) => setAwal(val)} />
                                            <p className="mt-3">Sampai Tanggal Pendaftaran</p>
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
                                                <p>Tier  &nbsp; &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {item.tier}</p>
                                                <p>Type  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {item.type}</p>
                                                <p>Nama Sales &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {item.salesName}</p>
                                                <p>Provinsi  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {item.provinsi}</p>
                                                <p>Kabupaten/ Kota&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {item.kabKota}</p>
                                                <p>Kecamatans&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {item.kecamatan}</p>
                                                <p>Kelurahan/ Desa&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {item.kelurahDs}</p>
                                                <p>Alamat &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {item.alamat} </p>
                                                <p>Phone &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {item.phone1}</p>    
                                                <p>Target&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {item.target}</p> 
                                                <p>Foto Profile&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;:</p>
                                                <img src={item.foto} alt="Uploaded" className=" rounded-xl w-64 h-auto mt-1" />
                                                <p>Peta Lokasi&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: </p> 
                                                <div>
                                                  <iframe className='rounded-md' width ="250" height="250" src= {`https://maps.geoapify.com/v1/staticmap?style=osm-bright-grey&width=250&height=250&center=lonlat:${item.longi},${item.lat}&zoom=14.8713&marker=lonlat:${item.longi},${item.lat};type:material;color:%231f63e6;size:x-large;icon:cloud;icontype:awesome;text:1;whitecircle:no&apiKey=11ab9969387c4312918d3ce957cb1111`}></iframe>
                                                </div>
                                                <p>Tgl Daftar&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {item.registeredAt?.toLocaleDateString("id-ID")}</p>
                                                <p>Approve&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {item.approve}</p>    
                                                <p>Approver&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {item.approver}</p>
                                                <p>ApproveAt&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: {item.approveAt?.toLocaleDateString("id-ID")}</p>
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
            <div>
            <CusXls ambilCustomer={filteredData}/>
            </div>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}
