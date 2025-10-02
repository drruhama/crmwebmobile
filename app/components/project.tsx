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
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { toast } from "@/components/ui/use-toast"
import { ProjectSchema } from "../types"
import { simpanProyek } from "../actions/auth_actions"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useState } from "react"
import {
  RadioGroup,
  RadioGroupItem,
} from "@/components/ui/radio-group"

export function Project({name, username} : any) {
    const [nilaiJenis, setNilaiJenis] = useState("")
    const [value, setValue] =  useState("Canvass")
    const [perubahan, setPerubahan] = useState<number | string>("")
    const form = useForm<z.infer<typeof ProjectSchema>>({
        resolver: zodResolver(ProjectSchema),
        defaultValues: {
          proyek: "",
          jenis: "",
          stage: "Canvass",
          target: 0,
          note: "",
          username: username
        },
      })
    
      async function onSubmit(values: z.infer<typeof ProjectSchema>) {
          const res = await simpanProyek(values)
          if(res.error) {
              toast({
                  variant: 'destructive',
                  description: res.error
              })
          } else if (res.success) {
              name(values.proyek)
              toast({
                  variant: "default",
                  description: "Project created successfully"
              })
              form.reset();
              setPerubahan("")
              setNilaiJenis("")
              setValue("Canvass")
              form.setValue("stage","Canvass")
          }
        }

  const [count, setCount] = useState(0)

  const cek = () => {
    setCount(prev => prev + 1); // Update count when button is clicked
    name(count)
    form.reset();
    setNilaiJenis("")
    setValue("Canvass")
    form.setValue("stage","Canvass")
  }

  return (
    <Dialog>
        <DialogTrigger asChild>
          <Button className="border-black text-4xl text-center" variant="outline">+</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Proyek Stage</DialogTitle>
            <DialogDescription>
              Form pengisian proyek baru untuk stage 
            </DialogDescription>
          </DialogHeader>
           <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">  
          <div className="grid gap-4">
            <div className="grid gap-3">    
                  <div className="text-sm m-1 p-1 grid gap-4 h-[400px] overflow-y-auto"> 
                    <FormField
                        control={form.control}
                        name="proyek"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Nama</FormLabel>
                                    <FormControl>
                                        <Input className="border-black" placeholder="Masukan Nama Proyek" {...field} />
                                    </FormControl>
                                    <FormMessage />
                            </FormItem>
                        )}
                      />
                       <FormField
                        control={form.control}
                        name="jenis"
                        render={() => (
                            <FormItem>
                            <FormLabel>Jenis</FormLabel>
                                <div className="border border-black rounded-[8px]">
                                    <Select value= {nilaiJenis} onValueChange={(value: any) => {
                                        setNilaiJenis(value)
                                        form.setValue("jenis", value)
                                        form.clearErrors("jenis")
                                    }}>
                                     <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Pilih Jenis"/>
                                        </SelectTrigger>
                                    </FormControl>
                                      <SelectContent>
                                        <ScrollArea className="border-black h-[200px] w-[350px] rounded-md border p-4">
                                            <SelectItem value="Retail">Retail</SelectItem>
                                            <SelectItem value="Project">Project</SelectItem>
                                            <SelectItem value="Operation & Maintenance">Operation & Maintenance</SelectItem>
                                            <SelectItem value="Other">Other</SelectItem>
                                        </ScrollArea>
                                      </SelectContent>   
                                    </Select>
                                </div>
                  <FormMessage />
                </FormItem>
              )}
            />
                      <FormField
                        control={form.control}
                        name="stage"
                        render={() => (
                            <FormItem>
                                <FormLabel>Stage</FormLabel>
                                    <FormControl>           
                                           <RadioGroup value={value} onValueChange={(val:any) => {
                                            form.setValue("stage",val)
                                            setValue(val)
                                            }} className="flex flex-row gap-3">
                                              <div className="flex flex-col">
                                                <div className="flex items-center mb-2 gap-2">
                                                    <RadioGroupItem value="Canvass" id="r11" />
                                                    <Label htmlFor="r11">Canvassing</Label>
                                                </div>
                                                <div className="flex items-center mb-2 gap-2">
                                                    <RadioGroupItem value="Inquiry" id="r22" />
                                                    <Label htmlFor="r22">Inquiry</Label>
                                                </div>
                                                <div className="flex items-center mb-2 gap-2">
                                                    <RadioGroupItem value="Quotation" id="r23" />
                                                    <Label htmlFor="r23">Quotation</Label>
                                                </div>
                                                <div className="flex items-center mb-2 gap-2">
                                                    <RadioGroupItem value="PO" id="r24" />
                                                    <Label htmlFor="r24">PO</Label>
                                                </div>
                                              </div>
                                            </RadioGroup>
                                        
                                    </FormControl>
                                    <FormMessage />
                            </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="target"
                        render={() => (
                            <FormItem>
                                <FormLabel>Target Proyek/ Pendapatan yang diharapkan</FormLabel>
                                    <FormControl>
                                        <Input className="border-black" placeholder="Masukan Target Proyek/ Pendapatan" value={perubahan} onChange={(e : React.ChangeEvent<HTMLInputElement>) => {
                                            form.setValue("target", Number(e.target.value))
                                            setPerubahan(e.target.value)
                                            }}/>
                                    </FormControl>
                                    <FormMessage />
                            </FormItem>
                        )}
                      />
                     <FormField
                        control={form.control}
                        name="note"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Note</FormLabel>
                                    <FormControl>
                                        <Input className="border-black" placeholder="Masukan Note" {...field} />
                                    </FormControl>
                                    <FormMessage />
                            </FormItem>
                        )}
                      />
                  </div>
               
            </div>
          </div>
                <DialogFooter>
                    <div className="items-center justify-center w-full">
                    <Button className="w-full mt-2 mb-2 items-center justify-center" type="submit">Simpan</Button>    
                    <DialogClose asChild>
                        <div role="button" onClick={cek} className="text-sm m-1 p-2 pl-3 pr-3 border border-black rounded-[8px]">
                            <p className="text-center">Tutup</p>
                        </div>
                    </DialogClose>
                    </div>
                </DialogFooter>
            </form>
        </Form>     
      </DialogContent>
    </Dialog>
  )
}
