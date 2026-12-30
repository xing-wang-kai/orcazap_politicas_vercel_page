import type { Metadata } from "next";
import Link from "next/link";
import { LegalDocument, type Section } from "@/components/LegalDocument";
import { Value } from "@/components/Value";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Como o aplicativo OrçaZap armazena e trata informações: dados no aparelho, compartilhamento de PDFs, backup do Android, Google Play Billing e seus direitos.",
  alternates: { canonical: "/privacidade" },
};

const sections: Section[] = [
  {
    id: "responsavel",
    title: "Aplicativo e responsável",
    body: (
      <>
        <p>
          Esta política se aplica ao aplicativo Android <strong>{site.name}</strong> (identificador{" "}
          <code>{site.packageName}</code>) e a este site.
        </p>
        <ul>
          <li>
            Responsável pelo desenvolvimento: <Value>{site.developerName}</Value>
          </li>
          <li>
            Identificação: <Value>{site.developerDocument}</Value>
          </li>
          <li>
            Contato de privacidade: <Value email>{site.privacyEmail}</Value>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "resumo",
    title: "Resumo",
    body: (
      <ul>
        <li>O aplicativo não tem cadastro de usuário nem login.</li>
        <li>
          O que você registra fica armazenado no seu aparelho. O {site.name} não mantém servidor que receba seus
          clientes, orçamentos ou perfil.
        </li>
        <li>O aplicativo não exibe anúncios e não integra ferramentas próprias de análise de uso.</li>
        <li>
          Há duas situações em que informações podem sair do aparelho sem que você compartilhe um documento: o{" "}
          <a href="#backup">backup do próprio Android</a> e a comunicação da{" "}
          <a href="#terceiros">biblioteca de cobrança do Google Play</a>.
        </li>
      </ul>
    ),
  },
  {
    id: "dados-no-aparelho",
    title: "Informações armazenadas no aparelho",
    body: (
      <>
        <p>O aplicativo guarda, no armazenamento interno do seu aparelho, o que você decide preencher:</p>
        <ul>
          <li>
            <strong>Perfil profissional:</strong> nome, nome da empresa, CPF ou CNPJ, telefone, e-mail e endereço.
          </li>
          <li>
            <strong>Clientes:</strong> nome, telefone, e-mail, CPF ou CNPJ, endereço e observações.
          </li>
          <li>
            <strong>Orçamentos:</strong> dados do cliente copiados no momento em que o orçamento é salvo, itens,
            quantidades, valores, descontos, validade, situação e observações.
          </li>
          <li>
            <strong>Catálogo:</strong> produtos e serviços, unidades e preços.
          </li>
          <li>
            <strong>Preferências:</strong> aparência e textos padrão dos documentos.
          </li>
          <li>
            <strong>Controle do plano gratuito:</strong> registro da quantidade de orçamentos criados no mês.
          </li>
          <li>
            <strong>Arquivos PDF</strong> gerados a partir dos orçamentos.
          </li>
        </ul>
        <p>
          Armazenar no aparelho é diferente de enviar a terceiros: o registro local, por si só, não transmite essas
          informações ao desenvolvedor.
        </p>
        <p>
          No uso normal do aplicativo, os dados de clientes, orçamentos e perfil permanecem armazenados no aparelho.
          Eles podem sair dele quando você <a href="#compartilhamento">compartilha um PDF</a> ou por meio do{" "}
          <a href="#backup">backup e da transferência do Android</a>.
        </p>
      </>
    ),
  },
  {
    id: "uso",
    title: "Como as informações são usadas",
    body: (
      <>
        <p>As informações são usadas para o funcionamento do aplicativo:</p>
        <ul>
          <li>listar, pesquisar e editar clientes, itens do catálogo e orçamentos;</li>
          <li>calcular subtotais, descontos e totais;</li>
          <li>preencher e gerar os documentos em PDF;</li>
          <li>exibir indicadores na tela inicial e aplicar o limite mensal do plano gratuito.</li>
        </ul>
        <p>O desenvolvedor não usa esses dados para publicidade, criação de perfis ou venda a terceiros.</p>
        <p>
          Os dados dos seus clientes são registrados por você. Cabe a você ter fundamento legal para tratá-los,
          informar os clientes quando necessário e atender aos pedidos deles, conforme a Lei Geral de Proteção de
          Dados (Lei nº 13.709/2018, LGPD).
        </p>
      </>
    ),
  },
  {
    id: "compartilhamento",
    title: "Compartilhamento de PDFs por você",
    body: (
      <>
        <p>
          O {site.name} não envia documentos sozinho. Quando você toca em compartilhar, o Android mostra os
          aplicativos disponíveis (como WhatsApp ou e-mail), você escolhe um deles e conclui o envio. O aplicativo
          escolhido recebe o PDF, o assunto e a mensagem que acompanham o compartilhamento, com permissão temporária
          de leitura do arquivo.
        </p>
        <p>
          Ao compartilhar, informações pessoais podem ser transmitidas ao aplicativo de destino. O PDF pode conter:
        </p>
        <ul>
          <li>
            <strong>do profissional:</strong> nome, nome da empresa, telefone, e-mail, CPF ou CNPJ e endereço,
            conforme as preferências do documento;
          </li>
          <li>
            <strong>do cliente:</strong> nome, telefone, e-mail, CPF ou CNPJ e endereço;
          </li>
          <li>
            <strong>do orçamento:</strong> itens, valores, datas, descrição, observações e rodapé.
          </li>
        </ul>
        <p>
          O <strong>assunto do compartilhamento pode conter o nome do cliente</strong>. A partir do envio, o tratamento
          segue as regras do aplicativo ou serviço escolhido e de quem recebe o documento. Confira o conteúdo e o
          destinatário antes de enviar.
        </p>
      </>
    ),
  },
  {
    id: "backup",
    title: "Sincronização e backup",
    body: (
      <>
        <p>
          O aplicativo <strong>não tem sincronização nem serviço próprio de backup em nuvem</strong>. Porém, ele
          permite o <strong>backup automático do Android</strong>, um recurso do sistema operacional:
        </p>
        <ul>
          <li>
            no Android 9 ou superior, os bancos de dados e as preferências do aplicativo (incluindo clientes,
            orçamentos, catálogo e perfil) podem ser copiados para a infraestrutura de backup do Google, na área de
            backup da sua conta, sujeito às regras do Android e às configurações do aparelho;
          </li>
          <li>a cópia na nuvem é permitida somente quando o aparelho oferece criptografia de ponta a ponta, o que normalmente exige bloqueio de tela configurado;</li>
          <li>os mesmos dados podem ser transferidos diretamente para um aparelho novo, por cabo ou Wi-Fi;</li>
          <li>os arquivos PDF não estão incluídos nas regras de backup do aplicativo, assim como os arquivos temporários;</li>
          <li>no Android 8.0 e 8.1, o backup do aplicativo está desativado.</li>
        </ul>
        <p>
          Esse backup é executado pelo Android e pelo Google, conforme as configurações do seu aparelho. O
          desenvolvedor não tem acesso a essas cópias. Você pode gerenciá-las ou desativar o backup nas
          configurações do Android e da sua conta Google.
        </p>
      </>
    ),
  },
  {
    id: "terceiros",
    title: "Serviços de terceiros",
    body: (
      <>
        <h3>Google Play Billing</h3>
        <p>
          O aplicativo inclui a biblioteca de cobrança do Google Play, e por isso declara permissão de acesso à
          internet. As compras estão desativadas nesta versão: nenhuma cobrança é feita. Ainda assim, a biblioteca
          pode se comunicar com o Google, por exemplo quando você abre a tela de planos, para consultar produtos,
          preços e compras da sua conta do Google Play, e pode transmitir ao Google dados técnicos e de diagnóstico
          sobre o funcionamento da cobrança, mesmo com as compras desativadas.
        </p>
        <p>As informações técnicas identificadas incluem:</p>
        <ul>
          <li>fabricante, modelo, hardware e nome do produto do aparelho;</li>
          <li>identificação da compilação do sistema (build fingerprint);</li>
          <li>versão do Android e versão do aplicativo;</li>
          <li>idioma, país e fuso horário;</li>
          <li>código da operadora e tipo de rede.</li>
        </ul>
        <p>
          Essa transmissão é feita pela biblioteca do Google. O desenvolvedor do {site.name} não controla esses dados
          de diagnóstico e, por isso, não pode garantir o acesso a eles nem a sua exclusão. Excluir registros,
          limpar os dados ou desinstalar o aplicativo não apaga informações já transmitidas ao Google.
        </p>
        <p>
          Seus clientes, orçamentos e perfil não são enviados pelo {site.name} a essa biblioteca. O tratamento feito
          pelo Google segue a{" "}
          <a href="https://policies.google.com/privacy" rel="noreferrer">
            Política de Privacidade do Google
          </a>
          .
        </p>
        <h3>Google Play e Android</h3>
        <p>
          A loja e o sistema operacional têm suas próprias práticas de coleta, por exemplo sobre instalação,
          atualizações e falhas, de acordo com as configurações da sua conta e do aparelho. O Google Play pode
          disponibilizar ao desenvolvedor estatísticas sobre instalações, falhas e travamentos do aplicativo.
        </p>
        <h3>Este site</h3>
        <p>
          Este site não usa cookies de rastreamento, anúncios nem ferramentas de análise. O provedor de hospedagem
          (Vercel) pode processar dados técnicos de acesso, como endereço IP, navegador, data e página solicitada,
          para entregar o conteúdo e proteger o serviço.
        </p>
      </>
    ),
  },
  {
    id: "seguranca",
    title: "Segurança e armazenamento",
    body: (
      <>
        <ul>
          <li>Os dados ficam na área privada do aplicativo, protegida pelo sistema Android contra o acesso de outros aplicativos em condições normais.</li>
          <li>Somente a pasta de PDFs pode ser disponibilizada a outro aplicativo, e apenas quando você compartilha um documento.</li>
          <li>O aplicativo não tem senha própria nem criptografia adicional do banco de dados. A proteção depende da segurança do aparelho.</li>
        </ul>
        <p>
          Nenhum sistema é totalmente seguro. Use bloqueio de tela, mantenha o Android atualizado e tenha cuidado em
          caso de perda, roubo, empréstimo ou venda do aparelho.
        </p>
      </>
    ),
  },
  {
    id: "retencao",
    title: "Retenção e exclusão",
    body: (
      <>
        <p>Os dados permanecem no aparelho até que você os altere ou exclua.</p>
        <ul>
          <li>
            <strong>Orçamento:</strong> ao excluir, o registro, os itens e o PDF correspondente são removidos.
          </li>
          <li>
            <strong>Cliente:</strong> ao excluir, o cadastro é removido, mas os orçamentos já feitos{" "}
            <strong>mantêm a cópia dos dados do cliente</strong>. Para apagá-los, exclua também esses orçamentos.
          </li>
          <li>
            <strong>Item do catálogo:</strong> ao excluir, os orçamentos que já o usaram não mudam.
          </li>
          <li>
            <strong>Tudo de uma vez:</strong> use “Limpar dados” nas configurações do Android ou desinstale o
            aplicativo.
          </li>
        </ul>
        <p>
          Cópias no backup do Android seguem as regras de retenção do Google e podem ser restauradas em uma
          reinstalação. PDFs já compartilhados continuam com os destinatários e nos serviços usados no envio.
        </p>
        <p>Mensagens enviadas ao contato de privacidade são guardadas pelo tempo necessário para atender ao pedido e cumprir obrigações legais.</p>
      </>
    ),
  },
  {
    id: "direitos",
    title: "Seus direitos e solicitações",
    body: (
      <>
        <p>
          A LGPD garante direitos como confirmação do tratamento, acesso, correção, anonimização, bloqueio ou
          eliminação, portabilidade, informação sobre compartilhamento e revogação do consentimento, quando
          aplicáveis.
        </p>
        <p>
          Como os registros do aplicativo ficam no seu aparelho, você pode consultá-los, corrigi-los e excluí-los
          diretamente; o desenvolvedor não tem como acessá-los ou apagá-los à distância. Para dúvidas ou pedidos,
          escreva para <Value email>{site.privacyEmail}</Value>. Também é possível apresentar reclamação à
          Autoridade Nacional de Proteção de Dados (ANPD).
        </p>
        <p>
          Se você é cliente de um profissional que usa o {site.name} e quer tratar de dados presentes em um
          orçamento, procure diretamente esse profissional.
        </p>
      </>
    ),
  },
  {
    id: "criancas",
    title: "Privacidade de crianças",
    body: (
      <p>
        O {site.name} é uma ferramenta de trabalho para autônomos e prestadores de serviços e não é direcionado a
        crianças. Se você acredita que dados de uma criança foram enviados ao desenvolvedor, entre em contato para
        que possam ser avaliados e excluídos.
      </p>
    ),
  },
  {
    id: "alteracoes",
    title: "Alterações nesta política",
    body: (
      <p>
        Esta política pode ser atualizada, especialmente se o aplicativo passar a ter novos recursos, como compras,
        conta de usuário ou backup próprio em nuvem. A versão vigente ficará nesta página, com a data de atualização.
        Mudanças relevantes no tratamento de dados serão informadas antes de entrarem em vigor, quando exigido.
      </p>
    ),
  },
  {
    id: "contato",
    title: "Contato",
    body: (
      <p>
        Questões sobre privacidade: <Value email>{site.privacyEmail}</Value>. Veja também os{" "}
        <Link href="/termos">Termos de Uso</Link>.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalDocument
      title="Política de Privacidade"
      intro={
        <p>
          Esta política explica quais informações o {site.name} armazena, para que são usadas, quando podem sair do
          seu aparelho e como você pode controlá-las.
        </p>
      }
      sections={sections}
    />
  );
}
