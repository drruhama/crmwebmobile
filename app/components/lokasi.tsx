// components/UploadWidget.tsx
'use client';

import { useState } from 'react';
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
import { toast } from "@/components/ui/use-toast"


interface ComboProvProps {
  latitude: (value: number) => void
  longitude: (value: number) => void
}


export default function LokasiCust({ latitude, longitude }: ComboProvProps) {
  //  const [userAddress, setUserAddress] = useState('')
   // const lokasiku = `https://maps.google.com/maps?q=${latitude},${longitude}&amp;z=15&amp;output=embed`
  //  const lokasiku2= `https://maps.geoapify.com/v1/staticmap?style=osm-bright-grey&width=250&height=250&center=lonlat:${longitude},${latitude}&zoom=14.8713&marker=lonlat:${longitude},${latitude};type:material;color:%231f63e6;size:x-large;icon:cloud;icontype:awesome;text:1;whitecircle:no&apiKey=11ab9969387c4312918d3ce957cb1111`
    const geo = navigator.geolocation
    const [lat, setLat] = useState(0);
    const [long, setLong] = useState(0);
   
   function userCoords(position: any) {
    let useLatitude = position.coords.latitude
    let useLongitude = position.coords.longitude 
    console.log("latitude:",useLatitude);
    console.log("longitude:",useLongitude);
    latitude(useLatitude)
    longitude(useLongitude)
   }

   function userCoords2() {
    console.log("latitude:",lat);
    console.log("longitude:",long);
    latitude(lat)
    longitude(long)
   }
  
  const handleOk = () => {   
      geo.getCurrentPosition(userCoords)
      setLat(0)
      setLong(0)
  };

   const handleOk2 = () => {
    if (typeof lat === 'number' && typeof long === 'number' && !isNaN(lat) && !isNaN(long)) {
      geo.getCurrentPosition(userCoords2)
     } else {
      toast({
          variant: "destructive",
          description: "Isikan angka Latitude dan Longitude yang benar"
      })
   }
  };

  const handleBatal = () => {
   setLat(0)
   setLong(0)
  };

  return (
     <Dialog>
        <DialogTrigger asChild>
          <Button className='w-full m-1 bg-blue-500 rounded-full border-blue'><p className="text-justify text-white">Isi Lokasi</p></Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>LOKASI CUSTOMER</DialogTitle>
            <DialogDescription>
            Masukkan Latitude dan Longitude atau pilih otomatis Lokasi Saat Ini
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="name-1">Latitude</Label>
              <Input className='border-black' name="lat" value={lat}
          onChange={(e : React.ChangeEvent<HTMLInputElement>) => setLat(Number(e.target.value))}/>
            </div>
            <div className="grid gap-3">
              <Label htmlFor="username-1">Longitude</Label>
              <Input className='border-black' name="long"  value={long}
          onChange={(e : React.ChangeEvent<HTMLInputElement>) => setLong(Number(e.target.value))}/>
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button onClick={handleBatal} className='m-1 bg-slate-300 border-black' variant="outline">BATAL</Button>
            </DialogClose>
            <DialogClose asChild>
              <Button onClick={handleOk} className='m-1 bg-slate-300 border-black' variant="outline">LOKASI SAAT INI</Button>
            </DialogClose>
            <DialogClose asChild>
              <Button onClick={handleOk2} className='m-1' >SIMPAN</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
     
    </Dialog>
  );
}
