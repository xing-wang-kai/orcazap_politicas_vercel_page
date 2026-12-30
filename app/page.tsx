import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const features = [
  { title: "Clientes", text: "Cadastre e gerencie seus clientes no próprio aparelho." },
  { title: "Catálogo", text: "Guarde produtos e serviços com unidade e preço para reutilizar." },
  { title: "Orçamentos", text: "Monte orçamentos com itens, desconto e prazo de validade." },
  { title: "PDF e compartilhamento", text: "Gere o PDF e envie pelo WhatsApp ou outro aplicativo, quando você quiser." },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <p className="eyebrow">Aplicativo Android</p>
          <h1>Orçamentos organizados para quem presta serviços</h1>
          <p className="lead">
            O OrçaZap ajuda autônomos e prestadores de serviços a cadastrar clientes, montar orçamentos e gerar
            documentos em PDF. Os registros ficam armazenados no seu aparelho, sem necessidade de cadastro.
          </p>
          <div className="actions">
            <Link href="/privacidade" className="button button-primary">
              Política de Privacidade
            </Link>
            <Link href="/termos" className="button button-secondary">
              Termos de Uso
            </Link>
          </div>
        </div>
      </section>

      <section className="container features" aria-labelledby="features-title">
        <h2 id="features-title">O que o aplicativo faz</h2>
        <ul>
          {features.map((feature) => (
            <li key={feature.title} className="card">
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
