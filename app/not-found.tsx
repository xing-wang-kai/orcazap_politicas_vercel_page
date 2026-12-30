import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container document">
      <h1>Página não encontrada</h1>
      <p>
        O endereço acessado não existe. <Link href="/">Voltar para a página inicial</Link>.
      </p>
    </div>
  );
}
