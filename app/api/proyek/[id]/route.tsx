import db from "@/app/lib/db";
import { attendanceTable, canvasTable, customerTable, inqheadTable, pocusthTable, projectTable, quoteheadTable, salesTable, userTable } from "@/app/lib/db/schema";
import { NextRequest, NextResponse } from "next/server";
import { eq, asc } from "drizzle-orm";
//buat ambil username
import { ambilUsername, signOut } from "@/app/actions/auth_actions";
import { validateRequest } from "@/app/lib/auth";
import { redirect } from "next/navigation";
//batas buat ambil username

export const GET = async (request: NextRequest) => {
    //  const { searchParams } = new URL(request.url);
    //  const area = searchParams.get("area");
      const { user } = await validateRequest()
      const id = user?.id || ""
      const username = await ambilUsername(id) || ""
      if (!user) {
        return redirect("/sign-in")
      }
    //const data1 = await db.select().from(attendanceTable);
    //console.log ("data:", data1);
    //const test = "ok"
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
        namaProyek: projectTable.nama,
        idCanvass: canvasTable.namaCan,
        idInquiry: inqheadTable.namaInq,
        idQuotation: quoteheadTable.namaQuo,
        idPo: pocusthTable.namaPo
      }).from(customerTable)
        .leftJoin(salesTable, eq(customerTable.registeredBy, salesTable.userName))//.leftJoin(userTable, eq(attendanceTable.employeId, userTable.id))
        .leftJoin(canvasTable, eq(customerTable.custCode, canvasTable.custCd))
        .leftJoin(projectTable, eq(canvasTable.kodeProyek, projectTable.kodeProyek))
        .leftJoin(inqheadTable, eq(customerTable.custCode, inqheadTable.custCd))
        .leftJoin(quoteheadTable, eq(customerTable.custCode, quoteheadTable.custCd))
        .leftJoin(pocusthTable, eq(customerTable.custCode, pocusthTable.custCd))
        .orderBy(asc(salesTable.cabang))
        .where(eq(customerTable.registeredBy,username))
  );
};