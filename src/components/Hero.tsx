export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[42rem] max-w-full -translate-x-1/2 rounded-full bg-violet-600/20 blur-3xl"
      />
      <div className="mx-auto max-w-3xl px-6 pt-20 pb-14 text-center sm:pt-28">
        <span className="inline-flex items-center rounded-full border border-zinc-800 bg-zinc-900 px-4 py-1.5 text-sm font-medium text-violet-300">
          Gerador de textos com IA
        </span>
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-6xl sm:leading-tight">
          Textos prontos em segundos.
          <span className="block text-violet-400">É só descrever.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-zinc-400">
          O EscreveAI cria emails profissionais, posts para LinkedIn, descrições
          de produto e bios. Você escolhe o tipo, preenche o contexto e recebe o
          texto pronto pra copiar.
        </p>
        <a
          href="#gerador"
          className="mt-10 inline-flex items-center rounded-xl bg-violet-600 px-8 py-3.5 text-base font-semibold text-white transition hover:bg-violet-500"
        >
          Começar agora
        </a>
      </div>
    </section>
  );
}
