
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Landmark,
  ArrowLeft,
  UserRound,
  LockKeyhole,
  Eye,
  EyeOff,
  Fingerprint,
  LogIn,
} from "lucide-react";

export default function SociosLogin() {
  const [cedula, setCedula] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    alert("El acceso de socios se conectará próximamente.");
  }

  return (
    <main className="min-h-screen bg-[#eeeeee] sm:flex sm:justify-center sm:py-5">
      <div className="min-h-screen w-full max-w-[430px] bg-[#fafafa] px-6 pb-10 pt-8 shadow-2xl sm:min-h-[850px] sm:rounded-[35px]">

        <Link
          href="/"
          aria-label="Regresar"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-200 bg-white text-[#10294d] shadow-sm transition active:scale-95"
        >
          <ArrowLeft size={23} />
        </Link>

        <header className="mt-10 flex items-center justify-center gap-3">
          <div className="rounded-xl bg-[#ffdf00] p-3 shadow-sm">
            <Landmark size={32} className="text-[#10294d]" />
          </div>
          <div>
            <h1 className="text-xl font-black leading-5 text-[#10294d]">
              CAJA DIVINO
            </h1>
            <h2 className="text-xl font-black leading-5 text-[#10294d]">
              NIÑO
            </h2>
            <p className="mt-1 text-[9px] font-bold tracking-[2px] text-[#b79b00]">
              SOCIOS
            </p>
          </div>
        </header>

        <section className="mt-12 text-center">
          <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-full bg-[#fff3ad]">
            <div className="flex h-24 w-24 items-center justify-center rounded-[28px] bg-[#10294d] shadow-lg">
              <UserRound size={55} className="text-[#ffdf00]" />
            </div>
          </div>

          <h2 className="mt-6 text-2xl font-black text-[#10294d]">
            ¡BIEVENIDO SOCIOS!
          </h2>
          <p className="mt-2 text-sm text-neutral-500">
            Ingresa a tu cuenta
          </p>
        </section>

        <form onSubmit={handleLogin} className="mt-9 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-bold text-[#10294d]">
              Número de cédula
            </label>
            <div className="flex h-14 items-center gap-3 rounded-2xl border border-neutral-200 bg-white px-4 shadow-sm focus-within:border-[#d5b500]">
              <Fingerprint size={22} className="shrink-0 text-[#10294d]" />
              <input
                type="text"
                inputMode="numeric"
                autoComplete="username"
                maxLength={10}
                required
                value={cedula}
                onChange={(e) =>
                  setCedula(e.target.value.replace(/\D/g, "").slice(0, 10))
                }
                placeholder="Ingresa tu cédula"
                className="w-full bg-transparent text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-bold text-[#10294d]">
              Contraseña
            </label>
            <div className="flex h-14 items-center gap-3 rounded-2xl border border-neutral-200 bg-white px-4 shadow-sm focus-within:border-[#d5b500]">
              <LockKeyhole size={21} className="shrink-0 text-[#10294d]" />
              <input
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Ingresa tu contraseña"
                className="w-full bg-transparent text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                className="text-neutral-500"
              >
                {showPassword ? <EyeOff size={21} /> : <Eye size={21} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="flex h-14 w-full items-center justify-center gap-3 rounded-2xl bg-[#ffdf00] text-base font-black text-[#10294d] shadow-md transition hover:bg-[#f3d300] active:scale-[0.98]"
          >
            <LogIn size={22} />
            INGRESAR
          </button>
        </form>

        <footer className="mt-14 text-center">
          <div className="mx-auto mb-3 h-1 w-12 rounded-full bg-[#ffdf00]" />
          <p className="text-xs font-bold text-[#10294d]">
            CAJA DE AHORRO DIVINO NIÑO
          </p>
          <p className="mt-1 text-[10px] text-neutral-400">
            Tu ahorro, siempre contigo.
          </p>
        </footer>
      </div>
    </main>
  );
}
