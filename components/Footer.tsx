import Link from "next/link";
import { site } from "@/lib/site";
import { Value } from "./Value";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          <strong>{site.name}</strong>: orçamentos para autônomos e prestadores de serviços.
        </p>
        <nav aria-label="Documentos legais">
          <ul>
            <li>
              <Link href="/privacidade">Política de Privacidade</Link>
            </li>
            <li>
              <Link href="/termos">Termos de Uso</Link>
            </li>
          </ul>
        </nav>
        <p>
          Responsável: <Value>{site.developerName}</Value>
        </p>
      </div>
    </footer>
  );
}
