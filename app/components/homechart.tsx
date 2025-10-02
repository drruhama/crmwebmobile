"use client";

//import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { ambilCustomerAdminIT, ambilCustomerArea, ambilCustomerCabang, ambilKunAdminIT, ambilKunCabang, ambilKunRm, chartVisit, updateCustApprove, updateCustDecline, updateKunjungan } from "../actions/auth_actions";
//buat modal
import { Button, Dialog as Dialog2, DialogPanel, DialogTitle as DialogTitle2, Transition, TransitionChild } from '@headlessui/react'
import { Fragment, useState, useEffect } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from "@/components/ui/label"
//batas buat modal
//buat approve customer
import { ambilArea, ambilCabang, ambilJabatan } from "@/app/actions/auth_actions"
import { ApproveVisit } from "./approveVisit";
//batas buat approve customer

const chartConfig: ChartConfig = {
  totvis: {
    label: "Total Visit",
    color: "#2563eb", // Use these for dynamic theme-safe color tokens if desired
  },
  visquopo: {
    label: "Visit Quote",
    color: "#60a5fa",
  },
};

type ChartItem = {
  month: string;
  totvis: number;
  visquopo: number;
};

type Props = {
  username: any;
};

export function Component({ username }: Props) {
  const [chartData, setChartData] = useState<ChartItem[]>([]);
  const [ubah, setUbah] = useState(0)
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await chartVisit(username);
        setChartData(res || []);
      } catch (error) {
        console.error("Failed to fetch chart data", error);
      }
    };
    fetchData();
  }, [username]);

  //buat ambil customer approval
  const [daftarCust, setDaftarCust] = useState<any> ([])
  const [daftarKun, setDaftarKun] = useState<any> ([])
  useEffect(() => {
    const fetchDataAllCust = async () => {
      try {
        const res = await ambilCustomerAdminIT();
        setDaftarCust(res);
        const res2 = await ambilKunAdminIT();
        setDaftarKun(res2);
        if (res.length === 0 && res2.length === 0) {
          closeModalInq()
        } else {
          openModalInq()
        }
      } catch (error) {
        console.error("Failed to fetch customer data", error);
      }
    };
     const fetchDataArea = async () => {
      try {
        const area : any = await ambilArea(username)
        const res = await ambilCustomerArea(area);
        setDaftarCust(res);
        const res2 = await ambilKunRm(area);
        setDaftarKun(res2);
        if (res.length === 0 && res2.length === 0) {
          closeModalInq()
        } else {
          openModalInq()
        }
      } catch (error) {
        console.error("Failed to fetch chart data", error);
      }
    };
     const fetchDataCabang = async () => {
      try {
        const cabang : any = await ambilCabang(username)
        const res = await ambilCustomerCabang(cabang);
        setDaftarCust(res);
        const res2 = await ambilKunCabang(cabang);
        setDaftarKun(res2);
        if (res.length === 0 && res2.length === 0) {
          closeModalInq()
        } else {
          openModalInq()
        }
      } catch (error) {
        console.error("Failed to fetch chart data", error);
      }
    };
     
     const cekJabatan = async () => {
    try {
      const jabatan = await ambilJabatan(username)
      if (jabatan==="Admin IT" || jabatan==="Price Control" || jabatan==="Leader Lainnya" || jabatan==="Direktur Utama" || jabatan==="Direktur" || jabatan==="General Manager" || jabatan==="Deputy General Manager") {
        fetchDataAllCust()
      } else if (jabatan==="Area Manager" || jabatan==="Regional Manager" || jabatan=== "Head Office Leader" || jabatan=== "Lainnya" || jabatan=== "Lainya" || jabatan=== "Leader" || jabatan=== "Waterwork Leader") {
        fetchDataArea()
      } else if (jabatan==="Supervisor" || jabatan==="Branch Manager" || jabatan==="Kepala Cabang") {
        fetchDataCabang()
      } else if (jabatan==="Sales" ) {
        closeModalInq()
      }
    } catch (err) {
      console.error("Gagal mengambil data jabatan")
    }
  }
    cekJabatan()
  }, [ubah]);
  //batas buat ambil customer approval
  //buat modal
  const [isOpenInq, setIsOpenInq] = useState(false)
  const openModalInq = () => setIsOpenInq(true)
  const closeModalInq = () => setIsOpenInq(false)
   // Optional: Manually freeze background scroll
  useEffect(() => {
    if (isOpenInq) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [isOpenInq])
  //batas buat modal
   
    const approve = async (custCode: any, username: any) => {
            try {
                await updateCustApprove(custCode, username);
                setUbah(prev => prev+1)
            } catch (error) {
              console.log('gagal approve')
            }
    }

    const decline = async (custCode: any, username: any) => {
            try {
              await updateCustDecline(custCode, username);
              setUbah(prev => prev+1)
            } catch (error) {
              console.log('gagal decline')
            }
    }
    
  return (
    <>
      <ChartContainer
        config={chartConfig}
        className="flex bg-blue-50 rounded-lg flex-col min-h-[165px] w-full"
      >
        <BarChart data={chartData}>
          <CartesianGrid horizontal={false} vertical={false} />
          <XAxis
            dataKey="month"
            tickLine
            tickMargin={10}
            axisLine
            tickFormatter={(value) => value.slice(0, 3)}
          />
          <YAxis
            tickLine
            tickMargin={7}
            axisLine
          />
          <ChartTooltip content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar dataKey="totvis" fill="#2563eb" radius={4} />
          <Bar dataKey="visquopo" fill="#60a5fa" radius={4} />
        </BarChart>
      </ChartContainer>

      <div className="mt-4">

        <p className="font-semibold mb-2">SUMMARY KUNJUNGAN</p>
        {chartData.map((item) => (
          <div key={item.month} className="text-sm mb-2">
            Total Visit {item.month}: {item.totvis} / {item.visquopo} Quote
          </div>
        ))}
        
      <Transition appear show={isOpenInq} as={Fragment}>
        <Dialog2 as="div" className="relative z-50" onClose={closeModalInq}>
          {/* Backdrop */}
          <TransitionChild
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/50" aria-hidden="true" />
          </TransitionChild>
          {/* Centered Modal */}
          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4">
              <TransitionChild
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <DialogPanel className="w-full max-w-md transform overflow-hidden rounded bg-white p-6 text-left align-middle shadow-xl transition-all">
                  <DialogTitle2
                    as="h3"
                    className="font-medium leading-6 text-gray-900 text-center"
                  >
                    CUSTOMER APPROVAL
                  </DialogTitle2>
                 <div className="mt-2 h-[300px] overflow-y-auto border border-black pl-1 pb-1 rounded-[8px]">        
                        {daftarCust.map((item: any, index: any) => (
                           <div className="flex flex-row border-b border-black items-center justify-between mr-2">
                          <div key={index}>
                            <p className="text-sm text-gray-500">{index +1}. Nama Customer : {item.fullName}</p>
                            <p className="text-sm text-gray-500">Nama Sales : {item.namaSales}</p>
                          </div>
                          <div className="text-center text-sm">
                          <button className="m-1 px-1 py-2 bg-blue-600 text-white rounded w-full text-sm" type="button" onClick={() => approve(item.custCode,username)}>Approve</button><br/>
                          <button className="m-1 px-1 py-2 bg-blue-600 text-white rounded w-full text-sm" type="button" onClick={() => decline(item.custCode,username)}>Decline</button>
                          </div>
                          </div>
                        ))}      
                    <p className="font-medium leading-6 text-gray-900 text-center">VISIT APPROVAL</p>
                      <div>
                        {daftarKun.map((item: any, index: any) => (
                           <div className="flex flex-row border-b border-black items-center justify-between mr-2">
                          <div key={index}>
                            <p className="text-sm text-gray-500">{index +1}. Nama Customer : {item.fullName}</p>
                            <p className="text-sm text-gray-500">Nama Sales : {item.salesName}</p>
                            <p className="text-sm text-gray-500">Kunjungan Tgl : {item.tglKunjungan}</p>
                          </div>
                          <div className="text-center text-sm">
                          <ApproveVisit idkunjungan={item.idKunjungan} ubah2={(val: any) => setUbah(val)}/>
                          </div>
                          </div>
                        ))}
                      </div>
                  </div>

                  <div className="mt-4">
                    <button
                      type="button"
                      className="px-4 py-2 bg-black text-white rounded w-full text-sm"
                      onClick={closeModalInq}
                    >
                      Tutup
                    </button>
                  </div>
                </DialogPanel>
              </TransitionChild>
            </div>
          </div>
        </Dialog2>
      </Transition>
      </div>
    </>
  );
}
