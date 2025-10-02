'use client'

import React from 'react'
import { useState, useEffect } from 'react';
import { toast } from "@/components/ui/use-toast"

const Aktifkanloc = () => {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!navigator.geolocation) {
       toast({
                variant: "destructive",
                description: "Geolocation is not supported by your browser"
            })
      setError('Geolocation is not supported by your browser.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
         toast({
                variant: "default",
                description: "Lat:"+position.coords.latitude +" "+"."+" "+"Long:"+position.coords.longitude 
                })
      },
      (error) => {
         switch (error.code) {
          case error.PERMISSION_DENIED:
            toast({
                    variant: "destructive",
                    description: "You denied the location request. Please enable it in your settings."
                   })
            setError("You denied the location request. Please enable it in your settings.");
            break;
          case error.POSITION_UNAVAILABLE:
            toast({
                    variant: "destructive",
                    description: "Location information is unavailable."
                   })
            setError("Location information is unavailable.");
            break;
          case error.TIMEOUT:
            toast({
                    variant: "destructive",
                    description: "The request to get your location timed out."
                   })
            setError("The request to get your location timed out.");
            break;
            default:
                 toast({
                    variant: "destructive",
                    description: "An unknown error occurred."
                   })
            setError("An unknown error occurred.");
             break;
         }
      }
    );
  }, []);

  return (
    <div></div>
  )
}

export default Aktifkanloc