
import Link from "next/link";
import { Landmark, UserRound, ShieldCheck } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#eeeeee] sm:flex sm:justify-center sm:py-5">
      <div className="min-h-screen w-full max-w-[430px] bg-[#fafafa] px-6 pb-8 pt-12 shadow-2xl sm:min-h-[850px] sm:rounded-[35px]">

        <header className="mt-8 flex items-center justify-center gap-3">
          <div className="rounded-xl bg-[#ffdf00] p-3 shadow-sm">
            <Landmark size={34} className="text-[#10294d]" />
          </div>
          <div>
            <h1 className="text-[25px] font-black leading-6 text-[#10294d]">
              CAJA DIVINO
            </h1>
            <h1 className="text-[25px] font-black leading-6 text-[#10294d]">
              NIÑO
            </h1>
          </div>
        </header>

        <section className="mt-14 text-center">
          <div className="mx-auto flex h-48 w-48 items-center justify-center rounded-full bg-[#fff3ad]">
            <div className="flex h-32 w-32 items-center justify-center rounded-[35px] bg-[#10294d] shadow-xl">
              <Landmark size={76} className="text-[#ffdf00]" />
            </div>
          </div>

          <h2 className="mt-6 text-2xl font-black text-[#10294d]">
            ¡Bienvenido!
          </h2>
          <p className="mt-2 text-sm text-neutral-500">
            Selecciona cómo deseas ingresar
          </p>
        </section>

        <section className="mt-12 grid grid-cols-2 justify-items-center gap-5">
          <Link
            href="/socios/login"
            className="flex h-[132px] w-[132px] flex-col items-center justify-center gap-3 rounded-[22px] border border-neutral-200 bg-white shadow-md transition hover:border-[#ffdf00] active:scale-95"
          >
            <UserRound size={40} strokeWidth={2.2} className="text-[#10294d]" />
            <span className="text-[15px] font-bold text-[#10294d]">
              SOCIOS
            </span>
          </Link>

          <Link
            href="/admin/login"
            className="flex h-[132px] w-[132px] flex-col items-center justify-center gap-3 rounded-[22px] border border-neutral-200 bg-white shadow-md transition hover:border-[#ffdf00] active:scale-95"
          >
            <ShieldCheck size={40} strokeWidth={2.2} className="text-[#10294d]" />
            <span className="text-center text-[15px] font-bold text-[#10294d]">
              ADMIN
            </span>
          </Link>
        </section>

        <footer className="mt-20 text-center">
          <p className="text-xs font-bold text-[#10294d]">
            CAJA DE AHORRO DIVINO NIÑO
          </p>
          <p className="mt-2 text-[10px] text-neutral-400">
            Tu confianza, nuestro compromiso.
          </p>
        </footer>

      </div>
    </main>
  );
}
