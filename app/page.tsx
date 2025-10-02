
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import Chart from "./home/page"
import Homejad from "./homejad/page"
import Homecust from "./homecust/page"
import Homevis from "./homevis/page"
import Aktifkanloc from "./components/aktifkanloc"
import { ReportUtama } from "./components/report2"
import { Button } from "@/components/ui/button"
import { ambilUsername, signOut } from "./actions/auth_actions"
import { validateRequest } from "./lib/auth"
import { redirect } from "next/navigation";
import { UploadData } from "./components/upload"

export default async function Home() {
  const { user } = await validateRequest()
  const id = user?.id || ""
  const username = await ambilUsername(id)
  if (!user) {
    return redirect("/sign-in")
  }

  return (
   <div className="pt-0 mt-0 mx-auto flex flex-col items-center justify-center px-6 pt-8 dark:bg-blue-500">
      <a href="#" className="mb-8 flex items-center justify-center text-3xl font-semibold dark:text-green-300">
        <img src="/logarita.png" className="mr-4 h-11" />
      </a><Aktifkanloc/>     
    <div className="flex flex-col w-full max-w-xl space-y-8 rounded-lg bg-blue-300 p-2 shadow dark:bg-red-400">
      <Tabs defaultValue="chart" className="w-full">
        <TabsList className="grid w-full grid-cols-5 bg-slate-300">
          <TabsTrigger value="chart">Home</TabsTrigger>
          <TabsTrigger value="customer">Customer</TabsTrigger>
          <TabsTrigger value="jadwal">Jadwal</TabsTrigger>
          <TabsTrigger value="visit">Visit</TabsTrigger>
          <TabsTrigger value="report">Report</TabsTrigger>
        </TabsList>
        <TabsContent value="chart">
          <Card>
            <CardHeader>
              <CardTitle>Home</CardTitle>
            </CardHeader>
            <CardContent>
              <div>
                <Chart />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="customer">
          <Card>
            <CardHeader>
              <div className="flex flex-row items-center">
                <CardTitle>Customer &nbsp;&nbsp;</CardTitle>
                <UploadData/>
              </div>
              <CardDescription>
                Daftarkan seluruh customer anda
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
              <div className="grid gap-3">
                <Homecust />
              </div>
            </CardContent>
            <CardFooter>
              <p className="text-xs">Buat jadwal aktivitas/ kunjunganya pada menu Jadwal</p>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="jadwal">
          <Card>
            <CardHeader>
              <CardTitle>Jadwal</CardTitle>
              <CardDescription>
                Buat jadwal aktivitas/ kunjungan anda
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
              <div className="grid gap-3">
               <Homejad />
              </div>
            </CardContent>
            <CardFooter>
               <p className="text-xs">Selanjutnya buat aktivitas/ kunjungan anda pada menu Visit</p>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="visit">
          <Card>
            <CardHeader>
              <CardTitle>Visit</CardTitle>
              <CardDescription>
                Buat kunjungan berdasarkan jadwal visit
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
              <div className="grid gap-3">
               <Homevis />
              </div>
            </CardContent>
            <CardFooter>
              <p className="text-xs">Selanjutnya buat laporan kunjungan anda pada menu Report</p>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="report">
          <Card>
            <CardHeader>
              <CardTitle>Laporan</CardTitle>
              <CardDescription>
                Laporan CRM PT. Arita Prima Indonesia Tbk.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-2">
             <ReportUtama username={username}/>
              <div className="w-full">
                <form action={signOut}>  
                  <Button type="submit" className="w-full">Log Out</Button>
                </form> 
              </div>
            </CardContent>
            <CardFooter>
               <div>
                <p className="text-xs">Report CRM PT. Arita Prima Indonesia Tbk.</p>
              </div>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
       </div>
      </div>
  )
}
