"use server"
import { z } from "zod"
import {  SignInSchema, SignUpSchema, VisitSchema, SignUpSchema2, CanvassSchema, CustomerSchema, ProjectSchema, InquirySchema } from "../types"
import { Argon2id } from "oslo/password"
import { generateId } from "lucia"
import db from "../lib/db"
import {kunjunganTable, quoteheadTable, userTable, salesTable, customerTable, jadwalvisitTable, projectTable, canvasTable,  inqdtTable, produkTable, quotedtTable, inqheadTable, pocusthTable, pocustdTable } from "../lib/db/schema"
import { lucia, validateRequest } from "../lib/auth"
import { cookies } from "next/headers"
import { and, or, eq, desc, isNull, ne, asc, gte, lte } from "drizzle-orm"
import { count, sql } from "drizzle-orm"
//buat sementara
import { attendanceTable } from "../lib/db/schema"
import { revalidatePath } from "next/cache"
//batas buat sementara


//import { error } from "console"
export type AttProps = {
    "Nama Lengkap Customer": string,
    "Tier": string,
    "Type": string,
    "Provinsi": string,
    "Kabupaten Kota": string,
    "Kecamatan": string
    "Kelurahan Desa": string,
    "Alamat": string,
    "Phone 1": string,
    "Phone 2": string,
    "Email": string
    "Note": string,
    "Remark": string,
    "Target": string,
    "Latitude": number,
    "Longitude": number
}

export const signUp = async (values: z.infer<typeof SignUpSchema>) => {
    console.log(values)
    const hashedPassword = await new Argon2id().hash(values.password)
    const userId = generateId(15) //jadi setelah password dienkripsi buat id panjangnya 15 karakter dan kirimkan ke variabel userId
    try {
        await db.insert(userTable).values({
            id: userId,
            username: values.username,
            hashedPassword,
            fullName: values.fullname,
            keterangan: values.confirmPassword
        }).returning({
            id: userTable.id,
            username: userTable.username,
            fullName: userTable.fullName,
        })

        const session = await lucia.createSession(userId, {
            expiresIn: 60 * 60 * 24 * 30 //session yg dibuat akan expires dalam 60 detik 60 menit 24 jam 30 hari
        })

        const sessionCookie = lucia.createSessionCookie(session.id)

        cookies().set(sessionCookie.name, sessionCookie.value, sessionCookie.attributes)

        return {
            success: true,
            data: {
                userId,
            },
        }
    } catch (error: any) {
        return {
            error: error?.message,
        }
    }
}

export const signUp2 = async (values: z.infer<typeof SignUpSchema2>)  => {

    //const hashedPassword = await new Argon2id().hash(values.password)
    const userId = "sls-"+generateId(15) //jadi setelah password dienkripsi buat id panjangnya 15 karakter dan kirimkan ke variabel userId
    try {
        await db.insert(salesTable).values({
            userName: values.userName,
            salesCode: userId,
            salesName: values.salesName,
            jabatan: values.jabatan,
            alamatDomisili: values.alamatDomisili,
            alamatKtr: values.alamatKtr,
            cabang: values.cabang,
            area: values.area,
            noHandphone: values.noHandphone,
            kdFoto: userId,
            foto: values.foto,
            note: values.note
        }).returning({
            userName: salesTable.userName,
            salesCode: salesTable.salesCode,
            salesName: salesTable.salesName
        })
        return {
            success: true,
            data: {
                userId,
            },
        }
    } catch (error: any) {
        return {
            error: error?.message,
        }
    }
}

export const signUpCust = async (values: z.infer<typeof CustomerSchema>)  => {
    
    //const hashedPassword = await new Argon2id().hash(values.password)
    const custId = "cus-"+generateId(15) //jadi setelah password dienkripsi buat id panjangnya 15 karakter dan kirimkan ke variabel userId
    try {
        await db.insert(customerTable).values({ 
            custCode: custId,
            fullName: values.fullName,
            tier: values.tier,
            type: values.type,
            provinsi: values.provinsi,
            kabKota: values.kabKota,
            kecamatan: values.kecamatan,
            kelurahDs: values.kelurahDs,
            alamat: values.alamat,
            lat : String(values.lat),
            longi: String(values.long),
            phone1: values.phone1,
            phone2: values.phone2,
            email: values.email,
            kdFoto: custId,
            foto: values.foto,
            note: values.note,
            remark: values.remark,
            target: values.target,
            registeredBy : values.username    
        }).returning({
            fullName: customerTable.fullName
        })
        return {
            success: true,
            data: {
                custId,
                name: values.fullName
            },
        }
    } catch (error: any) {
        return {
            error: error?.message,
        }
    }
}

export const signIn = async (values: z.infer<typeof SignInSchema>) => {
  const existingUser = await db.query.userTable.findFirst({
        where: (table) => eq(table.username, values.username),
    })
    if (!existingUser) {
        return {
            error: "User not found"
        }         
    }
    if (!existingUser.hashedPassword) {
        return {
            error: "Please input your Password"
        }
    }
    const isValidPassword = await new Argon2id().verify(existingUser.hashedPassword,values.password)
    if (!isValidPassword) {
        return {
            error: "Incorrect username or password"
        }
    }
    const session = await lucia.createSession(existingUser.id, {
        expiresIn: 60 * 60 * 24 * 38,
    })
    const sessionCookie = lucia.createSessionCookie(session.id)
    cookies().set(
        sessionCookie.name,
        sessionCookie.value,
        sessionCookie.attributes
    )

    return {
        success: "Logged in successfully",
    }
}

export const signOut = async () => {
    try {
        const { session } = await validateRequest()
        if (!session) {
            return {
                error: "Unauthorized",
            }
        }
        await lucia.invalidateSession(session.id)
        const sessionCookie = lucia.createBlankSessionCookie()
        cookies().set(
            sessionCookie.name,
            sessionCookie.value,
            sessionCookie.attributes
        )
    } catch (error: any) {
        return {
            error: error?.message
        }        
    }
}

export async function ambilNama(id: string) {
    try {
        //const x = await db.select({FullName: userTable.fullName}).from(userTable).where(eq(userTable.id,id));
        const x = await db.query.userTable.findFirst({
            where: (table) => eq(table.id, id) ,
        })
        return x?.fullName
        } catch (error) {
        console.log(error);
    }
}

export async function ambilUsername(id: string) {
    try {
        //const x = await db.select({FullName: userTable.fullName}).from(userTable).where(eq(userTable.id,id));
        const x = await db.query.userTable.findFirst({
            where: (table) => eq(table.id, id) ,
        })
        return x?.username
        } catch (error) {
        console.log(error);
    }
}

export async function ambilJabatan(username: string) {
    try {    
        //const x = await db.select({FullName: userTable.fullName}).from(userTable).where(eq(userTable.id,id));
        const x = await db.query.salesTable.findFirst({
            where: (table) => eq(table.userName, username) ,
        })
        return x?.jabatan
        } catch (error) {
        console.log(error);
    }
}

export async function ambilArea(username: string) {
    try {    
        //const x = await db.select({FullName: userTable.fullName}).from(userTable).where(eq(userTable.id,id));
        const x = await db.query.salesTable.findFirst({
            where: (table) => eq(table.userName, username) ,
        })
        return x?.area
        } catch (error) {
        console.log(error);
    }
}

export async function ambilCabang(username: string) {
     try {    
        //const x = await db.select({FullName: userTable.fullName}).from(userTable).where(eq(userTable.id,id));
        const x = await db.query.salesTable.findFirst({
            where: (table) => eq(table.userName, username) ,
        })
        return x?.cabang
        } catch (error) {
        console.log(error);
    }
}

export async function ambilCheckInOut(id: number) {
    try {
        //const x = await db.select({FullName: userTable.fullName}).from(userTable).where(eq(userTable.id,id));
        const x = await db.query.kunjunganTable.findFirst({
            where: (table) => eq(table.kdJadvis, id) ,
        })
        return x
        } catch (error) {
        console.log(error);
    }
}

export async function ambilProduk() {
  try {
    const respon = await db
      .select({
        value: produkTable.kodeBarang,
        label: produkTable.namaBarang,
        harga: produkTable.hargaBarang
      })
      .from(produkTable)
      .where(isNull(produkTable.deletedAt));
    return respon;
  } catch (error) {
    console.error("Error fetching produk data:", error);
    return [];
  }
}


export async function ambilProduk2() {
  try {
    const respon = await db
      .select({
        value: produkTable.kodeBarang,
        label: produkTable.kodeBarang,
        nama: produkTable.namaBarang,
        harga: produkTable.hargaBarang
      })
      .from(produkTable)
      .where(isNull(produkTable.deletedAt));
    return respon;
  } catch (error) {
    console.error("Error fetching produk data:", error);
    return [];
  }
}

