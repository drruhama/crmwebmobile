// components/UploadWidget.tsx
'use client';

import { useEffect, useState } from 'react';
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


interface ComboProvProps {
  latitude: (value: number) => void
  longitude: (value: number) => void
}


export default function Foto({foto, bukti, lat, long} : any) {
   const lokasiku= `https://maps.geoapify.com/v1/staticmap?style=osm-bright-grey&width=250&height=250&center=lonlat:${long},${lat}&zoom=14.8713&marker=lonlat:${long},${lat};type:material;color:%231f63e6;size:x-large;icon:cloud;icontype:awesome;text:1;whitecircle:no&apiKey=11ab9969387c4312918d3ce957cb1111`

  return (
     <Dialog>
        <DialogTrigger asChild>
          <div className='mb-1 bg-blue-500 w-full text-white px-3 py-2 rounded-full hover:bg-blue-600'><p className="text-xs text-center">PHOTOS</p></div>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>FOTO CUSTOMER</DialogTitle>
            <DialogDescription>
              Foto profile customer, bukti aktivitas kunjungan & peta lokasi
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="h-[400px] overflow-y-auto">
              <p>Profile Picture : </p><br/>
             {foto && (
                        <div className="flex items-center justify-center ">
                             <img src={foto} alt="Uploaded" className=" rounded-xl w-64 h-auto mt-2" />
                        </div>
                    )}<br/>
              <p>Bukti Visit : </p><br/>
              {bukti && (
                        <div className="flex items-center justify-center ">
                             <img src={bukti} alt="Uploaded" className=" rounded-xl w-64 h-auto mt-2" />
                        </div>
                    )}<br/>
              <p>Lokasi Visit : </p><br/>
               <div className='flex items-center justify-center'>
                  <iframe width ="250" height="250" src= { lokasiku }></iframe>
               </div>
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button className='m-1 bg-slate-300 border-black' variant="outline">BATAL</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
     
    </Dialog>
  );
}
