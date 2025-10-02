import db from "@/app/lib/db";
import { attendanceTable, customerTable, inqheadTable, pocusthTable, projectTable, quoteheadTable, salesTable, userTable } from "@/app/lib/db/schema";
import { NextRequest, NextResponse } from "next/server";
import { eq, desc } from "drizzle-orm";
//buat ambil username
import { ambilUsername, signOut } from "@/app/actions/auth_actions";
import { validateRequest } from "@/app/lib/auth";
import { redirect } from "next/navigation";
//batas buat ambil username

export const GET = async (request: NextRequest) => {
      //testing parameter
    //  const { searchParams } = new URL(request.url);
    //  const userName = searchParams.get("userName") || "";
      //batas testing parameter
      const { user } = await validateRequest()
      const id = user?.id || ""
      const username = await ambilUsername(id) || ""
      if (!user) {
        return redirect("/sign-in")
      }
    //const data1 = await db.select().from(attendanceTable);
    //console.log ("data:", data1);
    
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
        namaPo: pocusthTable.namaPo,
        nomorPo: pocusthTable.nomorPo,
        tglPo: pocusthTable.tglPo,
        payment: pocusthTable.payment,
        delivery: pocusthTable.delivery,
        fullName: customerTable.fullName,
        namaPic: pocusthTable.namaPic,
        jabatanPic: pocusthTable.jabatanPic,
        noKontak: pocusthTable.noKontak,
      //  namaProyek: projectTable.nama,
        idVisit: pocusthTable.idKunjungan,
        note: pocusthTable.note,
        approval: pocusthTable.approval,
        approveAt: pocusthTable.approveAt,
        approver: pocusthTable.approver,
        discount: pocusthTable.discount,
        vat: pocusthTable.vat,
        total: pocusthTable.total
      }).from(pocusthTable)
      .leftJoin(customerTable, eq(pocusthTable.custCd, customerTable.custCode))
      .leftJoin(salesTable, eq(pocusthTable.userName, salesTable.userName))//.leftJoin(userTable, eq(attendanceTable.employeId, userTable.id))
      .orderBy(desc(pocusthTable.createdAt))
      .where(eq(customerTable.registeredBy,username))
);
};