"use client";

import { useState, useEffect } from "react";
import { Card, CardBadge, CardTitle } from "../../components/ui/card";
import { DataTable } from "../../components/datatable";
import { ColumnDef } from "@tanstack/react-table";
import { Button } from "../../components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../components/ui/dialog";
import { MapPin } from "lucide-react";

// Type data presensi
type Presensi = {
  nama: string;
  checkIn: string;
  checkOut: string;
  email: string;
  location: string;
};

// Dummy data
const data: Presensi[] = [
  {
    nama: "Diva",
    checkIn: "07.33",
    checkOut: "16.33",
    email: "diva@gmail.com",
    location: "-6.200,106.816",
  },
  {
    nama: "Rudi",
    checkIn: "08.01",
    checkOut: "17.02",
    email: "rudi@gmail.com",
    location: "-6.210,106.822",
  },
  {
    nama: "Sinta",
    checkIn: "07.50",
    checkOut: "-- : --",
    email: "sinta@gmail.com",
    location: "-6.215,106.820",
  },
  {
    nama: "Budi",
    checkIn: "07.45",
    checkOut: "16.40",
    email: "budi@gmail.com",
    location: "-6.220,106.830",
  },
  {
    nama: "Ani",
    checkIn: "08.05",
    checkOut: "17.10",
    email: "ani@gmail.com",
    location: "-6.225,106.835",
  },
];

// Column definitions
const columns: ColumnDef<Presensi>[] = [
  { accessorKey: "nama", header: "Nama" },
  { accessorKey: "checkIn", header: "Check in" },
  { accessorKey: "checkOut", header: "Check out" },
  { accessorKey: "email", header: "Email" },
  {
    id: "detail",
    header: "Detail",
    cell: ({ row }) => {
      const loc = row.original.location;
      const [lat, lng] = loc.split(",");

      return (
        <Dialog>
          <DialogTrigger asChild>
            <Button className="rounded-2xl border-blue-500" variant="outline">
              <MapPin className="h-4 w-4" />
              Location
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[900px]">
            <DialogHeader>
              <DialogTitle>Lokasi Karyawan</DialogTitle>
            </DialogHeader>
            <div className="mt-2 w-full h-[600px]">
              <iframe
                src={`https://www.google.com/maps?q=${lat},${lng}&output=embed`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              />
            </div>
          </DialogContent>
        </Dialog>
      );
    },
  },
];

export default function Dashboard() {
  const [dateTime, setDateTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setDateTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const tanggal = dateTime.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  const jam = dateTime.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="px-4">
      <div id="Header">
        <p className="text-xl font-bold">Presensi Hari Ini</p>
        <div className="flex gap-4 items-center pt-3">
          <p className="text-xl font-bold">{tanggal}</p>
          <p className="flex items-center justify-center text-xs font-semibold bg-gray-300 rounded-xl w-20 h-6">
            {jam}
          </p>
        </div>
      </div>

      <div id="KPI Card" className="flex gap-9 pt-6">
        <Card>
          <CardTitle>Total Karyawan</CardTitle>
          <CardBadge>200</CardBadge>
        </Card>

        <Card>
          <CardTitle>Jumlah Presensi</CardTitle>
          <CardBadge>150/200</CardBadge>
        </Card>

        <Card>
          <CardTitle>Hadir</CardTitle>
          <CardBadge>150/200</CardBadge>
        </Card>

        <Card>
          <CardTitle>Tugas Lapangan</CardTitle>
          <CardBadge>12/200</CardBadge>
        </Card>
      </div>

      <div id="table" className="pt-8">
        <DataTable columns={columns} data={data} />
      </div>
    </div>
  );
}
