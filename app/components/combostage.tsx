import * as React from "react"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useState } from "react"

export function ComboStage({stage, valstg}: any) {
  const [values, setValues] = useState(valstg)
  return (
            <div className="border border-black rounded-[8px]">
              <Select value={values} onValueChange={(val) => {
                stage(val)
                setValues(val)
              }}> 
                <SelectTrigger>
                  <SelectValue placeholder="Pilih Stage..."/>
                </SelectTrigger>     
                  <SelectContent>         
                    <SelectItem value="Canvass">Canvass</SelectItem>
                    <SelectItem value="Inquiry">Inquiry</SelectItem>
                    <SelectItem value="Quotation">Quotation</SelectItem>
                    <SelectItem value="PO">PO</SelectItem>
                    <SelectItem value="Lainnya">Lainnya</SelectItem>    
                  </SelectContent>   
              </Select>
            </div>
         )
}
