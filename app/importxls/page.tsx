import { getAttendance } from "../actions/auth_actions";
import AttendanceTable from "../components/AttendanceTable";
import { ambilUsername, signOut } from "../actions/auth_actions"
import { validateRequest } from "../lib/auth"
import { redirect } from "next/navigation";

export default async function ImportXls() {
  const { user } = await validateRequest()
  const id = user?.id || ""
  const username = await ambilUsername(id)
    if (!user) {
      return redirect("/sign-in")
    }  
  const attendances = await getAttendance(username)||[]
  return (
    <div className="px-1">
        <AttendanceTable attendances={attendances} username={username}/>
    </div>
  )
}
