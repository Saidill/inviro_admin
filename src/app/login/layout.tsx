"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import Image from "next/image";
import heroImg from "../assets/img/side-image.png";
import { AnimatePresence, motion } from "framer-motion";

export default function AuthPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);

  const [step, setStep] = useState<"login" | "reset" | "verify" | "newpass">(
    "login"
  );

  const handleEnter = () => {
    if (step === "login") setStep("reset");
    else if (step === "reset") setStep("verify");
    else if (step === "verify") setStep("newpass");
    else setStep("login");
  };

  return (
    <div className="min-h-screen flex overflow-hidden">
      {/* LEFT IMAGE */}
      <div className="hidden md:block bg-gray-100 w-[683px] h-screen overflow-hidden">
        <div className="relative w-full h-full">
          <Image
            src={heroImg}
            alt="Auth Illustration"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>

      {/* RIGHT CONTENT */}
      <div className="flex-1 flex flex-col items-center justify-center bg-white relative">
        <AnimatePresence mode="wait">
          {/* LOGIN */}
          {step === "login" && (
            <motion.div
              key="login"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="text-center"
            >
              <h1 className="text-4xl font-bold mb-2">Hello, Welcome 👋</h1>
              <p className="text-gray-500 mb-8">
                Enter your email and password to sign in!
              </p>

              <Input
                placeholder="User Name"
                className="mb-4 w-[315px] h-[47px] border border-black rounded-lg px-3"
              />

              <div className="relative mb-4 w-[315px] mx-auto">
                <Input
                  placeholder="Password"
                  type={showPassword ? "text" : "password"}
                  className="h-[47px] border border-black rounded-lg pr-10 px-3"
                />
                {showPassword ? (
                  <EyeOff
                    className="absolute right-3 top-3 h-5 w-5 text-gray-500 cursor-pointer"
                    onClick={() => setShowPassword(false)}
                  />
                ) : (
                  <Eye
                    className="absolute right-3 top-3 h-5 w-5 text-gray-500 cursor-pointer"
                    onClick={() => setShowPassword(true)}
                  />
                )}
              </div>

              <div className="flex justify-between items-center mb-6 text-gray-600 text-sm w-[315px] mx-auto">
                <label className="flex items-center gap-2">
                  <input type="checkbox" /> Remember me
                </label>
                <button
                  onClick={() => setStep("reset")}
                  className="text-gray-500 hover:underline"
                >
                  Forget Password?
                </button>
              </div>

              <Button
                onClick={handleEnter}
                className="w-[315px] h-[47px] bg-[#55ACD9] hover:bg-sky-600 border border-black text-white font-semibold rounded-lg"
              >
                Enter
              </Button>
            </motion.div>
          )}

          {/* RESET PASSWORD */}
          {step === "reset" && (
            <motion.div
              key="reset"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="text-center max-w-[400px] w-full"
            >
              <h1 className="text-4xl font-bold mb-2">Reset Password</h1>
              <p className="text-gray-500 mb-6">Please input your email</p>

              <Input
                placeholder="Email"
                className="mb-6 h-[47px] w-[315px] border border-black rounded-lg pr-10 px-3"
              />

              <Button
                onClick={handleEnter}
                className="w-[315px] h-[47px] bg-[#55ACD9] hover:bg-sky-600 border border-black text-white font-semibold rounded-lg"
              >
                Enter
              </Button>
            </motion.div>
          )}

          {/* VERIFICATION CODE */}
          {step === "verify" && (
            <motion.div
              key="verify"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="text-center"
            >
              <h1 className="text-4xl font-bold mb-2">Verification Code</h1>
              <p className="text-gray-500 mb-6">Input your code</p>

              <div className="flex justify-center gap-7 mb-6">
                {[...Array(4)].map((_, i) => (
                  <Input
                    key={i}
                    maxLength={1}
                    className="w-[57px] h-[57px] text-center text-xl"
                  />
                ))}
              </div>

              <Button
                onClick={handleEnter}
                className="w-[315px] h-[47px] bg-[#55ACD9] hover:bg-sky-600 border border-black text-white font-semibold rounded-lg"
              >
                Enter
              </Button>
            </motion.div>
          )}

          {/* NEW PASSWORD */}
          {step === "newpass" && (
            <motion.div
              key="newpass"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="text-center"
            >
              <h1 className="text-4xl font-bold mb-6">New Password</h1>

              <div className="relative mb-4 w-[315px] mx-auto">
                <Input
                  placeholder="New Password"
                  type={showNewPass ? "text" : "password"}
                  className="h-[47px] border border-black rounded-lg pr-10 px-3"
                />
                {showNewPass ? (
                  <EyeOff
                    className="absolute right-3 top-3 h-5 w-5 text-gray-500 cursor-pointer"
                    onClick={() => setShowNewPass(false)}
                  />
                ) : (
                  <Eye
                    className="absolute right-3 top-3 h-5 w-5 text-gray-500 cursor-pointer"
                    onClick={() => setShowNewPass(true)}
                  />
                )}
              </div>

              <div className="relative mb-6 w-[315px] mx-auto">
                <Input
                  placeholder="Confirm New Password"
                  type={showConfirmPass ? "text" : "password"}
                  className="h-[47px] border border-black rounded-lg pr-10 px-3"
                />
                {showConfirmPass ? (
                  <EyeOff
                    className="absolute right-3 top-3 h-5 w-5 text-gray-500 cursor-pointer"
                    onClick={() => setShowConfirmPass(false)}
                  />
                ) : (
                  <Eye
                    className="absolute right-3 top-3 h-5 w-5 text-gray-500 cursor-pointer"
                    onClick={() => setShowConfirmPass(true)}
                  />
                )}
              </div>

              <Button
                onClick={handleEnter}
                className="w-[315px] h-[47px] bg-[#55ACD9] hover:bg-sky-600 border border-black text-white font-semibold rounded-lg"
              >
                Send
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
