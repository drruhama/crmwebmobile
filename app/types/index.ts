import { DisclosureButton } from "@headlessui/react"
import { z } from "zod"

export const SignUpSchema = z.object({
    username: z.string().email().toLowerCase(),
    password: z.string().min(6, { message: "Password minimal 6 karakter"}),
    confirmPassword: z.string().min(6, { message: "Password minimal 6 karakter"}),
    fullname: z.string().min(2).max(50),
  }).refine((data) => data.password === data.confirmPassword, {
      message: "Password tidak cocok",
      path: ["confirmPassword"]
  })

export const SignUpSchema2 = z.object({
    userName: z.string().email().toLowerCase(),
    salesCode: z.string(),
    salesName: z.string().min(4, { message: "Nama minimal 4 huruf"}),
    jabatan: z.string().min(2, { message: "Jabatan wajib diisi"}),
    alamatDomisili: z.string().min(5, { message: "Alamat rumah minimal 5 huruf"}),
    alamatKtr: z.string().min(5, { message: "Alamat kantor minimal 5 huruf"}),
    cabang: z.string().min(2, { message: "Cabang wajib diisi"}),
    area: z.string().min(2, { message: "Area wajib diisi"}),
    noHandphone: z.string().min(5, { message: "No Handphone wajib diisi"}),
    kdFoto: z.string(),
    foto: z.string().min(4, { message: "Foto diri wajib diisi"}),
    note: z.string().optional()
  })

  export const SignInSchema = z.object({
    username: z.string().email().toLowerCase(),
    password: z.string().min(6, { message: "Password minimal 6 karakter"}),
    //confirmPassword: z.string().min(8, { message: "Password must be at least 8 characters long"}),
  })

  export const CustomerSchema = z.object({
//    custCode: z.string(),
    fullName: z.string().trim().min(3, { message: "Nama minimal 3 huruf"}),
    tier: z.string().min(2, { message: "Tier wajib diisi"}),
    type: z.string().min(2, { message: "Type wajib diisi"}),
    provinsi: z.string().min(2, { message: "Provinsi wajib diisi"}),
    kabKota: z.string().min(2, { message: "Kabupaten/ Kota wajib diisi dgn benar"}),
    kecamatan: z.string().min(2, { message: "Kecamatan wajib diisi dgn benar"}),
    kelurahDs: z.string().min(2, { message: "Kelurahan/ Desa wajib diisi dgn benar"}),
    alamat: z.string().min(2, { message: "Alamat/nama jalan dan nomor rumah customer wajib diisi"}),
    phone1: z.string().min(5, { message: "Telp 1. wajib diisi"}),
    phone2: z.string().optional(),
    email: z.string().optional(),
    foto: z.string().min(4, { message: "Foto customer wajib diisi"}),
    note: z.string().optional(),
    remark: z.string().optional(),
    target: z.string().optional(),
    lat: z.preprocess((val) => val === null ? null : Number(val), z.number().nullable()),
    long: z.preprocess((val) => val === null ? null : Number(val), z.number().nullable()),
    username: z.string()
  })

  export const VisitSchema = z.object({
       //idKunjungan: z.string(),
       // tglKunjungan: z.date(),
       // waktuKunjungan: time("waktu_kunjungan").notNull(), //sama buat default now di codingnya
        userName: z.string().email().toLowerCase(),
        custCd: z.string(),
        stage: z.enum(["Canvass","Inquiry","Quotation","PO","Lainnya"]),
        deskripsi: z.string(),
        tujuanVisit: z.string().min(4, { message: "Alamat customer/ kunjungan tidak boleh kosong, min 4 huruf"}),
        personVisited: z.string(),
        buktiActivity: z.string().min(1, { message: "Harap foto kunjungan berselfie dgn customer"}),
        kdJadvis: z.string(),
        note: z.string().optional(),
        checkinAt: z.string(),
        checkoutAt: z.string(),
        latAwal: z.number(),
        longAwal: z.number(),
        latAkhir: z.number(),
        longAkhir: z.number(),
        createdAt: z.string(),
        deletedAt: z.string().optional()
  })

  export const CanvassSchema = z.object({
       //idKunjungan: z.string(),
       // tglKunjungan: z.date(),
       // waktuKunjungan: time("waktu_kunjungan").notNull(), //sama buat default now di codingnya
        proyek: z.string().min(3, { message: "Proyek tidak boleh kosong, min 3 huruf"}),
        tglCan: z.string().min(1, { message : "Tanggal Canvassing wajib diisi"}),
        custCd: z.string().min(3, { message: "Nama Customer wajib diisi"}),
        fullName: z.string(), 
        metode: z.enum(["Kunjungan/ Visit","Telepon/ Call","Email","Chat/ SMS","Lainnya"]),
        pic: z.string().min(3, { message: "PIC tidak boleh kosong, min 3 huruf"}),
        jabatan: z.enum(["CEO","Marketing","Purchasing","Engineer","Lainnya"]),
        telephone: z.string().min(6, { message: "Nomor kontak tidak boleh kosong, min 6 angka"}),
        note: z.string().optional(),
        tujuan: z.enum(["Meeting","Survey","Maintenance","Lainnya"]),
        hasil: z.string().min(4, { message: "Hasil Canvassing tidak boleh kosong, min 4 huruf"}),
        username: z.string(),
        idkunjungan: z.string().optional()
  })

  export const InquirySchema = z.object({
        kodeProyek: z.string().min(3, { message: "Proyek tidak boleh kosong, min 3 huruf"}),
        custCd: z.string().min(3, { message: "Nama Customer wajib diisi"}),
        fullName: z.string(),
        namaPic: z.string().min(3, { message: "PIC tidak boleh kosong, min 3 huruf"}),
        jabatanPic: z.enum(["CEO","Marketing","Purchasing","Engineer","Lainnya"]),
        noKontak: z.string().min(6, { message: "No kontak wajib diisi panjang minimal 6"}),
        note: z.string().optional(),
        userName: z.string(),
        idkunjungan: z.string().optional()
  })

    export const QuotationSchema = z.object({
        kodeProyek: z.string().min(3, { message: "Proyek tidak boleh kosong, min 3 huruf"}),
        custCd: z.string().min(3, { message: "Nama Customer wajib diisi"}),
        fullName: z.string(),
        namaPic: z.string().min(3, { message: "PIC tidak boleh kosong, min 3 huruf"}),
        jabatanPic: z.enum(["CEO","Marketing","Purchasing","Engineer","Lainnya"]),
        noKontak: z.string().min(6, { message: "No kontak wajib diisi panjang minimal 6"}),
        note: z.string().optional(),
        discount: z.number().optional(),
        vat: z.number().optional(),
        userName: z.string(),
        idkunjungan: z.string().optional()
  })

      export const PoSchema = z.object({
        kodeProyek: z.string().min(3, { message: "Proyek tidak boleh kosong, min 3 huruf"}),
        nomorPo: z.string().min(1, { message: "Nomor PO tidak boleh kosong, wajib diisi"}),
        payment: z.string().optional(),
        delivery: z.string().optional(),
        custCd: z.string().min(3, { message: "Nama Customer wajib diisi"}),
        fullName: z.string(),
        namaPic: z.string().min(3, { message: "PIC tidak boleh kosong, min 3 huruf"}),
        jabatanPic: z.enum(["CEO","Marketing","Purchasing","Engineer","Lainnya"]),
        noKontak: z.string().min(6, { message: "No kontak wajib diisi panjang minimal 6"}),
        note: z.string().optional(),
        userName: z.string(),
        idkunjungan: z.string().optional(),
        noSo: z.string().optional(),
        discount: z.number().optional(),
        vat: z.number().optional()
  })

  export const JadwalSchema = z.object({
    tanggal: z.date(),
    userName: z.string().min(2, { message: "Tidak ada username!"}),
    tujuan: z.string().min(4, { message: "Wajib diisi minimal 4 karakter"}),
    latAwal: z.number(),
    longAwal: z.number(),
    latAkhir: z.number(),
    longAkhir: z.number(),
    note: z.string().optional(),
    custCd: z.string().min(4, { message: "Customer wajib diisi minimal 4 karakter"}),
    stage: z.string().min(2, { message: "Stage wajib diisi" })
  })

  export const ProjectSchema = z.object({
        proyek: z.string().min(3, { message: "Proyek tidak boleh kosong, min 3 huruf"}),
        jenis: z.string().min(1, { message: "Jenis wajib diisi tidak boleh kosong"}),
        stage: z.enum(["Canvass","Inquiry","Quotation","PO"]),
        target: z.number({ invalid_type_error: "Target harus berupa angka tanpa ada koma" }),
        note: z.string().optional(),
        username: z.string().min(3, { message: "Username tidak boleh kosong, min 3 huruf"})
  })