import db from "@/app/lib/db";
import { attendanceTable, customerTable, salesTable, userTable } from "@/app/lib/db/schema";
import { NextRequest, NextResponse } from "next/server";
import { eq, desc } from "drizzle-orm";
//buat ambil username
import { ambilUsername, signOut } from "@/app/actions/auth_actions";
import { validateRequest } from "@/app/lib/auth";
import { redirect } from "next/navigation";
//batas buat ambil username

export const GET = async (request: NextRequest) => {
      const { user } = await validateRequest()
      const id = user?.id || ""
      const username = await ambilUsername(id) || ""
      if (!user) {
        return redirect("/sign-in")
      }
    //const data1 = await db.select().from(attendanceTable);
    //console.log ("data:", data1);
    const test = "ok"
    return NextResponse.json(
       // message: "GET request succensfull",
        //data: data1,
      //data1
      //versi ini sudah sampai buat API Endpoint Drizzle ORM yg menquery lebih dari 1 table dan sudah bisa export xls
      //ini bisa dipakai utk 1 table saja : await db.select().from(attendanceTable)
      await db.select({
        area: salesTable.area,
        cabang: salesTable.cabang,
        salesName: salesTable.salesName,
        fullName: customerTable.fullName,
        tier: customerTable.tier,
        type: customerTable.type,
        provinsi: customerTable.provinsi,
        kabKota: customerTable.kabKota,
        kecamatan: customerTable.kecamatan,
        kelurahDs: customerTable.kelurahDs,
        alamat: customerTable.alamat,
        lat: customerTable.lat,
        longi: customerTable.longi,
        phone1: customerTable.phone1,
        foto: customerTable.foto,
        target: customerTable.target,
        approver: customerTable.approver,
      }).from(customerTable)
      .leftJoin(salesTable, eq(customerTable.registeredBy, salesTable.userName))
      .orderBy(desc(customerTable.registeredAt))
      .where(eq(customerTable.registeredBy,username))
);
};