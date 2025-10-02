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
 // DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Comboprod } from "./comboprod";
import { Comboprodkd } from "./comboprodkd";
import { ambilQuotationDetail33, ambilQuotationDetail44, ambilQuotationDetail55, ambilInquiryDetail33, ambilInquiryDetail44, ambilInquiryDetail55, ambilPoDetail } from "../actions/auth_actions";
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
import { simpanPo } from "../actions/auth_actions";


type PoDet = {
  noBrg: number;
  poCode: string;
  kodeBrg: string | any;
  namaBrg: string | any;
  qty: number | any ;
  harga: number | any ;
  remark: string | any;
}; 

type PoDetProps = {
  poCode: string;
  cekAda: any;
  open: boolean;
  setOpen: (val: boolean) => void;
  idkunjungan: string;
  nomorPo:string,
  tglPo:string,
  noSo:string | undefined, 
  payment: string | undefined, 
  delivery: string | undefined,
  username: string; 
  custCd: string;
  fullName: string;
  namaPic: string;
  jabatanPic: string;
  noKontak: string;
  kodeProyek: string;
  note: string | undefined;
  discount: number | undefined;
  vat: number | undefined;
};

export function PoDet2({
  cekAda,
  open,
  setOpen,
  nomorPo, 
  poCode,
  tglPo,
  noSo, 
  payment, 
  delivery,
  discount,
  vat,
  idkunjungan,
  username,
  custCd,
  fullName,
  namaPic,
  jabatanPic,
  noKontak,
  kodeProyek,
  note
}: PoDetProps) {
  const [kodeBarang, setKodeBarang] = useState("");
  const [namaBarang, setNamaBarang] = useState("");
  const [customNamaBarang, setCustomNamaBarang] = useState("");
  const [quantity, setQuantity] = useState<number | null>(0);
  const [hargaBrg, setHargaBrg] = useState<number | null>(0);
  const [harga, setHarga] = useState<number | null>(0);
  const [remark, setRemark] = useState("");
  const [PoDetails, setPoDetails] = useState<PoDet[]>([]);
  const [count, setCount] = useState(1);
  const [pencarian, setPencarian] = useState("kode")
  const pocd = `po-${crypto.randomUUID()}`;
  const [poKode, setpoCode] = useState(pocd)
  const [okSimpan, setOkSimpan] = useState(false) 
  const [okSimpan2, setOkSimpan2] = useState(false) 
  const [pesanError, setPesanError] = useState("")
  const [cek1, setCek1] = useState<boolean>(false)
  const [cek2, setCek2] = useState<boolean>(false)
  const updatePoCode = () => {
    const updatedPoCode: PoDet[] = PoDetails.map(project => ({
          ...project,
          poCode: poKode
         }));
         setPoDetails(updatedPoCode)
  }
  useEffect(() => {
    const fetchData = async () => {
      try {
        const purchaseOrder: PoDet[] = await ambilPoDetail(idkunjungan);
         if (purchaseOrder.length === 0 ) {
         ambilQuotation3()
        } else {
         setPoDetails(purchaseOrder);
        }
      } catch (err) {
        console.error("Gagal mengambil data PO:", err);
      }
    };
    fetchData();
  }, [idkunjungan]);

  //buat ambil quotaton    
      const ambilQuotation5 = async () => {
        try {
          const inquiry5: PoDet[] = await ambilQuotationDetail55(custCd);
          if (inquiry5.length === 0) {
             ambilInquiry3()
          }
          setPoDetails(inquiry5);
          console.log('quotation 5 jalan')
        } catch (error) {
          console.error("Gagal mengambil data quotation");
        }
      } 
    
      useEffect(() => {
      const ambilQuotation4 = async () => {
        try {
          const inquiry4: PoDet[] = await ambilQuotationDetail44(kodeProyek, custCd);
          if (inquiry4.length === 0 ) {
            ambilQuotation5()
          } else {
            setPoDetails(inquiry4);
            console.log('quotation 4 jalan') 
          } 
        } catch (error) {
          console.error("Gagal mengambil data quotation");
        }
      } 
      if (cek2 === true) {
        ambilQuotation4();
      }
    }, [kodeProyek]);
  
    const ambilQuotation3 = async () => {
        try {
          const inquiry3: PoDet[] = await ambilQuotationDetail33(idkunjungan);
          if (inquiry3.length === 0) {
            setCek2(true)
          } else {
            setPoDetails(inquiry3);
            console.log('quotation 3 jalan')
          }
        } catch (error) {
          console.error("Gagal mengambil data quotation");
        }
    }    

  //batas buat ambil quotation

      const ambilInquiry5 = async () => {
        try {
          const inquiry5: PoDet[] = await ambilInquiryDetail55(custCd);
          setPoDetails(inquiry5);
          console.log('inquiry 5 jalan')
        } catch (error) {
          console.error("Gagal mengambil data quotation");
        }
      } 
    
      useEffect(() => {
      const ambilInquiry4 = async (kodeProyek: string, custCd: string) => {
        try {
          const inquiry4: PoDet[] = await ambilInquiryDetail44(kodeProyek, custCd);
          if (inquiry4.length === 0 ) {
            ambilInquiry5()
          } else {
            setPoDetails(inquiry4);
            console.log('inquiry 4 jalan') 
          } 
        } catch (error) {
          console.error("Gagal mengambil data quotation");
        }
      } 
      if (kodeProyek.length !== 0 && cek1 === true) {
        ambilInquiry4(kodeProyek, custCd);
      }
    }, [cek1]);
  
    const ambilInquiry3 = async () => {
        try {
          const inquiry3: PoDet[] = await ambilInquiryDetail33(idkunjungan);
          if (inquiry3.length === 0) {
            setCek1(true)
          } else {
            setPoDetails(inquiry3); 
            console.log('inquiry 3 jalan')
          }
        } catch (error) {
          console.error("Gagal mengambil data quotation");
        }
    }

    const hapus = (nobrg: number) => {
        setPoDetails((prev) => prev.filter(item => item.noBrg !== nobrg ));
    }
 
    const handleAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault(); 
    const newItem1: PoDet = {
      noBrg: count,
      poCode: poKode,  
      kodeBrg: kodeBarang,
      namaBrg: customNamaBarang,
      qty: quantity,
      harga: harga,
      remark: remark,
    };
     const newItem2: PoDet = {
      noBrg: count,
      poCode: poKode,  
      kodeBrg: kodeBarang,
      namaBrg: namaBarang,
      qty: quantity,
      harga: harga,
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
    } else 
    if (!harga || harga < 1) {
      setPesanError("Harga belum disi benar")
      toast({
            variant: 'destructive',
            description: "Harga belum disi benar"
        })
    } else { 
    if (kodeBarang==="prod-0000") {
        setPoDetails((prev) => [...prev, newItem1]);
    } else {
        setPoDetails((prev) => [...prev, newItem2]);
    }
    // Optional: clear input fields after save
    setKodeBarang("");
    setNamaBarang("");
    setCustomNamaBarang("");
    setQuantity(0);
    setHarga(0);    
    setRemark("");
    setPesanError("")
    setOkSimpan2(false)
    setCount(prev => prev+1)}
  };
  
  const handleSimpan = async() => {
    if (PoDetails.length === 0) {
          toast({
                variant: 'destructive',
                description: "Item barang tidak boleh kosong"
            })
        } else {
    // updatePoCode()     
     const nilaiHarga = PoDetails.every(item =>
       item.harga !== 0 && item.harga !== null && item.harga !== undefined
       )
      if (nilaiHarga === false) {
        const hargaKosong = PoDetails.filter(item =>
        item.harga === 0 || item.harga === null || item.harga === undefined
        );
         toast({
            variant: 'destructive',
            description: `Harga ${hargaKosong.map((item: any) => item.namaBrg)} masih kosong, harap isi terlebih dahulu`
        })
      } else {    
        const pocodeKosong = PoDetails.filter(item =>
        item.poCode === "" || item.poCode === null || item.poCode === undefined
        );  
        if (pocodeKosong.length !== 0) {
          toast({
            variant: 'destructive',
            description: `Harga ${pocodeKosong.map((item: any) => item.namaBrg)} kosong`
          })
        } else { 
    try {
        await simpanPo(poKode,nomorPo, tglPo, noSo, payment, delivery, idkunjungan, username, custCd, fullName, namaPic, jabatanPic, noKontak, kodeProyek, note, discount, vat, totalHarga, PoDetails)
        toast({
            variant: "default",
            description: "Report PO created successfully"
        })
        setPoDetails([])
        setOkSimpan(true)
        cekAda(poKode+count)
    } catch (error) {
        toast({
            variant: 'destructive',
            description: "Cek koneksi internet anda atau"+error
        })
      }  
    }
   }
  }
  }
    const edit = (kdbrg : string, nmbrg : string, quant : number, hrg : number, remark : string) => {
    setKodeBarang(kdbrg)
    setNamaBarang(nmbrg)
    if (kdbrg === 'prod-0000') {
      setCustomNamaBarang(nmbrg)
    } else {
      setCustomNamaBarang("")
    }
    setQuantity(quant)
    setHarga(hrg)
    setRemark(remark)
    setOkSimpan2(true)
    setCount(prev => prev+1)
  }

  useEffect(() => {
    if (open === true) {
      console.log('testing mayday')
      updatePoCode()
    } 
  },[open]);

  //buat total harga
  const totalHarga = PoDetails.reduce((acc, item) => {
    const harga = Number(item.harga) || 0
    const qty = Number(item.qty) || 0
    return acc + (harga * qty)
}, 0)
  //batas buat total harga
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <form 
        onSubmit={(e) => {
          e.preventDefault()
          // handle form logic here
          setOpen(false)
        }}
      >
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
                hargabrg={(harga: number | null) => setHargaBrg(harga)}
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
                hargabrg={(harga: number | null) => setHargaBrg(harga)}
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
             <p className="text-xs">Harga Jual Terakhir : {hargaBrg}</p>      
            <div className="flex flex-row sm:flex-row ">
              <div className="w-1/4 mr-2">
                <Label htmlFor="qty">Qty</Label>
                <Input
                  id="qty"
                  name="qty"
                  type="number"
                  placeholder="Jumlah"
                  className="border-black w-full"
                  value={quantity?.toString()}
                  onChange={(e) => {
                    setQuantity(Number(e.target.value))
                    setPesanError("")  
                  }}
                />
              </div>
               
              <div className="w-3/4">
                <Label htmlFor="harga">Harga</Label>
                <Input
                  id="harga"
                  name="harga"
                  type="number"
                  placeholder="Harga"
                  className="border-black w-full"
                  value={harga?.toString()}
                  onChange={(e) => {
                    setHarga(Number(e.target.value))
                    setPesanError("")  
                  }}
                />
              </div>
            </div>-      

              <div className="flex-1">
                <Label htmlFor="remark">Remark</Label>
                <Input
                  id="remark"
                  name="remark"
                  placeholder="Keterangan (opsional)"
                  className="border-black w-full"
                  value={remark}
                  onChange={(e) => setRemark(e.target.value)}
                />
              </div>
            
            {/* Display Inquiry List 
            <div className="border border-black rounded-md max-h-[200px] overflow-y-auto p-1 mt-1">
            */}
            <div className="text-sm text-red-500 text-center w-full">{pesanError}</div>
            <div className="w-full rounded-md border border-black max-h-[150px] overflow-y-auto p-1 mt-1">
              {PoDetails.length === 0 ? (
                <p className="text-sm text-gray-500">Belum ada produk ditambahkan.</p>
              ) : (
                <div>
                {PoDetails.map((item, index) => (
                  <div key={index} className="flex flex-row gap-2 text-sm justify-between border-b border-black">
                    <div className="flex flex-col">
                    <p>{index + 1}. Kode Barang &nbsp;: &nbsp;{item.kodeBrg}</p> 
                    <p>Nama Barang &nbsp;&nbsp;&nbsp; : &nbsp;{item.namaBrg}</p> 
                    <p>Qty&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: &nbsp;{item.qty}</p>
		                <p>Harga &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; : &nbsp;{item.harga}</p> 
                    <p>Remark &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; : &nbsp;{item.remark}</p> 
                    </div>
                    <div className="flex-column mt-2 w-1/5 items-center justify-end">
                        <Button className="mr-1 mb-2" type="button" onClick={() => {
                          edit(item.kodeBrg, item.namaBrg, item.qty, item.harga, item.remark)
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
                 <div className="mt-2 text-right font-semibold">
                   Total: Rp {totalHarga.toLocaleString("id-ID")}
                 </div>
               </div>
              )}
            </div>
           </div>
          <DialogFooter>
           <div className="flex-column w-full">  
            {okSimpan===false?(
            <div className="flex-column">
            <Button className="mb-2 w-full" type="button"
             onClick={handleAdd}>
              Add
            </Button>
            {okSimpan2===false?(
             <Button className="mb-2 w-full" type="submit" onClick={handleSimpan}>
              Simpan
            </Button>
            ):(null)}
            </div>):(null)}
                    {PoDetails.length === 0?(<Button variant='outline' className="mb-2 w-full border-black" onClick={() => setOpen(false)}>Tutup</Button>):( <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button variant='outline' className="mb-2 w-full border-black">Cancel</Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Anda belum simpan, apakah anda yakin hendak membatalkan quotation?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    Konfirmasi pembatalan input Quotation
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel className="border-black">Tidak</AlertDialogCancel>
                                <AlertDialogAction onClick={() => setOpen(false)}>Ya</AlertDialogAction>
                            </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>)}               
            </div>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}
