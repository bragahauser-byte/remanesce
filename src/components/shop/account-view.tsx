"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { useHydrated } from "@/lib/hooks";
import { useAccount } from "@/lib/store/account";
import { useFavorites } from "@/lib/store/favorites";
import { useOrders } from "@/lib/store/orders";
import { formatDate, formatPrice } from "@/lib/format";

const field = "t-small mt-1 h-11 w-full border-b border-primary bg-transparent outline-none placeholder:text-muted focus:border-b-2";
const label = "t-caption uppercase tracking-[0.06em] text-secondary";
const primary = "nav-text flex h-12 w-full items-center justify-center bg-[#0d0d0d] text-inverse transition-opacity duration-300 hover:opacity-85";
const secondary = "nav-text flex h-12 w-full items-center justify-center border border-primary transition-colors duration-300 hover:bg-[#0d0d0d] hover:text-inverse";

/*
 * Conta (tela CONTA · INICIAR SESSÃO do Figma): duas colunas, "Iniciar sessão" e "Cadastre-se".
 * Projeto acadêmico: o login é simulado e fica só neste navegador (nenhuma senha é guardada).
 */
export function AccountView() {
  const id = useId();
  const hydrated = useHydrated();
  const user = useAccount((s) => s.user);
  const login = useAccount((s) => s.login);
  const logout = useAccount((s) => s.logout);
  const orders = useOrders((s) => s.orders);
  const favorites = useFavorites((s) => s.slugs);
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    const name = String(data.get("name") ?? "").trim() || email.split("@")[0];
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Confira o e-mail, por favor.");
    setError("");
    login({ name, email });
  };

  if (hydrated && user) {
    return (
      <div className="grid gap-12 px-[var(--pad)] lg:grid-cols-2">
        <section>
          <h1 className="display-m font-display font-[200]">Olá, {user.name}</h1>
          <p className="t-small mt-2 text-secondary">{user.email}</p>
          <ul className="mt-10 border-t border-line">
            {[
              ["/favoritos", `Favoritos (${favorites.length})`],
              ["/sacola", "Sacola"],
              ["/pecas?colecao=novas", "Novidades"],
            ].map(([href, text]) => (
              <li key={href} className="border-b border-line">
                <Link href={href} className="nav-text flex min-h-12 items-center hover:opacity-60">
                  {text}
                </Link>
              </li>
            ))}
          </ul>
          <button type="button" onClick={logout} className="nav-text mt-8 underline underline-offset-4 hover:opacity-60">
            Sair
          </button>
        </section>
        <section aria-labelledby={`${id}-pedidos`}>
          <h2 id={`${id}-pedidos`} className="t-lead">
            Seus pedidos
          </h2>
          {orders.length === 0 ? (
            <p className="t-small mt-4 text-secondary">Nenhum pedido ainda.</p>
          ) : (
            <ul className="mt-4 border-t border-line">
              {orders.map((o) => (
                <li key={o.id} className="border-b border-line">
                  <Link href={`/pedido?id=${o.id}`} className="t-small flex min-h-14 items-center justify-between gap-4 hover:opacity-60">
                    <span>
                      Pedido {o.id} · {formatDate(o.createdAt)}
                    </span>
                    <span className="tabular-nums">{formatPrice(o.total)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    );
  }

  return (
    <div className="grid gap-16 px-[var(--pad)] lg:grid-cols-2 lg:gap-[var(--gap)]">
      <section aria-labelledby={`${id}-entrar`} className="lg:max-w-[480px]">
        <h1 id={`${id}-entrar`} className="display-m font-display font-[200]">
          {mode === "login" ? "Iniciar sessão" : "Criar conta"}
        </h1>
        <form onSubmit={submit} noValidate className="mt-8 space-y-6">
          {mode === "signup" && (
            <div>
              <label htmlFor={`${id}-nome`} className={label}>
                Nome
              </label>
              <input id={`${id}-nome`} name="name" autoComplete="name" className={field} placeholder="Seu nome" />
            </div>
          )}
          <div>
            <label htmlFor={`${id}-email`} className={label}>
              E-mail
            </label>
            <input id={`${id}-email`} name="email" type="email" inputMode="email" autoComplete="email" className={field} placeholder="seu@email.com" />
          </div>
          <div>
            <label htmlFor={`${id}-senha`} className={label}>
              Senha
            </label>
            <input id={`${id}-senha`} name="password" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} className={field} placeholder="••••••••" />
          </div>
          {mode === "login" && (
            <button type="button" className="t-caption underline underline-offset-4 hover:opacity-60">
              Esqueceu a senha?
            </button>
          )}
          <p role="alert" className="t-caption min-h-4 text-[#a23e26]">
            {error}
          </p>
          <button type="submit" className={primary}>
            {mode === "login" ? "Iniciar sessão" : "Criar conta"}
          </button>
          <p className="t-caption text-muted">Ambiente de demonstração: a sessão fica só neste navegador e nenhuma senha é guardada.</p>
        </form>
      </section>

      <section aria-labelledby={`${id}-cadastro`} className="lg:max-w-[480px]">
        <h2 id={`${id}-cadastro`} className="display-m font-display font-[200]">
          {mode === "login" ? "Cadastre-se" : "Já tem conta?"}
        </h2>
        <p className="t-small mt-6 max-w-[44ch] text-secondary">
          Crie sua conta para acompanhar seus pedidos, salvar favoritos e receber primeiro as próximas peças da Aviva.
        </p>
        <ul className="t-small mt-8 border-t border-line">
          {["Acompanhe seus pedidos", "Salve seus favoritos", "Receba novidades e lançamentos"].map((t) => (
            <li key={t} className="flex min-h-11 items-center gap-3 border-b border-line">
              <span aria-hidden>+</span>
              {t}
            </li>
          ))}
        </ul>
        <button type="button" onClick={() => setMode(mode === "login" ? "signup" : "login")} className={`${secondary} mt-8`}>
          {mode === "login" ? "Criar conta" : "Iniciar sessão"}
        </button>
      </section>
    </div>
  );
}
