"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronDown } from "lucide-react";
import { Button } from "@/app/components/ui/button";

export default function AddUserPage() {
  const searchParams = useSearchParams();

  const [isActive, setIsActive] = useState(true);
  const [selectedUnit, setSelectedUnit] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
  });

  const units = ["Yogyakarta", "Bandung", "Jakarta", "Sidoarjo"];

  useEffect(() => {
    const prefill = {
      name: searchParams.get("name") || "",
      username: searchParams.get("username") || "",
      email: searchParams.get("email") || "",
      password: "",
    };
    setFormData(prefill);
  }, [searchParams]);

  const handleToggle = (value: boolean) => setIsActive(value);
  const handleChange = (key: string, value: string) =>
    setFormData((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = () => {
    console.log({ ...formData, isActive, unit: selectedUnit });
    alert("Data saved!");
  };

  return (
    <div className="min-h-screen flex items-center p-8">
      <div className="max-w-4xl mx-auto">
        <ToggleSwitch isActive={isActive} onToggle={handleToggle} />

        <div className="bg-white rounded-2xl border-2 border-[#4a9fd8] p-12 shadow-sm">
          <div className="space-y-6">
            {[
              { label: "Name", key: "name", placeholder: "Name" },
              { label: "User Name", key: "username", placeholder: "Username" },
              {
                label: "Email",
                key: "email",
                placeholder: "Email",
                type: "email",
              },
              {
                label: "Password",
                key: "password",
                placeholder: "Password",
                type: "password",
              },
            ].map(({ label, key, placeholder, type = "text" }) => (
              <InputField
                key={key}
                label={label}
                value={formData[key as keyof typeof formData]}
                onChange={(v) => handleChange(key, v)}
                placeholder={placeholder}
                type={type}
              />
            ))}

            {/* === UNIT DROPDOWN === */}
            <div className="flex items-center gap-8 relative">
              <label className="w-[246px] h-[38px] flex items-center text-gray-700 font-medium bg-gray-100 px-6 py-3 rounded-lg">
                Unit
              </label>
              <span className="text-gray-600 font-bold">:</span>

              <div className="relative w-[467px]">
                <button
                  onClick={() => setShowDropdown(!showDropdown)}
                  type="button"
                  className="w-full h-[38px] bg-gray-100 px-6 py-3 rounded-lg flex justify-between items-center focus:outline-none border border-gray-200"
                >
                  <span
                    className={selectedUnit ? "text-gray-900" : "text-gray-400"}
                  >
                    {selectedUnit || "Pilih Salah Satu"}
                  </span>
                  <ChevronDown size={18} className="text-gray-600" />
                </button>

                {showDropdown && (
                  <div className="absolute z-10 w-full bg-[#d4e7f5] rounded-2xl mt-2 py-3 shadow-md">
                    {units.map((unit) => (
                      <div
                        key={unit}
                        onClick={() => {
                          setSelectedUnit(unit);
                          setShowDropdown(false);
                        }}
                        className={`flex items-center gap-3 px-6 py-2 cursor-pointer rounded-lg transition ${
                          selectedUnit === unit
                            ? "bg-[#c0dff2]"
                            : "hover:bg-[#cce3f4]"
                        }`}
                      >
                        <div
                          className={`w-4 h-4 border-2 rounded ${
                            selectedUnit === unit
                              ? "bg-[#003d6b] border-[#003d6b]"
                              : "border-gray-400 bg-white"
                          }`}
                        />
                        <span className="font-semibold text-gray-800">
                          {unit}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex justify-end mt-12">
            <Button
              onClick={handleSubmit}
              className="w-[66px] h-[30px] flex items-center justify-center bg-[#55ACD9] hover:bg-[#3f94c0] text-black font-semibold px-12 py-3 rounded-full transition-colors"
            >
              Save
            </Button>
          </div>
        </div>

        <Button
          onClick={() => window.history.back()}
          className="w-[83px] h-[30px] mt-6 flex items-center gap-0.5 bg-gray-300 hover:bg-gray-400 text-black font-semibold rounded-full transition-colors"
        >
          <ChevronLeft className="h-5 w-5" />
          Back
        </Button>
      </div>
    </div>
  );
}

function InputField({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <div className="flex items-center gap-8">
      <label className="w-[246px] h-[38px] flex items-center text-gray-700 font-medium bg-gray-100 px-6 py-3 rounded-lg">
        {label}
      </label>
      <span className="text-gray-600 font-bold">:</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-[467px] h-[38px] bg-gray-100 px-6 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4a9fd8]"
        placeholder={placeholder}
      />
    </div>
  );
}

function ToggleSwitch({ isActive, onToggle }) {
  return (
    <div className="flex justify-center mb-8">
      <div className="relative inline-flex w-[669px] h-[67px] rounded-2xl bg-gray-300 p-2 overflow-hidden">
        <div
          className={`absolute top-2 bottom-2 left-2 w-[calc(50%-4px)] rounded-2xl bg-[#003d6b] transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
            isActive ? "translate-x-0" : "translate-x-full"
          }`}
        />
        {["Aktif", "Non Aktif"].map((label, i) => (
          <button
            key={label}
            onClick={() => onToggle(i === 0)}
            className={`relative z-10 flex-1 h-full rounded-2xl font-semibold text-2xl transition-colors duration-300 flex items-center justify-center ${
              (isActive && i === 0) || (!isActive && i === 1)
                ? "text-white"
                : "text-gray-600"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
