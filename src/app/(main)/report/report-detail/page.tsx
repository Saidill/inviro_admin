"use client";
import { DataTable } from "@/app/components/datatable";
import { ColumnDef } from "@tanstack/react-table";

type DataReport = {
  nama: string;
  unit: string;
  tanggal: string;
  checkin: string;
  checkout: string;
  keterangan: string;
  lokasi: string;
  izin: string;
};

// === Dummy Data ===
const data: DataReport[] = [
  {
    nama: "Bunga",
    unit: "Yogyakarta",
    tanggal: "12-01-2025",
    checkin: "07:15",
    checkout: "17:20",
    keterangan: "Office",
    lokasi: "Sleman",
    izin: "",
  },
  {
    nama: "Bunga",
    unit: "Yogyakarta",
    tanggal: "12-01-2025",
    checkin: "--:--",
    checkout: "--:--",
    keterangan: "",
    lokasi: "",
    izin: "Izin",
  },
  {
    nama: "Bunga",
    unit: "Yogyakarta",
    tanggal: "12-01-2025",
    checkin: "07:15",
    checkout: "17:20",
    keterangan: "Office",
    lokasi: "Sleman",
    izin: "",
  },
  {
    nama: "Bunga",
    unit: "Yogyakarta",
    tanggal: "12-01-2025",
    checkin: "07:15",
    checkout: "17:20",
    keterangan: "Lapangan",
    lokasi: "Solo",
    izin: "",
  },
  {
    nama: "Bunga",
    unit: "Yogyakarta",
    tanggal: "12-01-2025",
    checkin: "--:--",
    checkout: "--:--",
    keterangan: "",
    lokasi: "",
    izin: "Sakit",
  },
  {
    nama: "Bunga",
    unit: "Yogyakarta",
    tanggal: "12-01-2025",
    checkin: "07:15",
    checkout: "17:20",
    keterangan: "Office",
    lokasi: "Sleman",
    izin: "",
  },
  {
    nama: "Bunga",
    unit: "Yogyakarta",
    tanggal: "12-01-2025",
    checkin: "07:15",
    checkout: "17:20",
    keterangan: "Lapangan",
    lokasi: "Solo",
    izin: "",
  },
  {
    nama: "Bunga",
    unit: "Yogyakarta",
    tanggal: "12-01-2025",
    checkin: "--:--",
    checkout: "--:--",
    keterangan: "",
    lokasi: "",
    izin: "Sakit",
  },
  {
    nama: "Bunga",
    unit: "Yogyakarta",
    tanggal: "12-01-2025",
    checkin: "07:15",
    checkout: "17:20",
    keterangan: "Office",
    lokasi: "Sleman",
    izin: "",
  },
  {
    nama: "Bunga",
    unit: "Yogyakarta",
    tanggal: "12-01-2025",
    checkin: "07:15",
    checkout: "17:20",
    keterangan: "Lapangan",
    lokasi: "Solo",
    izin: "",
  },
  {
    nama: "Bunga",
    unit: "Yogyakarta",
    tanggal: "12-01-2025",
    checkin: "--:--",
    checkout: "--:--",
    keterangan: "",
    lokasi: "",
    izin: "Sakit",
  },
  {
    nama: "Bunga",
    unit: "Yogyakarta",
    tanggal: "12-01-2025",
    checkin: "07:15",
    checkout: "17:20",
    keterangan: "Office",
    lokasi: "Sleman",
    izin: "",
  },
];

// === Table Columns ===
const columns: ColumnDef<DataReport>[] = [
  { accessorKey: "nama", header: "Nama" },
  { accessorKey: "unit", header: "Unit" },
  { accessorKey: "tanggal", header: "Tanggal" },
  { accessorKey: "checkin", header: "Check In" },
  { accessorKey: "checkout", header: "Check Out" },
  { accessorKey: "keterangan", header: "Keterangan" },
  { accessorKey: "lokasi", header: "Lokasi" },
  { accessorKey: "izin", header: "Izin" },
];

export default function ReportDetailPage() {
  return (
    <div className="min-h-screen flex flex-col py-6 px-4">
      {/* === HEADER === */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold">Unit Yogyakarta, Januari 2025</h1>
      </div>

      {/* === TABLE === */}
      <div
        id="table"
        className="pt-5 
  [&_table]:w-full 
  [&_th]:bg-[#CCE6F4] 
  [&_th]:text-black 
  [&_th]:border 
  [&_th]:border-gray-300 
  [&_td]:border 
  [&_td]:border-gray-200"
      >
        <DataTable columns={columns} data={data} />
      </div>
    </div>
  );
}
