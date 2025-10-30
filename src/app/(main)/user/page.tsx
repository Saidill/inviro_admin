"use client";
import { DataTable } from "../../components/datatable";
import { ColumnDef } from "@tanstack/react-table";
import { Button } from "../../components/ui/button";
import { Plus } from "lucide-react";
import Link from "next/link";

type DataUser = {
  username: string;
  nama: string;
  phone: string;
  email: string;
  unit: string;
  detail: string;
};

// === Dummy Data ===
const data: DataUser[] = [
  {
    username: "Diva123",
    nama: "Diva",
    phone: "0813 xxxx xxx",
    email: "pegawai@gmail.com",
    unit: "Yogyakarta",
    detail: "-",
  },
  {
    username: "Ayu456",
    nama: "Ayu",
    phone: "0821 xxxx xxx",
    email: "ayu@gmail.com",
    unit: "Jakarta",
    detail: "-",
  },
  {
    username: "Rafi789",
    nama: "Rafi",
    phone: "0851 xxxx xxx",
    email: "rafi@gmail.com",
    unit: "Bandung",
    detail: "-",
  },
  {
    username: "Lina101",
    nama: "Lina",
    phone: "0812 xxxx xxx",
    email: "lina@gmail.com",
    unit: "Sidoarjo",
    detail: "-",
  },
  {
    username: "Diva123",
    nama: "Diva",
    phone: "0813 xxxx xxx",
    email: "pegawai@gmail.com",
    unit: "Yogyakarta",
    detail: "-",
  },
  {
    username: "Ayu456",
    nama: "Ayu",
    phone: "0821 xxxx xxx",
    email: "ayu@gmail.com",
    unit: "Jakarta",
    detail: "-",
  },
  {
    username: "Rafi789",
    nama: "Rafi",
    phone: "0851 xxxx xxx",
    email: "rafi@gmail.com",
    unit: "Bandung",
    detail: "-",
  },
  {
    username: "Lina101",
    nama: "Lina",
    phone: "0812 xxxx xxx",
    email: "lina@gmail.com",
    unit: "Sidoarjo",
    detail: "-",
  },
  {
    username: "Diva123",
    nama: "Diva",
    phone: "0813 xxxx xxx",
    email: "pegawai@gmail.com",
    unit: "Yogyakarta",
    detail: "-",
  },
  {
    username: "Ayu456",
    nama: "Ayu",
    phone: "0821 xxxx xxx",
    email: "ayu@gmail.com",
    unit: "Jakarta",
    detail: "-",
  },
  {
    username: "Rafi789",
    nama: "Rafi",
    phone: "0851 xxxx xxx",
    email: "rafi@gmail.com",
    unit: "Bandung",
    detail: "-",
  },
  {
    username: "Lina101",
    nama: "Lina",
    phone: "0812 xxxx xxx",
    email: "lina@gmail.com",
    unit: "Sidoarjo",
    detail: "-",
  },
];

// === Table Columns ===
const columns: ColumnDef<DataUser>[] = [
  { accessorKey: "username", header: "User Name" },
  { accessorKey: "nama", header: "Nama" },
  { accessorKey: "phone", header: "Phone Number" },
  { accessorKey: "email", header: "Email" },
  { accessorKey: "unit", header: "Unit" },
  {
    id: "detail",
    header: "Detail",
    cell: ({ row }) => {
      const user = row.original;
      const params = new URLSearchParams({
        username: user.username,
        name: user.nama,
        email: user.email,
        phone: user.phone,
        unit: user.unit,
      }).toString();

      return (
        <Link href={`/user/add-user?${params}`}>
          <Button className="rounded-2xl border-blue-600" variant="outline">
            See All
          </Button>
        </Link>
      );
    },
  },
];

export default function UserListPage() {
  return (
    <div className="min-h-screen flex flex-col justify-center">
      {/* === ADD USER BUTTON === */}
      <div className="flex justify-end">
        <Link href="/user/add-user">
          <Button className="flex items-center gap-0.5 rounded-2xl bg-[#55ACD9] text-black hover:bg-[#3f94c0]">
            <Plus className="h-4 w-4" />
            Add User
          </Button>
        </Link>
      </div>

      {/* === TABLE === */}
      <div id="table" className="pt-5">
        <DataTable columns={columns} data={data} />
      </div>
    </div>
  );
}
