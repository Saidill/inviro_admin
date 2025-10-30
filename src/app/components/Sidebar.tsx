"use client";

import {
  useContext,
  createContext,
  useState,
  ReactNode,
  Dispatch,
  SetStateAction,
} from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Dashboard, Report, User, Arrow } from "@/app/components/atoms/icon";
import { Power } from "lucide-react";
import InviroLogo from "@/app/assets/icons/inviro-logo.png";
import InviroSmallLogo from "@/app/assets/icons/inviro-small-logo.png";

interface SidebarContextProps {
  expanded: boolean;
  setExpanded?: Dispatch<SetStateAction<boolean>>;
}

const SidebarContext = createContext<SidebarContextProps>({ expanded: true });

interface SidebarProps {
  children: ReactNode;
}

const menuItems = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: <Dashboard className="w-5 h-5" />,
  },
  { name: "Add User", path: "/user", icon: <User className="w-5 h-5" /> },
  { name: "Report", path: "/report", icon: <Report className="w-5 h-5" /> },
];

export default function Sidebar({ children }: SidebarProps) {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="flex h-screen">
      <aside
        className="h-full transition-all duration-300 ease-in-out"
        style={{ width: expanded ? 312 : 70 }}
      >
        <nav className="h-full flex flex-col bg-white border-r-2 border-t-2 border-blue-300 shadow-sm">
          {/* Logo Section */}
          <div
            className="relative transition-all duration-300 ease-in-out overflow-hidden border-b-2 border-blue-300"
            style={{ height: expanded ? 87 : 69 }}
          >
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Logo besar */}
              <div
                className={`absolute inset-0 px-4 flex items-center justify-center transition-all duration-300 ease-in-out ${
                  expanded
                    ? "opacity-100 scale-100 translate-x-0"
                    : "opacity-0 scale-95 -translate-x-2"
                }`}
              >
                <Image
                  src={InviroLogo}
                  alt="Inviro Logo"
                  width={300}
                  className="object-contain"
                />
              </div>

              {/* Logo kecil */}
              <div
                className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ease-in-out ${
                  !expanded
                    ? "opacity-100 scale-100 translate-x-0"
                    : "opacity-0 scale-95 translate-x-2"
                }`}
              >
                <Image
                  src={InviroSmallLogo}
                  alt="Inviro Small Logo"
                  width={70}
                  height={70}
                  className="object-contain"
                />
              </div>
            </div>
          </div>

          <SidebarContext.Provider value={{ expanded, setExpanded }}>
            {/* Collapse Button */}
            <div className="px-4 py-2.5 flex justify-end">
              <button
                onClick={() => setExpanded((curr) => !curr)}
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors duration-200"
              >
                <Arrow
                  className={`w-5 h-5 transform transition-transform duration-300 ease-in-out ${
                    expanded ? "rotate-0" : "rotate-180"
                  }`}
                />
              </button>
            </div>

            {/* Menu List */}
            <ul className="flex-1 px-3 space-y-9 font-extrabold">
              {menuItems.map((item) => (
                <SidebarItem
                  key={item.path}
                  icon={item.icon}
                  text={item.name}
                  path={item.path}
                />
              ))}
            </ul>

            {/* Logout */}
            <div className="border-t-2 border-blue-300 relative h-[70px] overflow-hidden">
              {/* Versi expanded */}
              <div
                className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ease-in-out ${
                  expanded
                    ? "opacity-100 scale-100 translate-x-0"
                    : "opacity-0 scale-95 -translate-x-2"
                }`}
              >
                <Link
                  href="/login"
                  className="flex items-center gap-3 px-6 py-5 font-semibold text-black hover:text-red-500 transition-colors duration-200"
                >
                  <Power className="w-7 h-7" />
                  <span className="text-lg font-bold">Logout</span>
                </Link>
              </div>

              {/* Versi collapse */}
              <div
                className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ease-in-out ${
                  !expanded
                    ? "opacity-100 scale-100 translate-x-0"
                    : "opacity-0 scale-95 translate-x-2"
                }`}
              >
                <Link
                  href="/login"
                  className="w-[70px] h-[70px] flex items-center justify-center"
                >
                  <Power className="w-7 h-7 text-black hover:text-red-500 transition-colors duration-200" />
                </Link>
              </div>
            </div>
          </SidebarContext.Provider>
        </nav>
      </aside>

      <main className="flex-1 p-6 overflow-y-auto">{children}</main>
    </div>
  );
}

interface SidebarItemProps {
  icon: ReactNode;
  text: string;
  path: string;
}

function SidebarItem({ icon, text, path }: SidebarItemProps) {
  const { expanded } = useContext(SidebarContext);
  const pathname = usePathname();
  const isActive = pathname === path;

  return (
    <li>
      <Link
        href={path}
        className={`relative flex items-center py-2 px-3 font-medium rounded-md cursor-pointer transition-colors duration-200 group ${
          isActive
            ? "bg-[#006CA5] text-white"
            : "hover:bg-[#006CA5] hover:text-white text-black"
        }`}
      >
        <div className="w-5 h-5 flex-shrink-0">{icon}</div>
        <span
          className={`ml-3 text-lg font-semibold whitespace-nowrap transition-all duration-300 ease-in-out ${
            expanded
              ? "opacity-100 translate-x-0 max-w-[200px]"
              : "opacity-0 translate-x-2 max-w-0 overflow-hidden"
          }`}
        >
          {text}
        </span>
      </Link>
    </li>
  );
}
