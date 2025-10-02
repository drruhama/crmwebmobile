import db from "@/app/lib/db";
import { attendanceTable, customerTable, inqheadTable, projectTable, quoteheadTable, salesTable, userTable } from "@/app/lib/db/schema";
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
        namaQuo: quoteheadTable.namaQuo,
        tglQuote: quoteheadTable.tglQuote,
        fullName: customerTable.fullName,
        namaPic: quoteheadTable.namaPic,
        jabatanPic: quoteheadTable.jabatanPic,
        noKontak: quoteheadTable.noKontak,
      //  namaProyek: projectTable.nama,
        idVisit: quoteheadTable.idKunjungan,
        note: quoteheadTable.note,
        approval: quoteheadTable.approval,
        approveAt: quoteheadTable.approveAt,
        approver: quoteheadTable.approver,
        discount: quoteheadTable.discount,
        vat: quoteheadTable.vat,
        total: quoteheadTable.total
      }).from(quoteheadTable)
      .leftJoin(customerTable, eq(quoteheadTable.custCd, customerTable.custCode))
      .leftJoin(salesTable, eq(quoteheadTable.userName, salesTable.userName))//.leftJoin(userTable, eq(attendanceTable.employeId, userTable.id))
      .orderBy(desc(quoteheadTable.createdAt))
      .where(eq(customerTable.registeredBy,username))
);
};