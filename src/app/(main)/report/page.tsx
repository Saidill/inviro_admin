"use client";
import { DataTable } from "../../components/datatable";
import { ColumnDef } from "@tanstack/react-table";
import { Button } from "../../components/ui/button";
import { Download } from "lucide-react";
import Link from "next/link";

type Bulan = {
  bulan: string;
};

const data: Bulan[] = [
  { bulan: "January" },
  { bulan: "February" },
  { bulan: "March" },
  { bulan: "April" },
  { bulan: "May" },
  { bulan: "June" },
  { bulan: "July" },
  { bulan: "August" },
];

const columns: ColumnDef<Bulan>[] = [
  { accessorKey: "bulan", header: "Bulan" },
  {
    id: "excel",
    header: "Excel",
    cell: ({ row }) => {
      return (
        <div className="flex justify-center">
          <Button className="rounded-2xl flex items-center gap-0.5 bg-[#B5B5B5] hover:bg-[#A0A0A0] text-black">
            <Download />
            Unduh
          </Button>
        </div>
      );
    },
  },
  {
    id: "detrail",
    header: "Open",
    cell: ({ row }) => {
      return (
        <div className="flex justify-center">
          <Link href={`report/report-detail/`}>
            <Button className="rounded-2xl flex items-center gap-0.5 bg-[#B5B5B5] hover:bg-[#A0A0A0] text-black">
              Open
            </Button>
          </Link>
        </div>
      );
    },
  },
];

export default function ReportPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold">Rekap Laporan Kehadiran</h1>
      <div className="flex justify-center items-center min-h-screen">
        <div id="table" className="w-[778px]">
          <div className="[&_table]:w-full [&_table]:border [&_th]:border-x [&_td]:border-x [&_th]:border-gray-300 [&_td]:border-gray-200">
            <DataTable columns={columns} data={data} />
          </div>
        </div>
      </div>
    </div>
  );
}
