'use client'

import { toast } from "@/components/ui/use-toast"
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Comboprod } from "./comboprod";
import { Comboprodkd } from "./comboprodkd";
import { ambilInquiryDetail2, updateInqDet } from "../actions/auth_actions";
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



type InquiryDet = {
  noBrg: number;
  inqCode: string;
  kodeBrg: string | any;
  namaBrg: string | any;
  qty: number | any ;
  remark: string | any;
};

type InqDetProps = {
 // inqCode: string;
 // cekAda: any;
  open: boolean;
  setOpen: (val: boolean) => void;
  inqCode: string;
 // username: string; 
  custCd: string;
  fullName: string;
  namaPic: string;
  jabatanPic: string;
  noKontak: string;
  kodeProyek: string;
  note: string
};

export function EditInqDet({
 // cekAda,
//  open,
  //setOpen,
  inqCode,
  perubahan
  //username,
  //custCd,
  //fullName,
  //namaPic,
  //jabatanPic,
  //noKontak,
  //kodeProyek,
  //note
}: any) {//: InqDetProps) {
  const [kodeBarang, setKodeBarang] = useState("");
  const [namaBarang, setNamaBarang] = useState("");
  const [customNamaBarang, setCustomNamaBarang] = useState("");
  const [quantity, setQuantity] = useState<number | null>(0);
  const [remark, setRemark] = useState("");
  const [inquiryDetails, setInquiryDetails] = useState<InquiryDet[]>([]);
  const [count, setCount] = useState(1);
  const [pencarian, setPencarian] = useState("kode")
 // const inqcd = `inq-${crypto.randomUUID()}`;
//  const [inqCodeDet, setInqCodeDet] = useState(inqCode)
  const [okSimpan, setOkSimpan] = useState(false)
  const [pesanError, setPesanError] = useState("") 

    const hapus = (nobrg: number) => {
        setInquiryDetails((prev) => prev.filter(item => item.noBrg !== nobrg ));
    }
 
    const handleAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault(); 
    const newItem1: InquiryDet = {
      noBrg: count,
      inqCode: inqCode,  
      kodeBrg: kodeBarang,
      namaBrg: customNamaBarang,
      qty: quantity,
      remark: remark,
    };
     const newItem2: InquiryDet = {
      noBrg: count,
      inqCode: inqCode,  
      kodeBrg: kodeBarang,
      namaBrg: namaBarang,
      qty: quantity,
      remark: remark,
    };
    if (!kodeBarang || kodeBarang == "") {
      setPesanError("Kode Barang belum diisi")
      toast({
            variant: 'destructive',
            description: "Kode Barang belum diisi"
        })
    } else
    if (kodeBarang==="prod-0000" && customNamaBarang=="") {
       setPesanError("Produk tidak terdaftar, wajib mengisi Nama Barang. Nama Barang masih kosong")
       toast({
            variant: 'destructive',
            description: "Produk tidak terdaftar, wajib mengisi Nama Barang. Nama Barang masih kosong"
        }) 
    } else
    if (!quantity || quantity < 1) {
      setPesanError("Quantity belum disi benar")
      toast({
            variant: 'destructive',
            description: "Quantity belum disi benar"
        })
    } else {
    if (kodeBarang==="prod-0000") {
        setInquiryDetails((prev) => [...prev, newItem1]);
    } else {
        setInquiryDetails((prev) => [...prev, newItem2]);
    }
    // Optional: clear input fields after save
    setKodeBarang("");
    setNamaBarang("");
    setCustomNamaBarang("");
    setQuantity(0);
    setRemark("");
    setPesanError("")
    setOkSimpan(false)
    setCount(prev => prev+1)}
  };

  const handleUpdate = async() => {
     if (inquiryDetails.length === 0) {
          toast({
                variant: 'destructive',
                description: "Item barang tidak boleh kosong"
            })
        } else {
    try {
        await updateInqDet(inqCode, inquiryDetails)
        perubahan(count)
        setCount(prev => prev+1)
        toast({
            variant: "default",
            description: "Report inquiry updated successfully"
        })
     //   cekAda(inqCode)
    } catch (error) {
        toast({
            variant: 'destructive',
            description: "Cek koneksi internet anda atau"+error
        })
    }
   }
  }

  const detInq = async () => {
    try {
      const inqDet = await ambilInquiryDetail2(inqCode)
      setInquiryDetails(inqDet)
    } catch (error) {
      console.log("pesan kesalahan: ",error)
    }
  }

  
    const edit = (kdbrg : string, nmbrg : string, quant : number, remark : string) => {
    setKodeBarang(kdbrg)
    setNamaBarang(nmbrg)
    if (kdbrg === 'prod-0000') {
      setCustomNamaBarang(nmbrg)
    } else {
      setCustomNamaBarang("")
    }
    setQuantity(quant)
    setRemark(remark)
    setCount(prev => prev+1)
    setOkSimpan(true)
  }

  return (
    <Dialog>
      <form 
        onSubmit={(e) => {
          e.preventDefault()
          // handle form logic here
          //setOpen(false)
        }}
      >
         <DialogTrigger asChild>
          <Button className="w-full mb-2" onClick={detInq}>Produk</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>PRODUK</DialogTitle>
          </DialogHeader>

          <div className="grid m-1 p-1 gap-1">
            <div >
            {pencarian==="kode"?(<div className="grid gap-1">
              <div className="flex flex-row items-center border rounded-full justify-between p-1 pr-1 pl-3 bg-sky-500/30">  
              <Label htmlFor="kodebrg">Kode Barang</Label>
                <div
                role="button"
                onClick={() => setPencarian("nama")}
                className="font-semibold h-5 pl-11 pr-11 bg-blue-500 items-center justify-center text-white rounded-full hover:bg-blue-600"
                ><p className="text-sm text-center">Nama Barang</p>
                </div>
              </div>
              <div className="text-sm">
              <Comboprodkd
                reset = {count}
                kodebrg={(kd: string) => {
                  setKodeBarang(kd)
                  setPesanError("")
                }}
                namabrg={(nama: string) => setNamaBarang(nama)}
                hargabrg={(harga: number | null) => {}}
                kodebarang={kodeBarang}
              />
              </div>
            </div>):(<div className="grid gap-1">
              <div className="flex flex-row items-center border rounded-full justify-between p-1 pr-1 pl-3 bg-slate-300/60">  
              <Label htmlFor="kodebrg">Nama Barang</Label>
                <div
                role="button"
                onClick={() => setPencarian("kode")}
                className="font-semibold h-5 pl-11 pr-11 bg-blue-500 items-center justify-center text-white rounded-full hover:bg-blue-600"
                ><p className="text-sm text-center">Kode Barang</p>
                </div>
              </div>
              <div className="text-sm">
              <Comboprod
                reset = {count}
                kodebrg={(kd: string) => {
                  setKodeBarang(kd)
                  setPesanError("")  
                }}
                namabrg={(nama: string) => setNamaBarang(nama)}
                hargabrg={(harga: number | null) => {}}
                namabarang={namaBarang}
              />
              </div>
            </div>)
            }
            <p className="text-xs pl-1 pt-1 italic text-gray-600">Nama Barang: {namaBarang}</p>
            </div>
            <div className="grid gap-1">
              <Label htmlFor="custom-nama">Nama Barang (Jika Belum Terdaftar)</Label>
              <Input
                id="custom-nama"
                name="namabrg"
                placeholder="Masukkan nama barang manual"
                className="border-black"
                value={customNamaBarang}
                onChange={(e) => {
                  setCustomNamaBarang(e.target.value)
                  setPesanError("")
                }}
              />
            </div>

            <div className="flex flex-row sm:flex-row ">
              <div className="flex-1">
                <Label htmlFor="qty">Qty</Label>
                <Input
                  id="qty"
                  name="qty"
                  type="number"
                  placeholder="Jumlah"
                  className="border-black w-5/6"
                  value={quantity?.toString()}
                  onChange={(e) => {
                    setQuantity(Number(e.target.value))
                    setPesanError("")  
                  }}
                />
              </div>

              <div className="flex-1">
                <Label htmlFor="remark">Remark</Label>
                <Input
                  id="remark"
                  name="remark"
                  placeholder="Keterangan (opsional)"
                  className="border-black w-2/1"
                  value={remark}
                  onChange={(e) => setRemark(e.target.value)}
                />
              </div>
            </div>
            {/* Display Inquiry List 
            <div className="border border-black rounded-md max-h-[200px] overflow-y-auto p-1 mt-1">
            */}
            <div className="text-sm text-red-500 text-center w-full">{pesanError}</div>
            <div className="w-full rounded-md border border-black max-h-[150px] overflow-y-auto p-1 mt-1">
              {inquiryDetails.length === 0 ? (
                <p className="text-sm text-gray-500">Belum ada produk ditambahkan.</p>
              ) : (
                <div>
                {inquiryDetails.map((item, index) => (
                  <div key={index} className="flex flex-row gap-2 text-sm justify-between border-b border-black">
                    <div className="flex flex-col">
                    <p>{index + 1}. Kode Barang &nbsp;: &nbsp;{item.kodeBrg}</p> 
                    <p>Nama Barang &nbsp;&nbsp;&nbsp; : &nbsp;{item.namaBrg}</p> 
                    <p>Qty&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: &nbsp;{item.qty}</p>
                    <p>Remark &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; : &nbsp;{item.remark}</p> 
                    </div>
                    <div className="flex-column mt-2 w-1/5 items-center justify-end">
                        <Button className="mr-1 mb-2" type="button" onClick={() => {
                          edit(item.kodeBrg, item.namaBrg, item.qty, item.remark)
                          hapus(item.noBrg)}}>EDIT
                        </Button>
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button className="mr-1 mb-2 pl-5 pr-4" type="button">DEL</Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Apakah anda yakin hendak menghapus {item.namaBrg}?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    Konfirmasi penghapusan data
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel className="border-black">Batal</AlertDialogCancel>
                                <AlertDialogAction onClick={() => hapus(item.noBrg)}>Ya</AlertDialogAction>
                            </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </div>        
                  </div>
                ))}
               </div>
              )}
            </div>
           </div>
          <DialogFooter>
            <div className="flex-column w-full">
             <Button className="w-full mb-2" type="button"
             onClick={handleAdd}>
              Add
            </Button>
             {okSimpan===false?(
            <Button className="w-full mb-2" type="submit" onClick={handleUpdate}>
              Update
            </Button>
              ):(null)}
            <DialogClose asChild>
              <Button onClick={() => perubahan(count)} variant="outline" className="w-full mb-2 border-black">
                Tutup
              </Button>
            </DialogClose>
            </div>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}
