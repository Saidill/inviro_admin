"use client"
import { useState } from "react";

export default function AuthPage() {
  const [step, setStep] = useState("login");
  // "login" | "forgot" | "verify" | "newpass"

  const handleNext = () => {
    if (step === "login") setStep("forgot");
    else if (step === "forgot") setStep("verify");
    else if (step === "verify") setStep("newpass");
    else if (step === "newpass") setStep("login");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      {step === "login" && (
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Login</h1>
          <input
            type="email"
            placeholder="Email"
            className="border p-2 mb-2 w-64"
          />
          <input
            type="password"
            placeholder="Password"
            className="border p-2 mb-4 w-64"
          />
          <button
            onClick={handleNext}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
          >
            Login (Dummy)
          </button>
          <div
            onClick={() => setStep("forgot")}
            className="text-sm text-blue-500 mt-2 cursor-pointer"
          >
            Lupa password?
          </div>
        </div>
      )}

      {step === "forgot" && (
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Reset Password</h1>
          <input
            type="email"
            placeholder="Masukkan email"
            className="border p-2 mb-4 w-64"
          />
          <button
            onClick={handleNext}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
          >
            Kirim Kode
          </button>
        </div>
      )}

      {step === "verify" && (
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Verifikasi Kode</h1>
          <input
            type="text"
            placeholder="Masukkan kode verifikasi"
            className="border p-2 mb-4 w-64"
          />
          <button
            onClick={handleNext}
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded"
          >
            Verifikasi
          </button>
        </div>
      )}

      {step === "newpass" && (
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Buat Password Baru</h1>
          <input
            type="password"
            placeholder="Password baru"
            className="border p-2 mb-2 w-64"
          />
          <input
            type="password"
            placeholder="Konfirmasi password"
            className="border p-2 mb-4 w-64"
          />
          <button
            onClick={handleNext}
            className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded"
          >
            Simpan
          </button>
        </div>
      )}
    </div>
  );
}