//Buat Sales
export async function ambilProyekSales(username: string, awal: string, akhir: string) {
  try {
    const respon = await db
      .select({
        area: salesTable.area,
        cabang: salesTable.cabang,
        salesName: salesTable.salesName,
        fullName: customerTable.fullName,
        namaProyek: projectTable.nama,
        tanggal: projectTable.tanggal,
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
        .orderBy(asc(projectTable.kodeProyek))
        .where(
        and(
          eq(customerTable.registeredBy,username),
          isNull(projectTable.deletedAt),
          gte(projectTable.tanggal, new Date(awal).toLocaleDateString()),
          lte(projectTable.tanggal, new Date(akhir).toLocaleDateString())
        )
      );

    return respon;
  } catch (error) {
    console.error("Error fetching kunjungan data:", error);
    return [];
  }
}

//Buat Sales
export async function ambilPoSales(username: string, awal: string, akhir: string) {
  try {
    const respon = await db
      .select({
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
      })
      .from(pocusthTable)
      .leftJoin(salesTable, eq(pocusthTable.userName, salesTable.userName))//.leftJoin(userTable, eq(attendanceTable.employeId, userTable.id))
      .leftJoin(customerTable, eq(pocusthTable.custCd, customerTable.custCode))
      .orderBy(desc(pocusthTable.createdAt))
      .where(
        and(
          eq(pocusthTable.userName, username),
          isNull(pocusthTable.deletedAt),
          gte(pocusthTable.tglPo, new Date(awal).toLocaleDateString()),
          lte(pocusthTable.tglPo, new Date(akhir).toLocaleDateString())
        )
      );

    return respon;
  } catch (error) {
    console.error("Error fetching kunjungan data:", error);
    return [];
  }
}

//Buat Sales
export async function ambilQuoSales(username: string, awal: string, akhir: string) {
  try {
    const respon = await db
      .select({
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
      })
      .from(quoteheadTable)
      .leftJoin(salesTable, eq(quoteheadTable.userName, salesTable.userName))//.leftJoin(userTable, eq(attendanceTable.employeId, userTable.id))
      .leftJoin(customerTable, eq(quoteheadTable.custCd, customerTable.custCode))
      .orderBy(desc(quoteheadTable.createdAt))
      .where(
        and(
          eq(quoteheadTable.userName, username),
          isNull(quoteheadTable.deletedAt),
          gte(quoteheadTable.tglQuote, new Date(awal).toLocaleDateString()),
          lte(quoteheadTable.tglQuote, new Date(akhir).toLocaleDateString())
        )
      );

    return respon;
  } catch (error) {
    console.error("Error fetching kunjungan data:", error);
    return [];
  }
}

//Buat Sales
export async function ambilInqSales(username: string, awal: string, akhir: string) {
  try {
    const respon = await db
      .select({
        area: salesTable.area,
        cabang: salesTable.cabang,
        salesName: salesTable.salesName,
        namaInq: inqheadTable.namaInq,
        tglInq: inqheadTable.tglInq,
        fullName: customerTable.fullName,
        namaPic: inqheadTable.namaPic,
        jabatanPic: inqheadTable.jabatanPic,
        noKontak: inqheadTable.noKontak,
      //namaProyek: projectTable.nama,
        idVisit: inqheadTable.idKunjungan,
        note: inqheadTable.note
      })
      .from(inqheadTable)
      .leftJoin(salesTable, eq(inqheadTable.userName, salesTable.userName))//.leftJoin(userTable, eq(attendanceTable.employeId, userTable.id))
      .leftJoin(customerTable, eq(inqheadTable.custCd, customerTable.custCode))
      .orderBy(desc(inqheadTable.createdAt))
      .where(
        and(
          eq(inqheadTable.userName, username),
          isNull(inqheadTable.deletedAt),
          gte(inqheadTable.tglInq, new Date(awal).toLocaleDateString()),
          lte(inqheadTable.tglInq, new Date(akhir).toLocaleDateString())
        )
      );

    return respon;
  } catch (error) {
    console.error("Error fetching kunjungan data:", error);
    return [];
  }
}

//buat sales
export async function ambilCanSales(username: string, awal: string, akhir: string) {
  try {
    const respon = await db
      .select({
        area: salesTable.area,
        cabang: salesTable.cabang,
        salesName: salesTable.salesName,
        namaCan: canvasTable.namaCan,
        tglCanvas: canvasTable.tglCanvas,
        metode: canvasTable.metode,
        tujuan: canvasTable.tujuan,
        hasil: canvasTable.hasil,
        fullName: customerTable.fullName,
        namaPic: canvasTable.namaPic,
        jabatanPic: canvasTable.jabatanPic,
        noKontak: canvasTable.noKontak,
        idVisit: canvasTable.idKunjungan,
        note: canvasTable.note
      })
      .from(canvasTable)
      .leftJoin(salesTable, eq(canvasTable.userName, salesTable.userName))//.leftJoin(userTable, eq(attendanceTable.employeId, userTable.id))
      .leftJoin(customerTable, eq(canvasTable.custCd, customerTable.custCode))
      .orderBy(desc(canvasTable.createdAt))
      .where(
        and(
          eq(canvasTable.userName, username),
          isNull(canvasTable.deletedAt),
          gte(canvasTable.tglCanvas, new Date(awal).toLocaleDateString()),
          lte(canvasTable.tglCanvas, new Date(akhir).toLocaleDateString())
        )
      );

    return respon;
  } catch (error) {
    console.error("Error fetching kunjungan data:", error);
    return [];
  }
}

//buat sales
export async function ambilKunjungan(username: string, awal: string, akhir: string) {
  try {
    const respon = await db
      .select({
        area: salesTable.area,
        cabang: salesTable.cabang,
        salesName: salesTable.salesName,
        tglVisit: kunjunganTable.tglKunjungan,
        stage: kunjunganTable.stage,
        fullName: customerTable.fullName,
        tujuan: kunjunganTable.tujuanVisit,
        checkIn: kunjunganTable.checkinAt,
        checkOut: kunjunganTable.checkoutAt,
        buktiActivity: kunjunganTable.buktiActivity,
        latAkhir: kunjunganTable.latAkhir,
        longAkhir: kunjunganTable.longAkhir,
        lokasi: kunjunganTable.deskripsi
      })
      .from(kunjunganTable)
      .leftJoin(salesTable, eq(kunjunganTable.userName, salesTable.userName))//.leftJoin(userTable, eq(attendanceTable.employeId, userTable.id))
      .leftJoin(customerTable, eq(kunjunganTable.custCd, customerTable.custCode))
      .orderBy(desc(kunjunganTable.createdAt))
      .where(
        and(
          eq(kunjunganTable.userName, username),
          isNull(kunjunganTable.deletedAt),
          gte(kunjunganTable.tglKunjungan, new Date(awal).toLocaleDateString()),
          lte(kunjunganTable.tglKunjungan, new Date(akhir).toLocaleDateString())
        )
      );

    return respon;
  } catch (error) {
    console.error("Error fetching kunjungan data:", error);
    return [];
  }
}


//buat Sales
export async function ambilCustSales(username: string, awal: string, akhir: string) {
  try {
     const now = new Date();

    // Default awal = first day of current month
    const startDate = awal ? new Date(awal) : new Date(now.getFullYear(), now.getMonth(), 1);

    // Default akhir = last day of current month
    const endDate = akhir
      ? new Date(akhir)
      : new Date(now.getFullYear(), now.getMonth() + 1, 0); // last day of month
    endDate.setHours(23, 59, 59, 999);

    const respon = await db
      .select({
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
        approveAt: customerTable.approveAt,
        approve: customerTable.approve,
        registeredAt: customerTable.registeredAt
      })
      .from(customerTable)
      .leftJoin(salesTable, eq(customerTable.registeredBy, salesTable.userName))//.leftJoin(userTable, eq(attendanceTable.employeId, userTable.id))
      .orderBy(desc(customerTable.registeredAt))
      .where(
        and(
          eq(customerTable.registeredBy, username),
          isNull(customerTable.deletedAt),
          gte(customerTable.registeredAt, startDate),
          lte(customerTable.registeredAt, endDate)
        )
      );
    return respon;
  } catch (error) {
    console.error("Error fetching kunjungan data:", error);
    return [];
  }
}


//Buat Branch Manager
export async function ambilProyekKacab(cabang: string, awal: string, akhir: string) {
  try {
    const respon = await db
      .select({
        area: salesTable.area,
        cabang: salesTable.cabang,
        salesName: salesTable.salesName,
        fullName: customerTable.fullName,
        namaProyek: projectTable.nama,
        tanggal: projectTable.tanggal,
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
        .orderBy(asc(projectTable.kodeProyek))
        .where(
        and(
          eq(salesTable.cabang, cabang),
          isNull(projectTable.deletedAt),
          gte(projectTable.tanggal, new Date(awal).toLocaleDateString()),
          lte(projectTable.tanggal, new Date(akhir).toLocaleDateString())
        )
      );

    return respon;
  } catch (error) {
    console.error("Error fetching kunjungan data:", error);
    return [];
  }
}

//Buat Branch Manager
export async function ambilPoKacab(cabang: string, awal: string, akhir: string) {
  try {
    const respon = await db
      .select({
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
      })
      .from(pocusthTable)
      .leftJoin(salesTable, eq(pocusthTable.userName, salesTable.userName))//.leftJoin(userTable, eq(attendanceTable.employeId, userTable.id))
      .leftJoin(customerTable, eq(pocusthTable.custCd, customerTable.custCode))
      .orderBy(desc(pocusthTable.createdAt))
      .where(
        and(
          eq(salesTable.cabang, cabang),
          isNull(pocusthTable.deletedAt),
          gte(pocusthTable.tglPo, new Date(awal).toLocaleDateString()),
          lte(pocusthTable.tglPo, new Date(akhir).toLocaleDateString())
        )
      );

    return respon;
  } catch (error) {
    console.error("Error fetching kunjungan data:", error);
    return [];
  }
}

//Buat Branch Manager
export async function ambilQuoKacab(cabang: string, awal: string, akhir: string) {
  try {
    const respon = await db
      .select({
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
      })
      .from(quoteheadTable)
      .leftJoin(salesTable, eq(quoteheadTable.userName, salesTable.userName))//.leftJoin(userTable, eq(attendanceTable.employeId, userTable.id))
      .leftJoin(customerTable, eq(quoteheadTable.custCd, customerTable.custCode))
      .orderBy(desc(quoteheadTable.createdAt))
      .where(
        and(
          eq(salesTable.cabang, cabang),
          isNull(quoteheadTable.deletedAt),
          gte(quoteheadTable.tglQuote, new Date(awal).toLocaleDateString()),
          lte(quoteheadTable.tglQuote, new Date(akhir).toLocaleDateString())
        )
      );

    return respon;
  } catch (error) {
    console.error("Error fetching kunjungan data:", error);
    return [];
  }
}

//Buat Branch Manager
export async function ambilInqKacab(cabang: string, awal: string, akhir: string) {
  try {
    const respon = await db
      .select({
        area: salesTable.area,
        cabang: salesTable.cabang,
        salesName: salesTable.salesName,
        namaInq: inqheadTable.namaInq,
        tglInq: inqheadTable.tglInq,
        fullName: customerTable.fullName,
        namaPic: inqheadTable.namaPic,
        jabatanPic: inqheadTable.jabatanPic,
        noKontak: inqheadTable.noKontak,
      //namaProyek: projectTable.nama,
        idVisit: inqheadTable.idKunjungan,
        note: inqheadTable.note
      })
      .from(inqheadTable)
      .leftJoin(salesTable, eq(inqheadTable.userName, salesTable.userName))//.leftJoin(userTable, eq(attendanceTable.employeId, userTable.id))
      .leftJoin(customerTable, eq(inqheadTable.custCd, customerTable.custCode))
      .orderBy(desc(inqheadTable.createdAt))
      .where(
        and(
          eq(salesTable.cabang, cabang),
          isNull(inqheadTable.deletedAt),
          gte(inqheadTable.tglInq, new Date(awal).toLocaleDateString()),
          lte(inqheadTable.tglInq, new Date(akhir).toLocaleDateString())
        )
      );

    return respon;
  } catch (error) {
    console.error("Error fetching kunjungan data:", error);
    return [];
  }
}

//buat branch manager
export async function ambilCanKacab(cabang: string, awal: string, akhir: string) {
  try {
    const respon = await db
      .select({
        area: salesTable.area,
        cabang: salesTable.cabang,
        salesName: salesTable.salesName,
        namaCan: canvasTable.namaCan,
        tglCanvas: canvasTable.tglCanvas,
        metode: canvasTable.metode,
        tujuan: canvasTable.tujuan,
        hasil: canvasTable.hasil,
        fullName: customerTable.fullName,
        namaPic: canvasTable.namaPic,
        jabatanPic: canvasTable.jabatanPic,
        noKontak: canvasTable.noKontak,
        idVisit: canvasTable.idKunjungan,
        note: canvasTable.note
      })
      .from(canvasTable)
      .leftJoin(salesTable, eq(canvasTable.userName, salesTable.userName))//.leftJoin(userTable, eq(attendanceTable.employeId, userTable.id))
      .leftJoin(customerTable, eq(canvasTable.custCd, customerTable.custCode))
      .orderBy(desc(canvasTable.createdAt))
      .where(
        and(
          eq(salesTable.cabang, cabang),
          isNull(canvasTable.deletedAt),
          gte(canvasTable.tglCanvas, new Date(awal).toLocaleDateString()),
          lte(canvasTable.tglCanvas, new Date(akhir).toLocaleDateString())
        )
      );

    return respon;
  } catch (error) {
    console.error("Error fetching kunjungan data:", error);
    return [];
  }
}

//Buat branch manager
export async function ambilKunjunganKacab(cabang: string, awal: string, akhir: string) {
  try {
    const respon = await db
      .select({
        area: salesTable.area,
        cabang: salesTable.cabang,
        salesName: salesTable.salesName,
        tglVisit: kunjunganTable.tglKunjungan,
        stage: kunjunganTable.stage,
        fullName: customerTable.fullName,
        tujuan: kunjunganTable.tujuanVisit,
        checkIn: kunjunganTable.checkinAt,
        checkOut: kunjunganTable.checkoutAt,
        buktiActivity: kunjunganTable.buktiActivity,
        latAkhir: kunjunganTable.latAkhir,
        longAkhir: kunjunganTable.longAkhir,
        lokasi: kunjunganTable.deskripsi
      })
      .from(kunjunganTable)
      .leftJoin(salesTable, eq(kunjunganTable.userName, salesTable.userName))//.leftJoin(userTable, eq(attendanceTable.employeId, userTable.id))
      .leftJoin(customerTable, eq(kunjunganTable.custCd, customerTable.custCode))
      .orderBy(desc(kunjunganTable.createdAt))
      .where(
        and(
          eq(salesTable.cabang, cabang),
          isNull(kunjunganTable.deletedAt),
          gte(kunjunganTable.tglKunjungan, new Date(awal).toLocaleDateString()),
          lte(kunjunganTable.tglKunjungan, new Date(akhir).toLocaleDateString())
        )
      );

    return respon;
  } catch (error) {
    console.error("Error fetching kunjungan data:", error);
    return [];
  }
}


//buat Branch Manager
export async function ambilCustomerKacab(cabang: string, awal: string, akhir: string) {
  try {
     const now = new Date();

    // Default awal = first day of current month
    const startDate = awal ? new Date(awal) : new Date(now.getFullYear(), now.getMonth(), 1);

    // Default akhir = last day of current month
    const endDate = akhir
      ? new Date(akhir)
      : new Date(now.getFullYear(), now.getMonth() + 1, 0); // last day of month
    endDate.setHours(23, 59, 59, 999);

    const respon = await db
      .select({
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
        approveAt: customerTable.approveAt,
        approve: customerTable.approve,
        registeredAt: customerTable.registeredAt
      })
      .from(customerTable)
      .leftJoin(salesTable, eq(customerTable.registeredBy, salesTable.userName))//.leftJoin(userTable, eq(attendanceTable.employeId, userTable.id))
      .orderBy(desc(customerTable.registeredAt))
      .where(
        and(
          eq(salesTable.cabang, cabang),
          isNull(customerTable.deletedAt),
          gte(customerTable.registeredAt, startDate),
          lte(customerTable.registeredAt, endDate)
        )
      );
    return respon;
  } catch (error) {
    console.error("Error fetching kunjungan data:", error);
    return [];
  }
}

//Buat Regional Manager, Divisi, dan Subsi
export async function ambilProyekRm(area: string, awal: string, akhir: string) {
  try {
    const respon = await db
      .select({
        area: salesTable.area,
        cabang: salesTable.cabang,
        salesName: salesTable.salesName,
        fullName: customerTable.fullName,
        namaProyek: projectTable.nama,
        tanggal: projectTable.tanggal,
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
        .orderBy(asc(projectTable.kodeProyek))
        .where(
        and(
          eq(salesTable.area, area),
          isNull(projectTable.deletedAt),
          gte(projectTable.tanggal, new Date(awal).toLocaleDateString()),
          lte(projectTable.tanggal, new Date(akhir).toLocaleDateString())
        )
      );

    return respon;
  } catch (error) {
    console.error("Error fetching kunjungan data:", error);
    return [];
  }
}

//Buat Regional Manager, Divsi, dan Subsi
export async function ambilPoRm(area: string, awal: string, akhir: string) {
  try {
    const respon = await db
      .select({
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
      })
      .from(pocusthTable)
      .leftJoin(salesTable, eq(pocusthTable.userName, salesTable.userName))//.leftJoin(userTable, eq(attendanceTable.employeId, userTable.id))
      .leftJoin(customerTable, eq(pocusthTable.custCd, customerTable.custCode))
      .orderBy(desc(pocusthTable.createdAt))
      .where(
        and(
          eq(salesTable.area, area),
          isNull(pocusthTable.deletedAt),
          gte(pocusthTable.tglPo, new Date(awal).toLocaleDateString()),
          lte(pocusthTable.tglPo, new Date(akhir).toLocaleDateString())
        )
      );

    return respon;
  } catch (error) {
    console.error("Error fetching kunjungan data:", error);
    return [];
  }
}

//Buat Regional Manager dan Divisi dan Subsi
export async function ambilQuoRm(area: string, awal: string, akhir: string) {
  try {
    const respon = await db
      .select({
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
      })
      .from(quoteheadTable)
      .leftJoin(salesTable, eq(quoteheadTable.userName, salesTable.userName))//.leftJoin(userTable, eq(attendanceTable.employeId, userTable.id))
      .leftJoin(customerTable, eq(quoteheadTable.custCd, customerTable.custCode))
      .orderBy(desc(quoteheadTable.createdAt))
      .where(
        and(
          eq(salesTable.area, area),
          isNull(quoteheadTable.deletedAt),
          gte(quoteheadTable.tglQuote, new Date(awal).toLocaleDateString()),
          lte(quoteheadTable.tglQuote, new Date(akhir).toLocaleDateString())
        )
      );

    return respon;
  } catch (error) {
    console.error("Error fetching kunjungan data:", error);
    return [];
  }
}

//Buat Regional Manager dan Divisi dan Subsi
export async function ambilInqRm(area: string, awal: string, akhir: string) {
  try {
    const respon = await db
      .select({
        area: salesTable.area,
        cabang: salesTable.cabang,
        salesName: salesTable.salesName,
        namaInq: inqheadTable.namaInq,
        tglInq: inqheadTable.tglInq,
        fullName: customerTable.fullName,
        namaPic: inqheadTable.namaPic,
        jabatanPic: inqheadTable.jabatanPic,
        noKontak: inqheadTable.noKontak,
      //namaProyek: projectTable.nama,
        idVisit: inqheadTable.idKunjungan,
        note: inqheadTable.note
      })
      .from(inqheadTable)
      .leftJoin(salesTable, eq(inqheadTable.userName, salesTable.userName))//.leftJoin(userTable, eq(attendanceTable.employeId, userTable.id))
      .leftJoin(customerTable, eq(inqheadTable.custCd, customerTable.custCode))
      .orderBy(desc(inqheadTable.createdAt))
      .where(
        and(
          eq(salesTable.area, area),
          isNull(inqheadTable.deletedAt),
          gte(inqheadTable.tglInq, new Date(awal).toLocaleDateString()),
          lte(inqheadTable.tglInq, new Date(akhir).toLocaleDateString())
        )
      );

    return respon;
  } catch (error) {
    console.error("Error fetching kunjungan data:", error);
    return [];
  }
}

//Buat Regional Manager dan Divisi dan Subsi
export async function ambilCanRm(area: string, awal: string, akhir: string) {
  try {
    const respon = await db
      .select({
        area: salesTable.area,
        cabang: salesTable.cabang,
        salesName: salesTable.salesName,
        namaCan: canvasTable.namaCan,
        tglCanvas: canvasTable.tglCanvas,
        metode: canvasTable.metode,
        tujuan: canvasTable.tujuan,
        hasil: canvasTable.hasil,
        fullName: customerTable.fullName,
        namaPic: canvasTable.namaPic,
        jabatanPic: canvasTable.jabatanPic,
        noKontak: canvasTable.noKontak,
        idVisit: canvasTable.idKunjungan,
        note: canvasTable.note
      })
      .from(canvasTable)
      .leftJoin(salesTable, eq(canvasTable.userName, salesTable.userName))//.leftJoin(userTable, eq(attendanceTable.employeId, userTable.id))
      .leftJoin(customerTable, eq(canvasTable.custCd, customerTable.custCode))
      .orderBy(desc(canvasTable.createdAt))
      .where(
        and(
          eq(salesTable.area, area),
          isNull(canvasTable.deletedAt),
          gte(canvasTable.tglCanvas, new Date(awal).toLocaleDateString()),
          lte(canvasTable.tglCanvas, new Date(akhir).toLocaleDateString())
        )
      );

    return respon;
  } catch (error) {
    console.error("Error fetching kunjungan data:", error);
    return [];
  }
}


//Buat Regional Manager dan Divisi dan Subsi
export async function ambilKunjunganRm(area: string, awal: string, akhir: string) {
  try {
    const respon = await db
      .select({
        area: salesTable.area,
        cabang: salesTable.cabang,
        salesName: salesTable.salesName,
        tglVisit: kunjunganTable.tglKunjungan,
        stage: kunjunganTable.stage,
        fullName: customerTable.fullName,
        tujuan: kunjunganTable.tujuanVisit,
        checkIn: kunjunganTable.checkinAt,
        checkOut: kunjunganTable.checkoutAt,
        buktiActivity: kunjunganTable.buktiActivity,
        latAkhir: kunjunganTable.latAkhir,
        longAkhir: kunjunganTable.longAkhir,
        lokasi: kunjunganTable.deskripsi
      })
      .from(kunjunganTable)
      .leftJoin(salesTable, eq(kunjunganTable.userName, salesTable.userName))//.leftJoin(userTable, eq(attendanceTable.employeId, userTable.id))
      .leftJoin(customerTable, eq(kunjunganTable.custCd, customerTable.custCode))
      .orderBy(desc(kunjunganTable.createdAt))
      .where(
        and(
          eq(salesTable.area, area),
          isNull(kunjunganTable.deletedAt),
          gte(kunjunganTable.tglKunjungan, new Date(awal).toLocaleDateString()),
          lte(kunjunganTable.tglKunjungan, new Date(akhir).toLocaleDateString())
        )
      );

    return respon;
  } catch (error) {
    console.error("Error fetching kunjungan data:", error);
    return [];
  }
}


//buat Regional Manager, divisi dan subsi
export async function ambilCustomerRm(area: string, awal: string, akhir: string) {
  try {
     const now = new Date();

    // Default awal = first day of current month
    const startDate = awal ? new Date(awal) : new Date(now.getFullYear(), now.getMonth(), 1);

    // Default akhir = last day of current month
    const endDate = akhir
      ? new Date(akhir)
      : new Date(now.getFullYear(), now.getMonth() + 1, 0); // last day of month
    endDate.setHours(23, 59, 59, 999);

    const respon = await db
      .select({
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
        approve: customerTable.approve,
        approveAt: customerTable.approveAt,
        approver: customerTable.approver,
        registeredAt: customerTable.registeredAt
      })
      .from(customerTable)
      .leftJoin(salesTable, eq(customerTable.registeredBy, salesTable.userName))//.leftJoin(userTable, eq(attendanceTable.employeId, userTable.id))
      .orderBy(desc(customerTable.registeredAt))
      .where(
        and(
          eq(salesTable.area, area),
          isNull(customerTable.deletedAt),
          gte(customerTable.registeredAt, startDate),
          lte(customerTable.registeredAt, endDate)
        )
      );
    return respon;
  } catch (error) {
    console.error("Error fetching kunjungan data:", error);
    return [];
  }
}

//Buat IT, GM, dan Direktur
export async function ambilProyekAll(awal: string, akhir: string) {
  try {
    const respon = await db
      .select({
        area: salesTable.area,
        cabang: salesTable.cabang,
        salesName: salesTable.salesName,
        fullName: customerTable.fullName,
        namaProyek: projectTable.nama,
        tanggal: projectTable.tanggal,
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
        .orderBy(asc(projectTable.kodeProyek))
        .where(
        and(
          isNull(projectTable.deletedAt),
          gte(projectTable.tanggal, new Date(awal).toLocaleDateString()),
          lte(projectTable.tanggal, new Date(akhir).toLocaleDateString())
        )
      );

    return respon;
  } catch (error) {
    console.error("Error fetching kunjungan data:", error);
    return [];
  }
}

//Buat IT, GM, dan Diretktur
export async function ambilPoAll(awal: string, akhir: string) {
  try {
    const respon = await db
      .select({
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
      })
      .from(pocusthTable)
      .leftJoin(salesTable, eq(pocusthTable.userName, salesTable.userName))//.leftJoin(userTable, eq(attendanceTable.employeId, userTable.id))
      .leftJoin(customerTable, eq(pocusthTable.custCd, customerTable.custCode))
      .orderBy(desc(pocusthTable.createdAt))
      .where(
        and(
          isNull(pocusthTable.deletedAt),
          gte(pocusthTable.tglPo, new Date(awal).toLocaleDateString()),
          lte(pocusthTable.tglPo, new Date(akhir).toLocaleDateString())
        )
      );

    return respon;
  } catch (error) {
    console.error("Error fetching kunjungan data:", error);
    return [];
  }
}

//Buat IT, GM, dan Direktur
export async function ambilQuoAll( awal: string, akhir: string) {
  try {
    const respon = await db
      .select({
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
      })
      .from(quoteheadTable)
      .leftJoin(salesTable, eq(quoteheadTable.userName, salesTable.userName))//.leftJoin(userTable, eq(attendanceTable.employeId, userTable.id))
      .leftJoin(customerTable, eq(quoteheadTable.custCd, customerTable.custCode))
      .orderBy(desc(quoteheadTable.createdAt))
      .where(
        and(
          isNull(quoteheadTable.deletedAt),
          gte(quoteheadTable.tglQuote, new Date(awal).toLocaleDateString()),
          lte(quoteheadTable.tglQuote, new Date(akhir).toLocaleDateString())
        )
      );

    return respon;
  } catch (error) {
    console.error("Error fetching kunjungan data:", error);
    return [];
  }
}

//buat IT , GM, dan Direktur
export async function ambilInqAll(awal: string, akhir: string) {
  try {
    const respon = await db
      .select({
        area: salesTable.area,
        cabang: salesTable.cabang,
        salesName: salesTable.salesName,
        namaInq: inqheadTable.namaInq,
        tglInq: inqheadTable.tglInq,
        fullName: customerTable.fullName,
        namaPic: inqheadTable.namaPic,
        jabatanPic: inqheadTable.jabatanPic,
        noKontak: inqheadTable.noKontak,
      //namaProyek: projectTable.nama,
        idVisit: inqheadTable.idKunjungan,
        note: inqheadTable.note
      })
      .from(inqheadTable)
      .leftJoin(salesTable, eq(inqheadTable.userName, salesTable.userName))//.leftJoin(userTable, eq(attendanceTable.employeId, userTable.id))
      .leftJoin(customerTable, eq(inqheadTable.custCd, customerTable.custCode))
      .orderBy(desc(inqheadTable.createdAt))
      .where(
        and(
          isNull(inqheadTable.deletedAt),
          gte(inqheadTable.tglInq, new Date(awal).toLocaleDateString()),
          lte(inqheadTable.tglInq, new Date(akhir).toLocaleDateString())
        )
      );

    return respon;
  } catch (error) {
    console.error("Error fetching kunjungan data:", error);
    return [];
  }
}

//buat IT , GM, dan Direktur
export async function ambilCanAll(awal: string, akhir: string) {
  try {
    const respon = await db
      .select({
        area: salesTable.area,
        cabang: salesTable.cabang,
        salesName: salesTable.salesName,
        namaCan: canvasTable.namaCan,
        tglCanvas: canvasTable.tglCanvas,
        metode: canvasTable.metode,
        tujuan: canvasTable.tujuan,
        hasil: canvasTable.hasil,
        fullName: customerTable.fullName,
        namaPic: canvasTable.namaPic,
        jabatanPic: canvasTable.jabatanPic,
        noKontak: canvasTable.noKontak,
        idVisit: canvasTable.idKunjungan,
        note: canvasTable.note
      })
      .from(canvasTable)
      .leftJoin(salesTable, eq(canvasTable.userName, salesTable.userName))//.leftJoin(userTable, eq(attendanceTable.employeId, userTable.id))
      .leftJoin(customerTable, eq(canvasTable.custCd, customerTable.custCode))
      .orderBy(desc(canvasTable.createdAt))
      .where(
        and(
          isNull(canvasTable.deletedAt),
          gte(canvasTable.tglCanvas, new Date(awal).toLocaleDateString()),
          lte(canvasTable.tglCanvas, new Date(akhir).toLocaleDateString())
        )
      );

    return respon;
  } catch (error) {
    console.error("Error fetching kunjungan data:", error);
    return [];
  }
}

//buat IT , GM, dan Direktur
export async function ambilKunjunganAll(awal: string, akhir: string) {
  try {
    const respon = await db
      .select({
        area: salesTable.area,
        cabang: salesTable.cabang,
        salesName: salesTable.salesName,
        tglVisit: kunjunganTable.tglKunjungan,
        stage: kunjunganTable.stage,
        fullName: customerTable.fullName,
        tujuan: kunjunganTable.tujuanVisit,
        checkIn: kunjunganTable.checkinAt,
        checkOut: kunjunganTable.checkoutAt,
        buktiActivity: kunjunganTable.buktiActivity,
        latAkhir: kunjunganTable.latAkhir,
        longAkhir: kunjunganTable.longAkhir,
        lokasi: kunjunganTable.deskripsi
      })
      .from(kunjunganTable)
      .leftJoin(salesTable, eq(kunjunganTable.userName, salesTable.userName))//.leftJoin(userTable, eq(attendanceTable.employeId, userTable.id))
      .leftJoin(customerTable, eq(kunjunganTable.custCd, customerTable.custCode))
      .orderBy(desc(kunjunganTable.createdAt))
      .where(
        and(
          isNull(kunjunganTable.deletedAt),
          gte(kunjunganTable.tglKunjungan, new Date(awal).toLocaleDateString()),
          lte(kunjunganTable.tglKunjungan, new Date(akhir).toLocaleDateString())
        )
      );
    return respon;
  } catch (error) {
    console.error("Error fetching kunjungan data:", error);
    return [];
  }
}


//buat IT , GM, dan Direktur
export async function ambilCustomerAll(awal: string, akhir: string) {
  try {
 const now = new Date();

    // Default awal = first day of current month
    const startDate = awal ? new Date(awal) : new Date(now.getFullYear(), now.getMonth(), 1);

    // Default akhir = last day of current month
    const endDate = akhir
      ? new Date(akhir)
      : new Date(now.getFullYear(), now.getMonth() + 1, 0); // last day of month
    endDate.setHours(23, 59, 59, 999);

    const respon = await db
      .select({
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
        approveAt: customerTable.approveAt,
        approve: customerTable.approve,
        registeredAt: customerTable.registeredAt
      })
      .from(customerTable)
      .leftJoin(salesTable, eq(customerTable.registeredBy, salesTable.userName))//.leftJoin(userTable, eq(attendanceTable.employeId, userTable.id))
      .orderBy(desc(customerTable.registeredAt))
      .where(
        and(
          isNull(customerTable.deletedAt),
          gte(customerTable.registeredAt, startDate),
          lte(customerTable.registeredAt, endDate)
        )
      );
    return respon;
  } catch (error) {
    console.error("Error fetching kunjungan data:", error);
    return [];
  }
}

export async function ambilCustomer(username: string) {
  try {
    const respon = await db
      .select({
        value: customerTable.custCode,
        label: customerTable.fullName,
        alamat: customerTable.alamat,
        lat: customerTable.lat,
        longi: customerTable.longi
      })
      .from(customerTable)
      .where(and(eq(customerTable.registeredBy, username),isNull(customerTable.deletedAt)));
    return respon;
  } catch (error) {
    console.error("Error fetching customer data:", error);
    return [];
  }
}

export async function ambilAllCustomer(username: string) {
  try {
    const respon = await db
      .select()
      .from(customerTable)
      .orderBy(desc(customerTable.registeredAt))
      .where(and(eq(customerTable.registeredBy, username),isNull(customerTable.deletedAt)));
    return respon;
  } catch (error) {
    console.error("Error fetching customer data:", error);
    return [];
  }
}

export async function ambilKodeCust(cust: string) {
  try {
    const respon = await db
      .select()
      .from(customerTable)
      .where(and(eq(customerTable.custCode, cust),isNull(customerTable.deletedAt)));
    return respon;
  } catch (error) {
    console.error("Error fetching customer data:", error);
    return [];
  }
}

export async function ambilJadwal(username: string) {
  try {
    const respon = await db
      .select({
        fullName: customerTable.fullName,
        custCd: jadwalvisitTable.custCd,
        stage: jadwalvisitTable.stage,
        tanggal: jadwalvisitTable.tanggal,
        tujuan: jadwalvisitTable.tujuan,
        latitude: jadwalvisitTable.latAkhir,
        longitude: jadwalvisitTable.longAkhir,
        kdjadwal: jadwalvisitTable.kodeJadwal,
        note: jadwalvisitTable.note,
        checkin: kunjunganTable.checkinAt,
        checkout: kunjunganTable.checkoutAt
       })
      .from(jadwalvisitTable).leftJoin(customerTable, eq(jadwalvisitTable.custCd, customerTable.custCode)).leftJoin(kunjunganTable, eq(jadwalvisitTable.kodeJadwal, kunjunganTable.kdJadvis))
      .where(and(and(eq(jadwalvisitTable.userName, username), isNull(customerTable.deletedAt), or(eq(kunjunganTable.idKunjungan,""),isNull(kunjunganTable.idKunjungan))))).orderBy(desc(jadwalvisitTable.tanggal));
    return respon;
  } catch (error) {
    console.error("Error fetching customer data:", error);
    return [];
  }
}

export async function ambilJadwalSudah(username: string) {
  try {
    const respon = await db
      .select({
        fullName: customerTable.fullName,
        custCd: jadwalvisitTable.custCd,
        stage: jadwalvisitTable.stage,
        tanggal: jadwalvisitTable.tanggal,
        tujuan: jadwalvisitTable.tujuan,
        latitude: jadwalvisitTable.latAkhir,
        longitude: jadwalvisitTable.longAkhir,
        kdjadwal: jadwalvisitTable.kodeJadwal,
        note: jadwalvisitTable.note,
        tanggal2: kunjunganTable.tglKunjungan,
        checkin: kunjunganTable.checkinAt,
        checkout: kunjunganTable.checkoutAt,
        foto: customerTable.foto,
        bukti: kunjunganTable.buktiActivity,
        lat: kunjunganTable.latAkhir,
        long: kunjunganTable.longAkhir,
        idkunjungan: kunjunganTable.idKunjungan
       })
      .from(jadwalvisitTable).leftJoin(customerTable, eq(jadwalvisitTable.custCd, customerTable.custCode)).leftJoin(kunjunganTable, eq(jadwalvisitTable.kodeJadwal, kunjunganTable.kdJadvis))
      .where(and(and(and(eq(jadwalvisitTable.userName, username),ne(kunjunganTable.idKunjungan,""),isNull(customerTable.deletedAt),isNull(jadwalvisitTable.deletedAt))))).orderBy(desc(jadwalvisitTable.tanggal));
    return respon;
  } catch (error) {
    console.error("Error fetching customer data:", error);
    return [];
  }
}

export async function ambilTglRealisasi(username: string, selectedDate: any) {
  try {
    const respon = await db
      .select({
        fullName: customerTable.fullName,
        custCd: jadwalvisitTable.custCd,
        stage: jadwalvisitTable.stage,
        tanggal: jadwalvisitTable.tanggal,
        tujuan: jadwalvisitTable.tujuan,
        latitude: jadwalvisitTable.latAkhir,
        longitude: jadwalvisitTable.longAkhir,
        kdjadwal: jadwalvisitTable.kodeJadwal,
        note: jadwalvisitTable.note,
        tanggal2: kunjunganTable.tglKunjungan,
        checkin: kunjunganTable.checkinAt,
        checkout: kunjunganTable.checkoutAt,
        foto: customerTable.foto,
        bukti: kunjunganTable.buktiActivity,
        lat: kunjunganTable.latAkhir,
        long: kunjunganTable.longAkhir,
        idkunjungan: kunjunganTable.idKunjungan
       })
      .from(jadwalvisitTable).leftJoin(customerTable, eq(jadwalvisitTable.custCd, customerTable.custCode)).leftJoin(kunjunganTable, eq(jadwalvisitTable.kodeJadwal, kunjunganTable.kdJadvis))
      .where(and(and(and(and(eq(jadwalvisitTable.userName, username),ne(kunjunganTable.idKunjungan,""),eq(jadwalvisitTable.tanggal, selectedDate),isNull(customerTable.deletedAt),isNull(jadwalvisitTable.deletedAt))))));
    return respon;
  } catch (error) {
    console.error("Error fetching customer data:", error);
    return [];
  }
}

export async function ambilTglBelum(username: string, selectedDate: any) {
  try {
    const respon = await db
      .select({
        fullName: customerTable.fullName,
        custCd: jadwalvisitTable.custCd,
        stage: jadwalvisitTable.stage,
        tanggal: jadwalvisitTable.tanggal,
        tujuan: jadwalvisitTable.tujuan,
        latitude: jadwalvisitTable.latAkhir,
        longitude: jadwalvisitTable.longAkhir,
        kdjadwal: jadwalvisitTable.kodeJadwal,
        note: jadwalvisitTable.note,
        checkin: kunjunganTable.checkinAt,
        checkout: kunjunganTable.checkoutAt
       })
      .from(jadwalvisitTable).leftJoin(customerTable, eq(jadwalvisitTable.custCd, customerTable.custCode)).leftJoin(kunjunganTable, eq(jadwalvisitTable.kodeJadwal, kunjunganTable.kdJadvis))
      .where(and(and(and(and(eq(jadwalvisitTable.userName, username),or(eq(kunjunganTable.idKunjungan,""),isNull(kunjunganTable.idKunjungan)),eq(jadwalvisitTable.tanggal, selectedDate),isNull(customerTable.deletedAt),isNull(jadwalvisitTable.deletedAt))))));
    return respon;
  } catch (error) {
    console.error("Error fetching customer data:", error);
    return [];
  }
}

export async function ambilJadwalCust(cust: string) {
  try {
    const respon = await db
      .select({
        fullName: customerTable.fullName,
        custCd: jadwalvisitTable.custCd,
        stage: jadwalvisitTable.stage,
        tanggal: jadwalvisitTable.tanggal,
        tujuan: jadwalvisitTable.tujuan,
        latitude: jadwalvisitTable.latAkhir,
        longitude: jadwalvisitTable.longAkhir,
        kdjadwal: jadwalvisitTable.kodeJadwal,
        note: jadwalvisitTable.note,
        tanggal2: kunjunganTable.tglKunjungan,
        checkin: kunjunganTable.checkinAt,
        checkout: kunjunganTable.checkoutAt
       })
      .from(jadwalvisitTable).leftJoin(customerTable, eq(jadwalvisitTable.custCd, customerTable.custCode)).leftJoin(kunjunganTable, eq(jadwalvisitTable.kodeJadwal, kunjunganTable.kdJadvis))
      .where(and(and(eq(jadwalvisitTable.custCd, cust), isNull(customerTable.deletedAt), or(eq(kunjunganTable.idKunjungan,""),isNull(kunjunganTable.idKunjungan))))).orderBy(desc(jadwalvisitTable.tanggal));
    return respon;
  } catch (error) {
    console.error("Error fetching customer data:", error);
    return [];
  }
}

export async function ambilJadwalCust2(cust: string) {
  try {
    const respon = await db
      .select({
        fullName: customerTable.fullName,
        foto: customerTable.foto,
        bukti: kunjunganTable.buktiActivity,
        lat: kunjunganTable.latAkhir,
        long: kunjunganTable.longAkhir,
        custCd: jadwalvisitTable.custCd,
        stage: jadwalvisitTable.stage,
        tanggal: jadwalvisitTable.tanggal,
        tujuan: jadwalvisitTable.tujuan,
        latitude: jadwalvisitTable.latAkhir,
        longitude: jadwalvisitTable.longAkhir,
        kdjadwal: jadwalvisitTable.kodeJadwal,
        note: jadwalvisitTable.note,
        tanggal2: kunjunganTable.tglKunjungan,
        checkin: kunjunganTable.checkinAt,
        checkout: kunjunganTable.checkoutAt,
        idkunjungan: kunjunganTable.idKunjungan
       })
      .from(jadwalvisitTable).leftJoin(customerTable, eq(jadwalvisitTable.custCd, customerTable.custCode)).leftJoin(kunjunganTable, eq(jadwalvisitTable.kodeJadwal, kunjunganTable.kdJadvis))
      .where(and(and(and(eq(jadwalvisitTable.custCd, cust), isNull(customerTable.deletedAt),isNull(jadwalvisitTable.deletedAt), ne(kunjunganTable.idKunjungan,""))))).orderBy(desc(jadwalvisitTable.tanggal));
    return respon;
  } catch (error) {
    console.error("Error fetching customer data:", error);
    return [];
  }
}

// buat chart kunjungan module Home
export const chartVisit = async (username : string) => {
const monthh = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const d = new Date();
let bulan = d.getMonth();
let tahun = d.getFullYear();
const chartArray = []; 
    for (let i = 4; i > -2; i--) {
        if (bulan-i<1) {
            let bulanke = bulan+12-i
            let namabln = monthh[bulanke-1]
             try {
                const res = await db.select({ hitung: count()}) .from(kunjunganTable) .where(and(and(eq(sql<number>`EXTRACT(MONTH FROM ${kunjunganTable.tglKunjungan})`.mapWith(Number),bulanke),eq(kunjunganTable.userName,username),eq(sql<number>`EXTRACT(YEAR FROM ${kunjunganTable.tglKunjungan})`.mapWith(Number),tahun-1))))
                const { hitung } = res[0];
                try {
                    const res2 = await db.select({ hitung2: count()}) .from(kunjunganTable).leftJoin(quoteheadTable, eq(kunjunganTable.idKunjungan, quoteheadTable.idKunjungan)) .where(and(and(and(eq(sql<number>`EXTRACT(MONTH FROM ${kunjunganTable.tglKunjungan})`.mapWith(Number),bulanke),eq(kunjunganTable.userName,username),eq(sql<number>`EXTRACT(YEAR FROM ${kunjunganTable.tglKunjungan})`.mapWith(Number),tahun-1),ne(quoteheadTable.idKunjungan,' ')))))
                    const { hitung2 } = res2[0];
                    chartArray.push({
                        month : `${namabln}`,
                        totvis: hitung,
                        visquopo : hitung2
                    })
                } catch (error) {
                return 0;    
                }  
             } catch (err: any) {
             return 0;
             } 
        } else {
        let bulanke = bulan-i
        let namabln = monthh[bulanke-1]
            try {
                const res = await db.select({ hitung: count()}) .from(kunjunganTable) .where(and(and(eq(sql<number>`EXTRACT(MONTH FROM ${kunjunganTable.tglKunjungan})`.mapWith(Number),bulanke),eq(kunjunganTable.userName,username),eq(sql<number>`EXTRACT(YEAR FROM ${kunjunganTable.tglKunjungan})`.mapWith(Number),tahun))))
                const { hitung } = res[0];
                try {
                    const res2 = await db.select({ hitung2: count()}) .from(kunjunganTable).leftJoin(quoteheadTable, eq(kunjunganTable.idKunjungan, quoteheadTable.idKunjungan)) .where(and(and(and(eq(sql<number>`EXTRACT(MONTH FROM ${kunjunganTable.tglKunjungan})`.mapWith(Number),bulanke),eq(kunjunganTable.userName,username),eq(sql<number>`EXTRACT(YEAR FROM ${kunjunganTable.tglKunjungan})`.mapWith(Number),tahun),ne(quoteheadTable.idKunjungan,' ')))))
                    const { hitung2 } = res2[0];
                    chartArray.push({
                        month : `${namabln}`,
                        totvis: hitung,
                        visquopo : hitung2
                    })
                } catch (error) {
                   return 0;    
                }        
            } catch (err: any) {
                return 0;
            }  
        }       
    }
    return chartArray;
}
//batas buat chart kunjungan module Home
export const simpanJadwal = async (values: any)  => {
    //const hashedPassword = await new Argon2id().hash(values.password)
    //const userId = "jad-"+generateId(15) //jadi setelah password dienkripsi buat id panjangnya 15 karakter dan kirimkan ke variabel userId
    try {
        await db.insert(jadwalvisitTable).values({
                 tanggal: values.tanggal,
                 userName: values.userName,
                 tujuan: values.tujuan,
                 latAwal: values.latAwal,
                 longAwal: values.longAwal,
                 latAkhir: values.latAkhir,
                 longAkhir: values.longAkhir,
                 note: values.note,
                 custCd: values.custCd,
                 stage: values.stage
        }).returning({
           userName: jadwalvisitTable.userName
        })
        return {
            success: true,
            data: {
               userName: values.username
            },
        }
    } catch (error: any) {
        return {
            error: error?.message,
        }
    }
}

export async function ambilProyek(username: string) {
  try {
    const respon = await db
      .select({
        value: projectTable.kodeProyek,
        label: projectTable.nama,
      })
      .from(projectTable)
      .where(and(eq(projectTable.userName, username),isNull(projectTable.deletedAt)));
    return respon;
  } catch (error) {
    console.error("Error fetching project data:", error);
    return [];
  }
}

export async function ambilProyek2(kdproyek: string) {
   try {
        //const x = await db.select({FullName: userTable.fullName}).from(userTable).where(eq(userTable.id,id));
        const x = await db.query.projectTable.findFirst({
            where: (table) => eq(table.kodeProyek, kdproyek) ,
        })
        return x?.nama
        } catch (error) {
        console.log(error);
    }
}


export async function ambilProyek3(custCd: string) {
  try {
    const respon = await db
      .selectDistinct({
        value: canvasTable.kodeProyek,
        label: projectTable.nama,
      })
      .from(canvasTable).leftJoin(projectTable, eq(canvasTable.kodeProyek, projectTable.kodeProyek))
      .where(and(eq(canvasTable.custCd, custCd),isNull(projectTable.deletedAt)));
    return respon;
  } catch (error) {
    console.error("Error fetching project data:", error);
    return [];
  }
}

export async function ambilProyek4(custCd: string) {
  try {
    const respon = await db
      .selectDistinct({
        value: inqheadTable.kodeProyek,
        label: projectTable.nama,
      })
      .from(inqheadTable).leftJoin(projectTable, eq(inqheadTable.kodeProyek, projectTable.kodeProyek))
      .where(and(eq(inqheadTable.custCd, custCd),isNull(projectTable.deletedAt)));
    return respon;
  } catch (error) {
    console.error("Error fetching project data:", error);
    return [];
  }
}


export async function ambilProyek5(custCd: string) {
  try {
    const respon = await db
      .selectDistinct({
        value: quoteheadTable.kodeProyek,
        label: projectTable.nama,
      })
      .from(quoteheadTable).leftJoin(projectTable, eq(quoteheadTable.kodeProyek, projectTable.kodeProyek))
      .where(and(eq(quoteheadTable.custCd, custCd),isNull(projectTable.deletedAt)));
    return respon;
  } catch (error) {
    console.error("Error fetching project data:", error);
    return [];
  }
}

export async function ambilCanvassing(idkunjungan: string) {
  try {
    const respon = await db
      .select({
        canvasCode: canvasTable.canvasCode,
        namaCan: canvasTable.namaCan,
        tglCanvas: canvasTable.tglCanvas,
        userName: canvasTable.userName,
        metode: canvasTable.metode,
        tujuan: canvasTable.tujuan,
        hasil: canvasTable.hasil,
        fullName: customerTable.fullName,
        namaPic: canvasTable.namaPic,
        jabatanPic: canvasTable.jabatanPic,
        noKontak: canvasTable.noKontak,
        kodeProyek: canvasTable.kodeProyek,
        namaProyek: projectTable.nama,
        idKunjungan: canvasTable.idKunjungan,
        note: canvasTable.note,
        custCd: canvasTable.custCd
      })
      .from(canvasTable).leftJoin(customerTable, eq(canvasTable.custCd, customerTable.custCode))
      .leftJoin(projectTable, eq(canvasTable.kodeProyek, projectTable.kodeProyek))
      .where(and(isNull(canvasTable.deletedAt),eq(canvasTable.idKunjungan,idkunjungan)));
    return respon;
  } catch (error) {
    console.error("Error fetching Canvass data:", error);
    return [];
  }
}


export async function ambilCanvassingCd(canvasCode: string) {
  try {
    const respon = await db
      .select({
        canvasCode: canvasTable.canvasCode,
        namaCan: canvasTable.namaCan,
        tglCanvas: canvasTable.tglCanvas,
        userName: canvasTable.userName,
        metode: canvasTable.metode,
        tujuan: canvasTable.tujuan,
        hasil: canvasTable.hasil,
        fullName: customerTable.fullName,
        namaPic: canvasTable.namaPic,
        jabatanPic: canvasTable.jabatanPic,
        noKontak: canvasTable.noKontak,
        kodeProyek: canvasTable.kodeProyek,
        namaProyek: projectTable.nama,
        idKunjungan: canvasTable.idKunjungan,
        note: canvasTable.note,
        custCd: canvasTable.custCd
      })
      .from(canvasTable).leftJoin(customerTable, eq(canvasTable.custCd, customerTable.custCode))
      .leftJoin(projectTable, eq(canvasTable.kodeProyek, projectTable.kodeProyek))
      .where(and(isNull(canvasTable.deletedAt),eq(canvasTable.canvasCode, canvasCode)));
    return respon;
  } catch (error) {
    console.error("Error fetching Canvass data:", error);
    return [];
  }
}


export async function ambilAllCanvassing(username: string) {
  try {
    const respon = await db
      .select({
        canvasCode: canvasTable.canvasCode,
        namaCan: canvasTable.namaCan,
        tglCanvas: canvasTable.tglCanvas,
        userName: canvasTable.userName,
        metode: canvasTable.metode,
        tujuan: canvasTable.tujuan,
        hasil: canvasTable.hasil,
        fullName: customerTable.fullName,
        namaPic: canvasTable.namaPic,
        jabatanPic: canvasTable.jabatanPic,
        noKontak: canvasTable.noKontak,
        kodeProyek: canvasTable.kodeProyek,
        namaProyek: projectTable.nama,
        idKunjungan: canvasTable.idKunjungan,
        note: canvasTable.note,
        custCd: canvasTable.custCd,
        tglKunjungan: kunjunganTable.tglKunjungan || new Date()
      })
      .from(canvasTable).leftJoin(customerTable, eq(canvasTable.custCd, customerTable.custCode))
      .leftJoin(projectTable, eq(canvasTable.kodeProyek, projectTable.kodeProyek))
      .leftJoin(kunjunganTable, eq(canvasTable.idKunjungan, kunjunganTable.idKunjungan))
      .orderBy(desc(canvasTable.createdAt))
      .where(and(isNull(canvasTable.deletedAt),eq(canvasTable.userName, username)));
    return respon;
  } catch (error) {
    console.error("Error fetching Canvass data:", error);
    return [];
  }
}


export async function ambilAllInquiryHead(username: string) {
  try {
    const respon = await db
      .select({
        namaInq: inqheadTable.namaInq,
        tglInq: inqheadTable.tglInq,
        custCd: inqheadTable.custCd,
        fullName: customerTable.fullName,
        userName: inqheadTable.userName,
        namaPic: inqheadTable.namaPic,
        jabatanPic: inqheadTable.jabatanPic,
        noKontak: inqheadTable.noKontak,
        kodeProyek: inqheadTable.kodeProyek,
        namaProyek: projectTable.nama,
        idKunjungan: inqheadTable.idKunjungan,
        note: inqheadTable.note,
        inqCode: inqheadTable.inqCode
      })
      .from(inqheadTable).leftJoin(customerTable, eq(inqheadTable.custCd, customerTable.custCode))
      .leftJoin(projectTable, eq(inqheadTable.kodeProyek, projectTable.kodeProyek)) 
      .orderBy(desc(inqheadTable.createdAt))
      .where(and(isNull(inqheadTable.deletedAt),eq(inqheadTable.userName, username)));
    return respon;
  } catch (error) {
    console.error("Error fetching inquiry data:", error);
    return [];
  }
}

export async function ambilAllQuotationHead(username: string) {
  try {
    const respon = await db
      .select({
        namaQuo: quoteheadTable.namaQuo,
        tglQuote: quoteheadTable.tglQuote,
        custCd: quoteheadTable.custCd,
        fullName: customerTable.fullName,
        userName: quoteheadTable.userName,
        namaPic: quoteheadTable.namaPic,
        jabatanPic: quoteheadTable.jabatanPic,
        noKontak: quoteheadTable.noKontak,
        kodeProyek: quoteheadTable.kodeProyek,
        namaProyek: projectTable.nama,
        idKunjungan: quoteheadTable.idKunjungan,
        note: quoteheadTable.note,
        discount:quoteheadTable.discount,
        vat:quoteheadTable.vat,
        quoteCode: quoteheadTable.quoteCode
      })
      .from(quoteheadTable).leftJoin(customerTable, eq(quoteheadTable.custCd, customerTable.custCode))
      .leftJoin(projectTable, eq(quoteheadTable.kodeProyek, projectTable.kodeProyek)) 
      .orderBy(desc(quoteheadTable.createdAt))
      .where(and(isNull(quoteheadTable.deletedAt),eq(quoteheadTable.userName, username)));
    return respon;
  } catch (error) {
    console.error("Error fetching quotation data:", error);
    return [];
  }
}


export async function ambilAllPoHead(username: string) {
  try {
    const respon = await db
      .select({
        namaPo: pocusthTable.namaPo,
	      nomorPo: pocusthTable.nomorPo,
        tglPo: pocusthTable.tglPo,
        custCd: pocusthTable.custCd,
        fullName: customerTable.fullName,
        payment: pocusthTable.payment,
        delivery: pocusthTable.delivery,
        userName: pocusthTable.userName,
        namaPic: pocusthTable.namaPic,
        jabatanPic: pocusthTable.jabatanPic,
        noKontak: pocusthTable.noKontak,
        kodeProyek: pocusthTable.kodeProyek,
        namaProyek: projectTable.nama,
        idKunjungan: pocusthTable.idKunjungan,
        note: pocusthTable.note,
        poCode: pocusthTable.poCode,
        discount: pocusthTable.discount,
        vat: pocusthTable.vat,
      	noSo: pocusthTable.noSo
      })
      .from(pocusthTable).leftJoin(customerTable, eq(pocusthTable.custCd, customerTable.custCode))
      .leftJoin(projectTable, eq(pocusthTable.kodeProyek, projectTable.kodeProyek)) 
      .orderBy(desc(pocusthTable.createdAt))
      .where(and(isNull(pocusthTable.deletedAt),eq(pocusthTable.userName, username)));
    return respon;
  } catch (error) {
    console.error("Error fetching PO data:", error);
    return [];
  }
}

export const simpanProyek= async (values: z.infer<typeof ProjectSchema>)  => {
    //const hashedPassword = await new Argon2id().hash(values.password)
    const idProyek = "pyk-"+generateId(15) //jadi setelah password dienkripsi buat id panjangnya 15 karakter dan kirimkan ke variabel userId
    const tgl = new Date().toLocaleDateString()
    try {
        await db.insert(projectTable).values({
                  kodeProyek: idProyek,
                  nama: values.proyek,
                  tanggal: tgl,
                  userName: values.username,
                  stage: values.stage, //canvas, inq, quote, po
                  jenisTransac: values.jenis, //Retail, Project, OM (Operation and Maintenance), Other
                  targetProyek: Number(values.target),                      
                  note: values.note
        }).returning({
           userName: projectTable.userName
        })
        return {
            success: true,
            data: {
               userName: values.username
            },
        }
    } catch (error: any) {
        return {
            error: error?.message,
        }
    }
}

export const canvassing = async (values: z.infer<typeof CanvassSchema>)  => {
    //const hashedPassword = await new Argon2id().hash(values.password)
    const idCanvas = "can-"+generateId(15) //jadi setelah password dienkripsi buat id panjangnya 15 karakter dan kirimkan ke variabel userId
    const tgl = new Date().toLocaleDateString()
    try {
        await db.insert(canvasTable).values({
                  canvasCode: idCanvas,
                  namaCan: "CAN"+tgl+values.fullName,
                  tglCanvas: values.tglCan,
                  userName: values.username,
                  metode: values.metode,
                  tujuan: values.tujuan, //tujuan canvassing seperti meeting, survey, maintenance, lainya
                  hasil: values.hasil,
                  custCd: values.custCd,
                  namaPic: values.pic,
                  jabatanPic: values.jabatan,
                  noKontak: values.telephone,
                  kodeProyek: values.proyek,
                  idKunjungan: values.idkunjungan,
                  note: values.note
        }).returning({
           userName: canvasTable.userName
        })
        return {
            success: true,
            data: {
               userName: values.username
            },
        }
    } catch (error: any) {
        return {
            error: error?.message,
        }
    }
}


export async function ambilInquiryHead(idkunjungan: string) {
  try {
    const respon = await db
      .select({
        namaInq: inqheadTable.namaInq,
        tglInq: inqheadTable.tglInq,
        custCd: inqheadTable.custCd,
        fullName: customerTable.fullName,
        userName: inqheadTable.userName,
        namaPic: inqheadTable.namaPic,
        jabatanPic: inqheadTable.jabatanPic,
        noKontak: inqheadTable.noKontak,
        kodeProyek: inqheadTable.kodeProyek,
        namaProyek: projectTable.nama,
        idKunjungan: inqheadTable.idKunjungan,
        note: inqheadTable.note,
        inqCode: inqheadTable.inqCode
      })
      .from(inqheadTable).leftJoin(customerTable, eq(inqheadTable.custCd, customerTable.custCode))
      .leftJoin(projectTable, eq(inqheadTable.kodeProyek, projectTable.kodeProyek)) 
      .where(and(isNull(inqheadTable.deletedAt),eq(inqheadTable.idKunjungan,idkunjungan)));
    return respon;
  } catch (error) {
    console.error("Error fetching inquiry data:", error);
    return [];
  }
}

export async function ambilInquiryHead2(inqCode: string) {
  try {
    const respon = await db
      .select({
        inqCode: inqheadTable.inqCode,
        namaInq: inqheadTable.namaInq,
        tglInq: inqheadTable.tglInq,
        userName: inqheadTable.userName,
        custCd: inqheadTable.custCd,
        fullName: customerTable.fullName,
        namaPic: inqheadTable.namaPic,
        jabatanPic: inqheadTable.jabatanPic,
        noKontak: inqheadTable.noKontak,
        kodeProyek: inqheadTable.kodeProyek,
        namaProyek: projectTable.nama,
        idKunjungan: inqheadTable.idKunjungan,
        note: inqheadTable.note
      })
      .from(inqheadTable).leftJoin(customerTable, eq(inqheadTable.custCd, customerTable.custCode)) 
      .leftJoin(projectTable, eq(inqheadTable.kodeProyek, projectTable.kodeProyek)) 
      .where(and(isNull(inqheadTable.deletedAt),eq(inqheadTable.inqCode,inqCode)));
    return respon;
  } catch (error) {
    console.error("Error fetching inquiry data:", error);
    return [];
  }
}


export async function ambilInquiryDetail(idkunjungan: string) {
  try {
    const respon = await db
      .select({
        noBrg: inqdtTable.inqNo,
        inqCode: inqdtTable.inqCode,
        kodeBrg: inqdtTable.kodeBrg,
        namaBrg: inqdtTable.namaBrg, 
        qty: inqdtTable.qty,
      //  harga: inqdtTable.harga, 
        remark: inqdtTable.remark
      })
      .from(inqdtTable).leftJoin(inqheadTable, eq(inqdtTable.inqCode, inqheadTable.inqCode)) 
      .orderBy(asc(inqdtTable.inqNo))
      .where(and(isNull(inqdtTable.deletedAt),eq(inqheadTable.idKunjungan, idkunjungan)));
    return respon;
  } catch (error) {
    console.error("Error fetching inquiry detail data:", error);
    return [];
  }
}

export async function ambilInquiryDetail2(inqCode: string) {
  try {
    const respon = await db
      .select({
        noBrg: inqdtTable.inqNo,
        inqCode: inqdtTable.inqCode,
        kodeBrg: inqdtTable.kodeBrg,
        namaBrg: inqdtTable.namaBrg, 
        qty: inqdtTable.qty,
      //  harga: inqdtTable.harga, 
        remark: inqdtTable.remark
      })
      .from(inqdtTable).leftJoin(inqheadTable, eq(inqdtTable.inqCode, inqheadTable.inqCode)) 
      .orderBy(asc(inqdtTable.inqNo))
      .where(and(isNull(inqdtTable.deletedAt),eq(inqdtTable.inqCode, inqCode)));
    return respon;
  } catch (error) {
    console.error("Error fetching inquiry detail data:", error);
    return [];
  }
}
// buat dulu berdasarkan idkunjungan trus berdasarkan kodeproyek & cust cd trus berdasarkan cust cd
export async function ambilInquiryDetail3(idkunjungan: string) {
  try {
    const respon = await db
      .select({
        quoteCode: sql<string>`''`,
        harga: sql<number>`0`,
        noBrg: inqdtTable.inqNo,
     //   inqCode: inqdtTable.inqCode,
        kodeBrg: inqdtTable.kodeBrg,
        namaBrg: inqdtTable.namaBrg, 
        qty: inqdtTable.qty,
        remark: inqdtTable.remark
      })
      .from(inqdtTable).leftJoin(inqheadTable, eq(inqdtTable.inqCode, inqheadTable.inqCode))
      .orderBy(asc(inqdtTable.inqNo))
      .where(and(isNull(inqdtTable.deletedAt),eq(inqheadTable.idKunjungan, idkunjungan)));
    return respon;
  } catch (error) {
    console.error("Error fetching inquiry detail data:", error);
    return [];
  }
}

export async function ambilInquiryDetail4(kodeProyek: string, custcd: string) {
  try {
    const respon = await db
      .select({
        quoteCode: sql<string>`''`,
        harga: sql<number>`0`,
        noBrg: inqdtTable.inqNo,
     //   inqCode: inqdtTable.inqCode,
        kodeBrg: inqdtTable.kodeBrg,
        namaBrg: inqdtTable.namaBrg, 
        qty: inqdtTable.qty,
        remark: inqdtTable.remark
      })
      .from(inqdtTable).leftJoin(inqheadTable, eq(inqdtTable.inqCode, inqheadTable.inqCode))
      .orderBy(asc(inqdtTable.inqNo))
      .where(and(and(isNull(inqdtTable.deletedAt),eq(inqheadTable.kodeProyek, kodeProyek),eq(inqheadTable.custCd, custcd))));
    return respon;
  } catch (error) {
    console.error("Error fetching inquiry detail data:", error);
    return [];
  }
}


export async function ambilInquiryDetail5(custCode: string) {
  try {
    const respon = await db
      .select({
        quoteCode: sql<string>`''`,
        harga: sql<number>`0`,
        noBrg: inqdtTable.inqNo,
    //    inqCode: inqdtTable.inqCode,
        kodeBrg: inqdtTable.kodeBrg,
        namaBrg: inqdtTable.namaBrg, 
        qty: inqdtTable.qty,
      //  harga: inqdtTable.harga, 
        remark: inqdtTable.remark
      })
      .from(inqdtTable).leftJoin(inqheadTable, eq(inqdtTable.inqCode, inqheadTable.inqCode))
      .orderBy(asc(inqdtTable.inqNo))
      .where(and(isNull(inqdtTable.deletedAt),eq(inqheadTable.custCd, custCode)));
    return respon;
  } catch (error) {
    console.error("Error fetching inquiry detail data:", error);
    return [];
  }
}

export async function ambilInquiryDetail33(idkunjungan: string) {
  try {
    const respon = await db
      .select({
        poCode: sql<string>`''`,
        harga: sql<number>`0`,
        noBrg: inqdtTable.inqNo,
     //   inqCode: inqdtTable.inqCode,
        kodeBrg: inqdtTable.kodeBrg,
        namaBrg: inqdtTable.namaBrg, 
        qty: inqdtTable.qty,
        remark: inqdtTable.remark
      })
      .from(inqdtTable).leftJoin(inqheadTable, eq(inqdtTable.inqCode, inqheadTable.inqCode))
      .orderBy(asc(inqdtTable.inqNo))
      .where(and(isNull(inqdtTable.deletedAt),eq(inqheadTable.idKunjungan, idkunjungan)));
    return respon;
  } catch (error) {
    console.error("Error fetching inquiry detail data:", error);
    return [];
  }
}

export async function ambilInquiryDetail44(kodeProyek: string, custcd: string) {
  try {
    const respon = await db
      .select({
        poCode: sql<string>`''`,
        harga: sql<number>`0`,
        noBrg: inqdtTable.inqNo,
     //   inqCode: inqdtTable.inqCode,
        kodeBrg: inqdtTable.kodeBrg,
        namaBrg: inqdtTable.namaBrg, 
        qty: inqdtTable.qty,
        remark: inqdtTable.remark
      })
      .from(inqdtTable).leftJoin(inqheadTable, eq(inqdtTable.inqCode, inqheadTable.inqCode))
      .orderBy(asc(inqdtTable.inqNo))
      .where(and(and(isNull(inqdtTable.deletedAt),eq(inqheadTable.kodeProyek, kodeProyek),eq(inqheadTable.custCd, custcd))));
    return respon;
  } catch (error) {
    console.error("Error fetching inquiry detail data:", error);
    return [];
  }
}


export async function ambilInquiryDetail55(custCode: string) {
  try {
    const respon = await db
      .select({
        poCode: sql<string>`''`,
        harga: sql<number>`0`,
        noBrg: inqdtTable.inqNo,
    //    inqCode: inqdtTable.inqCode,
        kodeBrg: inqdtTable.kodeBrg,
        namaBrg: inqdtTable.namaBrg, 
        qty: inqdtTable.qty,
      //  harga: inqdtTable.harga, 
        remark: inqdtTable.remark
      })
      .from(inqdtTable).leftJoin(inqheadTable, eq(inqdtTable.inqCode, inqheadTable.inqCode))
      .orderBy(asc(inqdtTable.inqNo))
      .where(and(isNull(inqdtTable.deletedAt),eq(inqheadTable.custCd, custCode)));
    return respon;
  } catch (error) {
    console.error("Error fetching inquiry detail data:", error);
    return [];
  }
}


export async function ambilQuotationDetail33(idkunjungan: string) {
  try {
    const respon = await db
      .select({
        poCode: sql<string>`''`,
        noBrg: quotedtTable.quoteNo,
     //   inqCode: inqdtTable.inqCode,
        kodeBrg: quotedtTable.kodeBrg,
        namaBrg: quotedtTable.namaBrg, 
        qty: quotedtTable.qty,
        harga: quotedtTable.harga,
        remark: quotedtTable.remark
      })
      .from(quotedtTable).leftJoin(quoteheadTable, eq(quotedtTable.quoteCode, quoteheadTable.quoteCode))
      .orderBy(asc(quotedtTable.quoteNo))
      .where(and(isNull(quotedtTable.deletedAt),eq(quoteheadTable.idKunjungan, idkunjungan)));
    return respon;
  } catch (error) {
    console.error("Error fetching quote detail data:", error);
    return [];
  }
}

export async function ambilQuotationDetail44(kodeProyek: string, custcd: string) {
  try {
    const respon = await db
      .select({
        poCode: sql<string>`''`,
        noBrg: quotedtTable.quoteNo,
     //   inqCode: inqdtTable.inqCode,
        kodeBrg: quotedtTable.kodeBrg,
        namaBrg: quotedtTable.namaBrg, 
        qty: quotedtTable.qty,
        harga: quotedtTable.harga,
        remark: quotedtTable.remark
      })
      .from(quotedtTable).leftJoin(quoteheadTable, eq(quotedtTable.quoteCode, quoteheadTable.quoteCode))
      .orderBy(asc(quotedtTable.quoteNo))
      .where(and(and(isNull(quotedtTable.deletedAt),eq(quoteheadTable.kodeProyek, kodeProyek),eq(quoteheadTable.custCd, custcd))));
    return respon;
  } catch (error) {
    console.error("Error fetching quote detail data:", error);
    return [];
  }
}


export async function ambilQuotationDetail55(custCode: string) {
  try {
    const respon = await db
      .select({
        poCode: sql<string>`''`,
        noBrg: quotedtTable.quoteNo,
     //   inqCode: inqdtTable.inqCode,
        kodeBrg: quotedtTable.kodeBrg,
        namaBrg: quotedtTable.namaBrg, 
        qty: quotedtTable.qty,
        harga: quotedtTable.harga,
        remark: quotedtTable.remark
      })
      .from(quotedtTable).leftJoin(quoteheadTable, eq(quotedtTable.quoteCode, quoteheadTable.quoteCode))
      .orderBy(asc(quotedtTable.quoteNo))
      .where(and(isNull(quotedtTable.deletedAt),eq(quoteheadTable.custCd, custCode)));
    return respon;
  } catch (error) {
    console.error("Error fetching quote detail data:", error);
    return [];
  }
}
{/* 
export const inquiry = async (values: z.infer<typeof InquirySchema>) => {
  const idInquiry = `inq-${generateId(15)}`;
  const tgl = new Date().toLocaleDateString("sv-SE"); // ISO format like "2025-08-11"

  try {
    // Insert into inquiry header
    const [insertedHead] = await db
      .insert(inqheadTable)
      .values({
        inqCode: idInquiry,
        namaInq: `INQ${tgl}${values.fullName}`,
        tglInq: tgl,
        userName: values.userName,
        custCd: values.custCd,
        namaPic: values.namaPic,
        jabatanPic: values.jabatanPic,
        noKontak: values.noKontak,
        kodeProyek: values.kodeProyek,
        idKunjungan: values.idkunjungan,
        note: values.note,
      })
      .returning({
        userName: inqheadTable.userName,
      });

    // Insert into inquiry detail (can be looped for multiple items)
    await db.insert(inqdtTable).values({
      inqCode: idInquiry,
      kodeBrg: "AAA",
      namaBrg: "Testing 1",
      qty: 2,
      remark: "",
    });

    return {
      success: true,
      data: {
        userName: insertedHead.userName,
      },
    };
  } catch (error: any) {
    console.error("Inquiry insert error:", error);

    return {
      success: false,
      error: error?.message ?? "Unknown error",
    };
  }
}
*/}
export const simpanInquiry = async (inqcd: any, idkunjungan : any, tglInq : any, username: any, custCd: any, fullName: any, namaPic: any, jabatanPic: any, noKontak: any, kodeProyek: any, note: any, inquiryDetails: any ) => {
  //const idInquiry = `inq-${generateId(15)}`;
  const tgl = new Date().toLocaleDateString("sv-SE"); // ISO format like "2025-08-11"
  try {
    // Insert into inquiry header
    const [insertedHead] = await db
      .insert(inqheadTable)
      .values({
        inqCode: inqcd,
        namaInq: `INQ${tgl}${fullName}`,
        tglInq: tglInq,
        userName: username,
        custCd: custCd,
        namaPic: namaPic,
        jabatanPic: jabatanPic,
        noKontak: noKontak,
        kodeProyek: kodeProyek,
        idKunjungan: idkunjungan,
        note: note,
      })
      .returning({
        userName: inqheadTable.userName,
      });
    // Insert into inquiry detail (can be looped for multiple items)
    await db.insert(inqdtTable).values(inquiryDetails);

    return {
      success: true,
      data: {
          inqCode : inqcd
      },
    };
  } catch (error: any) {
    console.error("Inquiry insert error:", error);

    return {
      success: false,
      error: error?.message ?? "Unknown error",
    };
  }
}

//buat quotation

export async function ambilQuotationHead(idkunjungan: string) {
  try {
    const respon = await db
      .select({
        namaQuo: quoteheadTable.namaQuo,
        tglQuote: quoteheadTable.tglQuote,
        custCd: quoteheadTable.custCd,
        fullName: customerTable.fullName,
        userName: quoteheadTable.userName,
        namaPic: quoteheadTable.namaPic,
        jabatanPic: quoteheadTable.jabatanPic,
        noKontak: quoteheadTable.noKontak,
        kodeProyek: quoteheadTable.kodeProyek,
        namaProyek: projectTable.nama,
        idKunjungan: quoteheadTable.idKunjungan,
        note: quoteheadTable.note,
        discount:quoteheadTable.discount,
        vat:quoteheadTable.vat,
        total: quoteheadTable.total,
        quoteCode: quoteheadTable.quoteCode
      })
      .from(quoteheadTable).leftJoin(customerTable, eq(quoteheadTable.custCd, customerTable.custCode))
      .leftJoin(projectTable, eq(quoteheadTable.kodeProyek, projectTable.kodeProyek)) 
      .where(and(isNull(quoteheadTable.deletedAt),eq(quoteheadTable.idKunjungan,idkunjungan)));
    return respon;
  } catch (error) {
    console.error("Error fetching quotation data:", error);
    return [];
  }
}

export async function ambilQuotationHead2(quoteCode: string) {
  try {
    const respon = await db
      .select({
        quoteCode: quoteheadTable.quoteCode, 
        namaQuo: quoteheadTable.namaQuo,
        namaProyek: projectTable.nama,
        tglQuote: quoteheadTable.tglQuote,
        userName: quoteheadTable.userName,
        custCd: quoteheadTable.custCd,
        fullName: customerTable.fullName,
        namaPic: quoteheadTable.namaPic,
        jabatanPic: quoteheadTable.jabatanPic,
        noKontak: quoteheadTable.noKontak,
        kodeProyek: quoteheadTable.kodeProyek,
        note: quoteheadTable.note,
        discount: quoteheadTable.discount,
        vat: quoteheadTable.vat,
        total: quoteheadTable.total,
        idKunjungan: quoteheadTable.idKunjungan
      })
      .from(quoteheadTable).leftJoin(customerTable, eq(quoteheadTable.custCd, customerTable.custCode)) 
      .leftJoin(projectTable, eq(quoteheadTable.kodeProyek, projectTable.kodeProyek)) 
      .where(and(isNull(quoteheadTable.deletedAt),eq(quoteheadTable.quoteCode, quoteCode)));
    return respon;
  } catch (error) {
    console.error("Error fetching quote data:", error);
    return [];
  }
}

export async function ambilQuotationDetail(idkunjungan: string) {
  try {
    const respon = await db
      .select({
        noBrg: quotedtTable.quoteNo,
        quoteCode: quotedtTable.quoteCode,
        kodeBrg: quotedtTable.kodeBrg,
        namaBrg: quotedtTable.namaBrg, 
        qty: quotedtTable.qty,
        harga: quotedtTable.harga, 
        remark: quotedtTable.remark
      })
      .from(quotedtTable).leftJoin(quoteheadTable, eq(quotedtTable.quoteCode, quoteheadTable.quoteCode)) 
      .orderBy(asc(quotedtTable.quoteNo))
      .where(and(isNull(quotedtTable.deletedAt),eq(quoteheadTable.idKunjungan, idkunjungan)));
    return respon;
  } catch (error) {
    console.error("Error fetching quotation detail data:", error);
    return [];
  }
}

export async function ambilQuotationDetail2(quoteCode: string) {
  try {
    const respon = await db
      .select({
        noBrg: quotedtTable.quoteNo,
        quoteCode: quotedtTable.quoteCode,
        kodeBrg: quotedtTable.kodeBrg,
        namaBrg: quotedtTable.namaBrg, 
        qty: quotedtTable.qty,
        harga: quotedtTable.harga, 
        remark: quotedtTable.remark
      })
      .from(quotedtTable).leftJoin(quoteheadTable, eq(quotedtTable.quoteCode, quoteheadTable.quoteCode)) 
      .orderBy(asc(quotedtTable.quoteNo))
      .where(and(isNull(quotedtTable.deletedAt),eq(quotedtTable.quoteCode, quoteCode)));
    return respon;
  } catch (error) {
    console.error("Error fetching quotation detail data:", error);
    return [];
  }
}

export async function ambilQuotationDetail3(kodeProyek: string) {
  try {
    const respon = await db
      .select({
        noBrg: quotedtTable.quoteNo,
        poCode: sql<string>`''`,
        kodeBrg: quotedtTable.kodeBrg,
        namaBrg: quotedtTable.namaBrg, 
        qty: quotedtTable.qty,
        harga: quotedtTable.harga, 
        remark: quotedtTable.remark
      })
      .from(quotedtTable).leftJoin(quoteheadTable, eq(quotedtTable.quoteCode, quoteheadTable.quoteCode)) 
      .orderBy(asc(quotedtTable.quoteNo))
      .where(and(isNull(quotedtTable.deletedAt),eq(quoteheadTable.kodeProyek, kodeProyek)));
    return respon;
  } catch (error) {
    console.error("Error fetching quotation detail data:", error);
    return [];
  }
}

export async function ambilQuotationDetail4(custCode: string) {
  try {
    const respon = await db
      .select({
        noBrg: quotedtTable.quoteNo,
        poCode: sql<string>`''`,
        kodeBrg: quotedtTable.kodeBrg,
        namaBrg: quotedtTable.namaBrg, 
        qty: quotedtTable.qty,
        harga: quotedtTable.harga, 
        remark: quotedtTable.remark
      })
      .from(quotedtTable).leftJoin(quoteheadTable, eq(quotedtTable.quoteCode, quoteheadTable.quoteCode)) 
      .orderBy(asc(quotedtTable.quoteNo))
      .where(and(isNull(quotedtTable.deletedAt),eq(quoteheadTable.custCd, custCode)));
    return respon;
  } catch (error) {
    console.error("Error fetching quotation detail data:", error);
    return [];
  }
}

export const simpanQuotation = async (quocd: any, idkunjungan : any, username: any, tglQuote: any, custCd: any, fullName: any, namaPic: any, jabatanPic: any, noKontak: any, kodeProyek: any, note: any, discount: any, vat: any, total: any, quotationDetails: any ) => {
  //const idquotation = `inq-${generateId(15)}`;
 const tgl = new Date().toLocaleDateString("sv-SE"); // ISO format like "2025-08-11"
 console.log('tglQuote:', tglQuote)
  try {
    // Insert into quotation header
    const [insertedHead] = await db
      .insert(quoteheadTable)
      .values({
        quoteCode: quocd,
        namaQuo: `QUO${tgl}${fullName}`,
        tglQuote: tglQuote,
        userName: username,
        custCd: custCd,
        namaPic: namaPic,
        jabatanPic: jabatanPic,
        noKontak: noKontak,
        kodeProyek: kodeProyek,
        idKunjungan: idkunjungan,
        note: note,
        discount: discount,
        vat: vat,
        total: total
      })
      .returning({
        userName: quoteheadTable.userName,
      });
    // Insert into quotation detail (can be looped for multiple items)
    await db.insert(quotedtTable).values(quotationDetails);

    return {
      success: true,
      data: {
          quoteCode : quocd
      },
    };
  } catch (error: any) {
    console.error("quotation insert error:", error);

    return {
      success: false,
      error: error?.message ?? "Unknown error",
    };
  }
}

//batas buat quotation

//buat PO

export async function ambilPoHead(idkunjungan: string) {
  try {
    const respon = await db
      .select({
        namaPo: pocusthTable.namaPo,
	      nomorPo: pocusthTable.nomorPo,
        tglPo: pocusthTable.tglPo,
        custCd: pocusthTable.custCd,
        fullName: customerTable.fullName,
        payment: pocusthTable.payment,
        delivery: pocusthTable.delivery,
        userName: pocusthTable.userName,
        namaPic: pocusthTable.namaPic,
        jabatanPic: pocusthTable.jabatanPic,
        noKontak: pocusthTable.noKontak,
        kodeProyek: pocusthTable.kodeProyek,
        namaProyek: projectTable.nama,
        idKunjungan: pocusthTable.idKunjungan,
        note: pocusthTable.note,
        poCode: pocusthTable.poCode,
        discount: pocusthTable.discount,
        vat: pocusthTable.vat,
      	noSo: pocusthTable.noSo,
        total: pocusthTable.total
      })
      .from(pocusthTable).leftJoin(customerTable, eq(pocusthTable.custCd, customerTable.custCode))
      .leftJoin(projectTable, eq(pocusthTable.kodeProyek, projectTable.kodeProyek)) 
      .where(and(isNull(pocusthTable.deletedAt),eq(pocusthTable.idKunjungan,idkunjungan)));
    return respon;
  } catch (error) {
    console.error("Error fetching PO data:", error);
    return [];
  }
}

export async function ambilPoHead2(poCode: string) {
  try {
    const respon = await db
      .select({
       namaPo: pocusthTable.namaPo,
	      nomorPo: pocusthTable.nomorPo,
        tglPo: pocusthTable.tglPo,
        custCd: pocusthTable.custCd,
        fullName: customerTable.fullName,
        payment: pocusthTable.payment,
        delivery: pocusthTable.delivery,
        userName: pocusthTable.userName,
        namaPic: pocusthTable.namaPic,
        jabatanPic: pocusthTable.jabatanPic,
        noKontak: pocusthTable.noKontak,
        kodeProyek: pocusthTable.kodeProyek,
        namaProyek: projectTable.nama,
        idKunjungan: pocusthTable.idKunjungan,
        note: pocusthTable.note,
        poCode: pocusthTable.poCode,
        discount: pocusthTable.discount,
        vat: pocusthTable.vat,
      	noSo: pocusthTable.noSo,
        total: pocusthTable.total
      })
      .from(pocusthTable).leftJoin(customerTable, eq(pocusthTable.custCd, customerTable.custCode))
      .leftJoin(projectTable, eq(pocusthTable.kodeProyek, projectTable.kodeProyek))  
      .where(and(isNull(pocusthTable.deletedAt),eq(pocusthTable.poCode, poCode)));
    return respon;
  } catch (error) {
    console.error("Error fetching PO data:", error);
    return [];
  }
}

export async function ambilPoDetail(idkunjungan: string) {
  try {
    const respon = await db
      .select({
        noBrg: pocustdTable.poNo,
        poCode: pocustdTable.poCode,
        kodeBrg: pocustdTable.kodeBrg,
        namaBrg: pocustdTable.namaBrg, 
        qty: pocustdTable.qty,
        harga: pocustdTable.harga, 
        remark: pocustdTable.remark
      })
      .from(pocustdTable).leftJoin(pocusthTable, eq(pocustdTable.poCode, pocusthTable.poCode)) 
      .orderBy(asc(pocustdTable.poNo))
      .where(and(isNull(pocustdTable.deletedAt),eq(pocusthTable.idKunjungan, idkunjungan)));
    return respon;
  } catch (error) {
    console.error("Error fetching PO detail data:", error);
    return [];
  }
}


export async function ambilPoDetail2(poCode: string) {
  try {
    const respon = await db
      .select({
        noBrg: pocustdTable.poNo,
        poCode: pocustdTable.poCode,
        kodeBrg: pocustdTable.kodeBrg,
        namaBrg: pocustdTable.namaBrg, 
        qty: pocustdTable.qty,
        harga: pocustdTable.harga, 
        remark: pocustdTable.remark
      })
      .from(pocustdTable).leftJoin(pocusthTable, eq(pocustdTable.poCode, pocusthTable.poCode)) 
      .orderBy(asc(pocustdTable.poNo))
      .where(and(isNull(pocustdTable.deletedAt),eq(pocustdTable.poCode, poCode)));
    return respon;
  } catch (error) {
    console.error("Error fetching PO detail data:", error);
    return [];
  }
}

export const simpanPo = async (pocd: any, nomorPo: any, tglPo: any, noSo: any, pembayaran: any, delivery: any, idkunjungan : any, username: any, custCd: any, fullName: any, namaPic: any, jabatanPic: any, noKontak: any, kodeProyek: any, note: any, discount: any, vat: any, total: any, PODetails: any ) => {
  //const idPO = `po-${generateId(15)}`;
  const tgl = new Date().toLocaleDateString("sv-SE"); // ISO format like "2025-08-11"
  try {
    // Insert into PO header
    const [insertedHead] = await db
      .insert(pocusthTable)
      .values({
        poCode: pocd,
        namaPo: `PO${tgl}${fullName}`,
        nomorPo: nomorPo,
        tglPo: tglPo,
        payment: pembayaran,
        delivery: delivery,
        userName: username,
        custCd: custCd,
        namaPic: namaPic,
        jabatanPic: jabatanPic,
        noKontak: noKontak,
        kodeProyek: kodeProyek,
        idKunjungan: idkunjungan,
        note: note,
        discount: discount,
        vat: vat,
        noSo: noSo,
        total: total
      })
      .returning({
        userName: pocusthTable.userName,
      });
    // Insert into PO detail (can be looped for multiple items)
    await db.insert(pocustdTable).values(PODetails);

    return {
      success: true,
      data: {
          poCode : pocd
      },
    };
  } catch (error: any) {
    console.error("PO insert error:", error);

    return {
      success: false,
      error: error?.message ?? "Unknown error",
    };
  }
}

//batas buat PO

export const simpanVisit = async (username : any, kdjadvis : any, custCd : any, stage : any, alamat : any, note : any, checkIn: any, latitude : any, longitude: any, foto: any, lokasi: any)  => {
    //const hashedPassword = await new Argon2id().hash(values.password)
    const idVisit = "kun-"+generateId(15) //jadi setelah password dienkripsi buat id panjangnya 15 karakter dan kirimkan ke variabel userId
    try {
        await db.insert(kunjunganTable).values({
                 idKunjungan: idVisit,
                 tglKunjungan: new Date().toLocaleDateString(),
                 userName: username,
                 custCd: custCd,
                 stage: stage,
                 deskripsi: lokasi,
                 tujuanVisit: alamat,
                 hasilVisit: foto,
                // personVisited: values.personVisited,
                 kdFoto: idVisit,
                 buktiActivity: foto,
                 kdJadvis: kdjadvis,
                 note: note,
                 checkinAt: checkIn,//new Date().toLocaleTimeString(), buat tombol checkin visit otomatis membaca waktu saat itu ditekan dan geotaggingnya
              //   checkoutAt: values.checkoutAt, //buat tombol selesai kunjungan otomatis membaca waktu saat itu ditekan dan geotanggingnya
                 latAwal: latitude, 
                 longAwal: longitude, 
              //   latAkhir: values.latAkhir, 
              //   longAkhir: values.longAkhir
        }).returning({
           userName: kunjunganTable.userName
        })
        return {
            success: true,
            data: {
               userName: username
            },
        }
    } catch (error: any) {
        return {
            error: error?.message,
        }
    }
}

 export async function deleteJadwal(kdjadwal: any) {
  try {
    const deleted = await db
      .delete(jadwalvisitTable)
      .where(eq(jadwalvisitTable.kodeJadwal, kdjadwal))
      .returning(); // optional: return the deleted data

    return deleted;
  } catch (error) {
    console.error('Failed to delete jadwal:', error);
    throw error;
  }
}

export const updateCust = async (custCode : any) => {
    try {
        await db.update(customerTable)
          .set({ 
                 deletedAt: new Date()
           }) 
          .where(
              eq(customerTable.custCode, custCode)
          )
        console.log('Update successful!');
        return {
            success: true,
        }
      } catch (error: any) {
        return {
            error: error?.message,
        }
    }
  }

// buat approval customer
export async function ambilCustomerAdminIT() {
  try {
    const respon = await db
      .select({
        custCode: customerTable.custCode,
        fullName: customerTable.fullName,
        namaSales : salesTable.salesName, 
        cabang : salesTable.cabang
      })
      .from(customerTable)
      .leftJoin(salesTable, eq(customerTable.registeredBy, salesTable.userName))//.leftJoin(userTable, eq(attendanceTable.employeId, userTable.id))
      .orderBy(desc(customerTable.registeredAt))
      .where(and(isNull(customerTable.deletedAt), isNull(customerTable.approve)));
    return respon;
  } catch (error) {
    console.error("Error fetching customer data:", error);
    return [];
  }
}

export async function ambilCustomerArea(area: string) {
  try {
    const respon = await db
      .select({
        custCode: customerTable.custCode,
        fullName: customerTable.fullName,
        namaSales : salesTable.salesName, 
        cabang : salesTable.cabang
      })
      .from(customerTable)
      .leftJoin(salesTable, eq(customerTable.registeredBy, salesTable.userName))//.leftJoin(userTable, eq(attendanceTable.employeId, userTable.id))
      .orderBy(desc(customerTable.registeredAt))
      .where(and(isNull(customerTable.deletedAt),eq(salesTable.area, area), isNull(customerTable.approve)));
    return respon;
  } catch (error) {
    console.error("Error fetching customer data:", error);
    return [];
  }
}

export async function ambilCustomerCabang(cabang: string) {
  try {
    const respon = await db
      .select({
        custCode: customerTable.custCode,
        fullName: customerTable.fullName,
        namaSales : salesTable.salesName, 
      })
      .from(customerTable)
      .leftJoin(salesTable, eq(customerTable.registeredBy, salesTable.userName))//.leftJoin(userTable, eq(attendanceTable.employeId, userTable.id))
      .orderBy(desc(customerTable.registeredAt))
      .where(and(isNull(customerTable.deletedAt),eq(salesTable.cabang, cabang),isNull(customerTable.approve)));
    return respon;
  } catch (error) {
    console.error("Error fetching customer data:", error);
    return [];
  }
}

export const updateCustApprove = async (custCode : any, username : any) => {
    try {
        await db.update(customerTable)
          .set({ 
                 approve: 'approve',
                 approver: username ,
                 approveAt: new Date()
           }) 
          .where(
              eq(customerTable.custCode, custCode)
          )
        console.log('Update successful!');
        return {
            success: true,
        }
      } catch (error: any) {
        return {
            error: error?.message,
        }
    }
  }

export const updateCustDecline = async (custCode : any, username : any) => {
    try {
        await db.update(customerTable)
          .set({ 
                 approve: 'decline',
                 approver: username ,
                 approveAt: new Date()
           }) 
          .where(
              eq(customerTable.custCode, custCode)
          )
        console.log('Update successful!');
        return {
            success: true,
        }
      } catch (error: any) {
        return {
            error: error?.message,
        }
    }
  }  
// batas buat approval customer

//buat approval kunjungan
export async function ambilKunAdminIT() {
  try {
    const respon = await db
      .select({
        idKunjungan: kunjunganTable.idKunjungan,
        tglKunjungan: kunjunganTable.tglKunjungan,
        salesName: salesTable.salesName,
        cabang: salesTable.cabang,
        fullName: customerTable.fullName,
        note: kunjunganTable.note
      })
      .from(kunjunganTable)
      .leftJoin(salesTable, eq(kunjunganTable.userName, salesTable.userName))//.leftJoin(userTable, eq(attendanceTable.employeId, userTable.id))
      .leftJoin(customerTable, eq(kunjunganTable.custCd, customerTable.custCode))
      .orderBy(desc(kunjunganTable.createdAt))
      .where(
        and(
          isNull(kunjunganTable.deletedAt),
          gte(kunjunganTable.tglKunjungan, new Date('2025-10-10').toLocaleDateString('en-GB')),
          //isNull(kunjunganTable.note),
          eq(kunjunganTable.note,"")
        )
      );
    return respon;
  } catch (error) {
    console.error("Error fetching kunjungan data:", error);
    return [];
  }
}

export async function ambilKunRm(area: string) {
  try {
    const respon = await db
      .select({
        idKunjungan: kunjunganTable.idKunjungan,
        tglKunjungan: kunjunganTable.tglKunjungan,
        salesName: salesTable.salesName,
        cabang: salesTable.cabang,
        fullName: customerTable.fullName,
        note: kunjunganTable.note
      })
      .from(kunjunganTable)
      .leftJoin(salesTable, eq(kunjunganTable.userName, salesTable.userName))//.leftJoin(userTable, eq(attendanceTable.employeId, userTable.id))
      .leftJoin(customerTable, eq(kunjunganTable.custCd, customerTable.custCode))
      .orderBy(desc(kunjunganTable.createdAt))
      .where(
        and(
          isNull(kunjunganTable.deletedAt),
          gte(kunjunganTable.tglKunjungan, new Date('2025-10-10').toLocaleDateString('en-GB')),
          eq(salesTable.area, area),
        //  isNull(kunjunganTable.note),
          eq(kunjunganTable.note,"")
        )
      );
    return respon;
  } catch (error) {
    console.error("Error fetching kunjungan data:", error);
    return [];
  }
}

export async function ambilKunCabang(cabang: string) {
  try {
    const respon = await db
      .select({
        idKunjungan: kunjunganTable.idKunjungan,
        tglKunjungan: kunjunganTable.tglKunjungan,
        salesName: salesTable.salesName,
        cabang: salesTable.cabang,
        fullName: customerTable.fullName,
        note: kunjunganTable.note
      })
      .from(kunjunganTable)
      .leftJoin(salesTable, eq(kunjunganTable.userName, salesTable.userName))//.leftJoin(userTable, eq(attendanceTable.employeId, userTable.id))
      .leftJoin(customerTable, eq(kunjunganTable.custCd, customerTable.custCode))
      .orderBy(desc(kunjunganTable.createdAt))
      .where(
        and(
          isNull(kunjunganTable.deletedAt),
          gte(kunjunganTable.tglKunjungan, new Date('2025-10-10').toLocaleDateString('en-GB')),
          eq(salesTable.cabang, cabang),
        //  isNull(kunjunganTable.note),
          eq(kunjunganTable.note,"")
        )
      );
    return respon;
  } catch (error) {
    console.error("Error fetching kunjungan data:", error);
    return [];
  }
}

export const updateKunjungan = async (idKunjungan: any, note: any) => {
    try {
        await db.update(kunjunganTable)
          .set({ 
                 note: note
           }) 
          .where(
              eq(kunjunganTable.idKunjungan, idKunjungan)
          )
        console.log('Update successful!');
        return {
            success: true,
        }
      } catch (error: any) {
        return {
            error: error?.message,
        }
    }
  }
//batas buat approval kunjungan

export const updateCustomer = async (custCode : any, fullName3 : any, tier3: any, type3: any, provinsi3: any, kabKota3: any, kecamatan3: any, kelurahDs3: any, note3: any, remark3: any, target3: any, foto3: any, alamat3: any, lat3: any, long3: any, phone13: any, phone23: any, email3: any) => {
    try {
        await db.update(customerTable)
          .set({ 
                 fullName: fullName3,
                 tier: tier3,
                 type: type3,
                 provinsi: provinsi3,
                 kabKota: kabKota3,
                 kecamatan: kecamatan3,
                 kelurahDs: kelurahDs3,
                 note: note3,
                 remark: remark3,
                 target: target3,
                 foto: foto3,
                 alamat: alamat3,
                 lat: lat3,
                 longi: long3,
                 phone1: phone13,
                 phone2: phone23,
                 email: email3
           }) 
          .where(
              eq(customerTable.custCode, custCode)
          )
        console.log('Update successful!');
        return {
            success: true,
        }
      } catch (error: any) {
        return {
            error: error?.message,
        }
    }
  }

  
export const updateCanvass = async (canCode : any, kodeProyek : any, tglCan : any, custCd : any, metode: any,  namaPic: any, jabatanPic: any, noKontak: any, tujuan: any, note: any, hasil: any) => {
  console.log('canCode:', canCode)  
  console.log('tglCan:', tglCan)  
  console.log('custCd:', custCd)  
  console.log('namaPic:', namaPic)  
  console.log('jabatanPic:', jabatanPic)  
  console.log('noKontak:', noKontak)  
  console.log('kodeProyek:', kodeProyek)  
  console.log('note:', note)  
  console.log('metode:', metode)
  console.log('tujuan:', tujuan)
  console.log('hasil:', hasil)
  try {
        await db.update(canvasTable)
          .set({ 
                 kodeProyek: kodeProyek,
                 tglCanvas: tglCan,
                 custCd: custCd,
                 metode: metode,
                 namaPic: namaPic,
                 jabatanPic: jabatanPic,
                 noKontak: noKontak,  
                 tujuan: tujuan,       
                 note: note,
                 hasil: hasil
           }) 
          .where(
              eq(canvasTable.canvasCode, canCode)
          )
        console.log('Update successful!');
        return {
            success: true,
        }
      } catch (error: any) {
        return {
            error: error?.message,
        }
    }
  }

  
export const updateInquiry = async (inqCode : any, tglInq : any, custCd : any, namaPic: any, jabatanPic: any, noKontak: any, kodeProyek: any, note: any) => {
  console.log('inqCode:', inqCode)  
  console.log('tglInq:', tglInq)  
  console.log('custCd:', custCd)  
  console.log('namaPic:', namaPic)  
  console.log('jabatanPic:', jabatanPic)  
  console.log('noKontak:', noKontak)  
  console.log('kodeProyek:', kodeProyek)  
  console.log('note:', note)  
  try {
        await db.update(inqheadTable)
          .set({ 
                 tglInq: tglInq,
                 custCd: custCd,
                 namaPic: namaPic,
                 jabatanPic: jabatanPic,
                 noKontak: noKontak,
                 kodeProyek: kodeProyek,
                 note: note
           }) 
          .where(
              eq(inqheadTable.inqCode, inqCode)
          )
        console.log('Update successful!');
        return {
            success: true,
        }
      } catch (error: any) {
        return {
            error: error?.message,
        }
    }
  }

  export const updateInqDet = async (inqCode : any, inquiryDetails: any) => {
    try {
      await db.transaction(async (tx) => {
        await tx.update(inqdtTable).set({ deletedAt: new Date() }).where(eq(inqdtTable.inqCode, inqCode));
        await tx.insert(inqdtTable).values(inquiryDetails).returning({
           inqCode: inqdtTable.inqCode
        })
        return {
            success: true,
            data: {
               inqCode: inqCode
            },
        }
      });
    } catch (error: any) {
    console.error("Inquiry insert error:", error);
    return {
      success: false,
      error: error?.message ?? "Unknown error",
    };
  }}

export const updateQuotation = async (quoteCode : any, tglQuote : any, custCd : any, namaPic: any, jabatanPic: any, noKontak: any, kodeProyek: any, note: any, diskon: any, ppn: any) => {
  try {
        await db.update(quoteheadTable)
          .set({ 
                 tglQuote: tglQuote,
                 custCd: custCd,
                 namaPic: namaPic,
                 jabatanPic: jabatanPic,
                 noKontak: noKontak,
                 kodeProyek: kodeProyek,
                 note: note,
                 discount: diskon,
                 vat: ppn
           }) 
          .where(
              eq(quoteheadTable.quoteCode, quoteCode)
          )
        console.log('Update successful!');
        return {
            success: true,
        }
      } catch (error: any) {
        return {
            error: error?.message,
        }
    }
  }

  export const updateQuoDet = async (quoteCode : any, quotationDetails: any) => {
    try {
      await db.transaction(async (tx) => {
        await tx.update(quotedtTable).set({ deletedAt: new Date() }).where(eq(quotedtTable.quoteCode, quoteCode));
        await tx.insert(quotedtTable).values(quotationDetails).returning({
           quoteCode: quotedtTable.quoteCode
        })
        return {
            success: true,
            data: {
               quoteCode: quoteCode
            },
        }
      });
    } catch (error: any) {
    console.error("Quotation insert error:", error);
    return {
      success: false,
      error: error?.message ?? "Unknown error",
    };
  }}

export const updateTotalQuo = async (quoteCode : any, total: any) => {  
  try {
        await db.update(quoteheadTable)
          .set({ 
                 total: total
           }) 
          .where(
              eq(quoteheadTable.quoteCode, quoteCode)
          )
        console.log('Update successful!');
        return {
            success: true,
        }
      } catch (error: any) {
        return {
            error: error?.message,
        }
    }
  }

export const updateTotalPo = async (poCode : any, total: any) => {  
  try {
        await db.update(pocusthTable)
          .set({ 
                 total: total
           }) 
          .where(
              eq(pocusthTable.poCode, poCode)
          )
        console.log('Update successful!');
        return {
            success: true,
        }
      } catch (error: any) {
        return {
            error: error?.message,
        }
    }
  }
  
export const updatePo = async (poCode : any, nomorPo : any, noSo : any, payment : any, delivery: any, tglPo : any, custCd : any, namaPic: any, jabatanPic: any, noKontak: any, kodeProyek: any, note: any, discount: any, vat: any) => {  
  console.log("payment:", payment)
  try {
        await db.update(pocusthTable)
          .set({ 
                 nomorPo: nomorPo,
                 noSo: noSo,
                 payment: payment,
                 delivery: delivery,
                 tglPo: tglPo,
                 custCd: custCd,
                 namaPic: namaPic,
                 jabatanPic: jabatanPic,
                 noKontak: noKontak,
                 kodeProyek: kodeProyek,
                 note: note,
                 discount: discount,
                 vat: vat
           }) 
          .where(
              eq(pocusthTable.poCode, poCode)
          )
        console.log('Update successful!');
        return {
            success: true,
        }
      } catch (error: any) {
        return {
            error: error?.message,
        }
    }
  }

   export const updatePoDet = async (poCode : any, poDetails: any) => {
    try {
      await db.transaction(async (tx) => {
        await tx.update(pocustdTable).set({ deletedAt: new Date() }).where(eq(pocustdTable.poCode, poCode));
        await tx.insert(pocustdTable).values(poDetails).returning({
           poCode: pocustdTable.poCode
        })
        return {
            success: true,
            data: {
               poCode: poCode
            },
        }
      });
    } catch (error: any) {
    console.error("po insert error:", error);
    return {
      success: false,
      error: error?.message ?? "Unknown error",
    };
  }}

  export const updateVisit = async (kdjadvisit : any, latitude: any, longitude: any, foto: any, alamat: any, note: any, lokasi: any) => {
    try {
        await db.update(kunjunganTable)
          .set({ 
                  checkoutAt: new Date().toLocaleTimeString(),
                  latAkhir: latitude,
                  longAkhir: longitude,
                  buktiActivity: foto,
                  tujuanVisit: alamat,
                  note: note,
                  personVisited: lokasi
           }) 
          .where(
              eq(kunjunganTable.kdJadvis, kdjadvisit)
          )
        console.log('Update successful!');
        return {
            success: true,
        }
      } catch (error: any) {
        return {
            error: error?.message,
        }
    }
  }
{/* 
export const updateCustomer = async (custCode: any,fullName2 : any, tier2: any, type2: any, provinsi2: any, kabKota2: any,kecamatan2: any, kelurahDs2: any, alamat2: any,
            lat2: any, longi2: any, phone12: any, phone22: any, email2: any, kdFoto2: any, foto2: any, note2: any, remark2: any, target2: any) => {
    try {
        await db.update(customerTable)
          .set({ 
                 fullName: fullName2, 
                 tier: tier2, 
                 type: type2, 
                 provinsi: provinsi2, 
                 kabKota: kabKota2,
                 kecamatan: kecamatan2, 
                 kelurahDs: kelurahDs2, 
                 alamat: alamat2,
                 lat: lat2, 
                 longi: longi2, 
                 phone1: phone12, 
                 phone2: phone22, 
                 email: email2, 
                 kdFoto: kdFoto2, 
                 foto: foto2, 
                 note: note2, 
                 remark: remark2, 
                 target: target2
           }) 
          .where(and
            (
              eq(custCode, custCode ),     
            )
          )
        console.log('Update successful!');
        return {
            success: true,
        }
      } catch (error: any) {
        return {
            error: error?.message,
        }
    }
  }
*/}
export const updateJadwal = async (kdjadwal : any, tanggal2: any, custCode2: any, stage2: any, note2: any, tujuan2: any, lat2: any, long2 : any) => {
    try {
        await db.update(jadwalvisitTable)
          .set({ tanggal: tanggal2,
                 custCd: custCode2,
                 tujuan: tujuan2,
                 latAkhir: lat2,
                 longAkhir: long2,
                 stage: stage2,
                 note: note2
           })  // Fields to update
          .where(and
            (
              eq(jadwalvisitTable.kodeJadwal, kdjadwal ),       // Condition 1: id equals 1
             // eq(attendanceTable.tanggal, values.tanggal) // Condition 2: name equals 'John'
            )
          )
         // .execute();
        console.log('Update successful!');
        return {
            success: true,
            //data: {
            //   idAbs,
            //},
        }
      } catch (error: any) {
        return {
            error: error?.message,
        }
    }
  }

{/* 
export const absentmsk = async (values: z.infer<typeof AttendSchema>) => {
    const idAbs = generateId(15); 
   // console.log(values)
   // const hashedPassword = await new Argon2id().hash(values.password)
   // const userId = generateId(15) //jadi setelah password dienkripsi buat id panjangnya 15 karakter dan kirimkan ke variabel userId
    try {
        await db.insert(attendanceTable).values({
            id: idAbs,
            employeId: values.employeID,
            jenisKehadiran: values.jenisKehadiran,
            tanggal: values.tanggal,
            startTime: values.startTime,
            lokasi: values.lokasi,
         // endTime: values.endTime
        }).returning({
            employeId: attendanceTable.employeId,
            jenisKehadiran: attendanceTable.jenisKehadiran,
            tanggal: attendanceTable.tanggal,
            startTime: attendanceTable.startTime,
            lokasi: attendanceTable.lokasi
        })

        return {
            success: true,
            data: {
               idAbs,
            },
        }
            
    } catch (error: any) {
        return {
            error: error?.message,
        }
    }
}

export const absentklr = async (values: z.infer<typeof AttendSchema>) => {
    try {
        await db.update(attendanceTable)
          .set({ endTime: values.endTime })  // Fields to update
          .where(and
            (
              eq(attendanceTable.employeId, values.employeID),       // Condition 1: id equals 1
              eq(attendanceTable.tanggal, values.tanggal) // Condition 2: name equals 'John'
            )
          )
         // .execute();
        console.log('Update successful!');
        return {
            success: true,
            //data: {
            //   idAbs,
            //},
        }
      } catch (error: any) {
        return {
            error: error?.message,
        }
    }
  }

  export async function getAttendance() {
    try {
        const attendances = await db.query.attendanceTable.findMany();
        return attendances;
    } catch (error) {
        console.log(error);
    }
  }

  export async function createAttendance(data: AttProps) {
    const idAbs = generateId(15); 
    try {
       await db.insert(attendanceTable).values({
        id: idAbs,
       // employeId: "nyzp0hlx2ka20v7"
       employeId: data["Employed ID"],
       jenisKehadiran: data["Jenis Kehadiran"],
       tanggal:   data["Date"],
       startTime: data["Start Time"],
       endTime: data["End Time"],
       lokasi: data["Lokasi"]
       // startTime: data["Start Time"],
       //. endTime: data["End Time"],
      //  lokasi: data["Lokasi"]
     // data yg diimport bisa juga utk sebagian table saja asal mandartory field wajib terisi
     // lokasi: values.lokasi,
     // endTime: values.endTime
    }).returning();
    revalidatePath("/importxls")  
    } catch (error) {
        console.log(error)
    }
  }

  export async function createbulkAttendance(attendances: AttProps[]) {
    try {
        for (const attendance of attendances) {
          // console.log ("dah ok ya")
           // console.log(attendance)
            await createAttendance(attendance)
        }
    } catch (error) {
        console.log(error);
    }
  }

  export async function deleteAttendance() {
    try {
        await db.delete(attendanceTable).returning();
        revalidatePath("/importxls");  
        } catch (error) {
        console.log(error);
    }
}


export async function rekapNormal(id: string) {
    try {
        return await db.select({ count: count(attendanceTable.employeId)}).from(attendanceTable).where(and(eq(attendanceTable.employeId,id),eq(attendanceTable.jenisKehadiran,"Normal")));
         // return db.select({ count: count(attendanceTable.employeId)}).from(attendanceTable).where(and(eq(attendanceTable.employeId,id),eq(attendanceTable.jenisKehadiran,"Normal")));    
       // type Result = {
       //     count: number;
       //   }[];
        //  return x
        } catch (error) {
        console.log(error);
    }
}

export async function rekapSakit(id: string) {
    try {
        return await db.select({ count: count(attendanceTable.employeId)}).from(attendanceTable).where(and(eq(attendanceTable.employeId,id),eq(attendanceTable.jenisKehadiran,"Sakit")));
        } catch (error) {
        console.log(error);
    }
}

export async function rekapDinas(id: string) {
    try {
        return await db.select({ count: count(attendanceTable.employeId)}).from(attendanceTable).where(and(eq(attendanceTable.employeId,id),eq(attendanceTable.jenisKehadiran,"Dinas Luar")));
        } catch (error) {
        console.log(error);
    }
}
     
export async function rekapIzin(id: string) {
    try {
        return await db.select({ count: count(attendanceTable.employeId)}).from(attendanceTable).where(and(eq(attendanceTable.employeId,id),eq(attendanceTable.jenisKehadiran,"Izin")));
        } catch (error) {
        console.log(error);
    }
}
     
export async function rekapCuti(id: string) {
    try {
        return await db.select({ count: count(attendanceTable.employeId)}).from(attendanceTable).where(and(eq(attendanceTable.employeId,id),eq(attendanceTable.jenisKehadiran,"Cuti")));
        } catch (error) {
        console.log(error);
    }
}
     
export async function rekapVisit(id: string) {
    try {
        return await db.select({ count: count(attendanceTable.employeId)}).from(attendanceTable).where(and(eq(attendanceTable.employeId,id),eq(attendanceTable.jenisKehadiran,"Visit")));
        } catch (error) {
        console.log(error);
    }
}
     
*/}

//buat sementara saja

  export async function getAttendance(username: any) {
    try {
        const attendances = await db.query.customerTable.findMany({
          where: eq(customerTable.registeredBy, username),
          orderBy: [desc(customerTable.registeredAt)], 
        });
        return attendances;
    } catch (error) {
        console.log(error);
    }
  }

  export async function createAttendance(data: AttProps, username: any) {
    const idAbs = "cus-"+generateId(15); 
    try {
       await db.insert(customerTable).values({
       custCode: idAbs,
       // employeId: "nyzp0hlx2ka20v7"
       fullName: data["Nama Lengkap Customer"],
       tier: data["Tier"],
       type:   data["Type"],
       provinsi: data["Provinsi"],
       kabKota: data["Kabupaten Kota"],
       kecamatan: data["Kecamatan"],
       kelurahDs: data["Kelurahan Desa"],
       alamat: data["Alamat"],
       phone1: data["Phone 1"],
       phone2: data["Phone 2"],
       email: data["Email"],
       note: data["Note"],
       remark: data["Remark"],
       target: data["Target"],
       kdFoto: idAbs,
       foto: "https://res.cloudinary.com/dzywdla2j/image/upload/v1758853257/customers_vomiul.jpg",
       lat: data["Latitude"],
       longi: data["Longitude"],
       registeredBy: username
       // startTime: data["Start Time"],
       //. endTime: data["End Time"],
      //  lokasi: data["Lokasi"]
     // data yg diimport bisa juga utk sebagian table saja asal mandartory field wajib terisi
     // lokasi: values.lokasi,
     // endTime: values.endTime
    }).returning();
    revalidatePath("/importxls")  
    } catch (error) {
        console.log(error)
    }
  }

  export async function createbulkAttendance(attendances: AttProps[], username: any) {
    try {
        for (const attendance of attendances) {
          // console.log ("dah ok ya")
           // console.log(attendance)
            await createAttendance(attendance, username)
        }
    } catch (error) {
        console.log(error);
    }
  }

  export async function deleteAttendance() {
    try {
        await db.delete(attendanceTable).returning();
        revalidatePath("/importxls");  
        } catch (error) {
        console.log(error);
    }
}
//batas buat sementara saja