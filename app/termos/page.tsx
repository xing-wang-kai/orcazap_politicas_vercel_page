import type { Metadata } from "next";
import Link from "next/link";
import { LegalDocument, type Section } from "@/components/LegalDocument";
import { Value } from "@/components/Value";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description:
    "Condições de uso do aplicativo OrçaZap: responsabilidades, orçamentos em PDF, plano gratuito, planos planejados e limitações.",
  alternates: { canonical: "/termos" },
};

const sections: Section[] = [
  {
    id: "aceitacao",
    title: "Aceitação dos termos",
    body: (
      <>
        <p>
          Estes termos regem o uso do aplicativo {site.name}, desenvolvido por <Value>{site.developerName}</Value>.
          Ao instalar ou usar o aplicativo, você declara que leu e concorda com estes termos. Se não concordar, não
          use o aplicativo.
        </p>
        <p>
          Se você usa o aplicativo em nome de uma empresa, declara ter autorização para isso. O tratamento de
          informações está descrito na <Link href="/privacidade">Política de Privacidade</Link>.
        </p>
      </>
    ),
  },
  {
    id: "descricao",
    title: "O que é o OrçaZap",
    body: (
      <>
        <p>
          O {site.name} é um aplicativo Android para autônomos e prestadores de serviços. Ele permite cadastrar
          clientes, manter um catálogo de produtos e serviços, criar e acompanhar orçamentos, gerar documentos em PDF
          e compartilhá-los por meio de outros aplicativos.
        </p>
        <p>
          O aplicativo não exige cadastro, armazena os dados no aparelho e não oferece sincronização nem serviço
          próprio de backup em nuvem. Ele é uma ferramenta de organização: não presta serviços contábeis, fiscais ou
          jurídicos, não processa pagamentos entre você e seus clientes e não intermedeia contratações.
        </p>
      </>
    ),
  },
  {
    id: "responsabilidades",
    title: "Suas responsabilidades",
    body: (
      <ul>
        <li>manter o aparelho protegido e controlar quem tem acesso a ele;</li>
        <li>cuidar da guarda e das cópias de segurança das informações importantes para o seu trabalho;</li>
        <li>cadastrar apenas dados que você tenha direito de usar, respeitando a LGPD;</li>
        <li>cumprir as obrigações legais, fiscais e profissionais da sua atividade.</li>
      </ul>
    ),
  },
  {
    id: "uso-correto",
    title: "Uso correto das funcionalidades",
    body: (
      <>
        <p>Você não deve usar o aplicativo para:</p>
        <ul>
          <li>criar documentos falsos, enganosos ou que se passem por outra pessoa ou empresa;</li>
          <li>praticar fraude, cobrança indevida, envio abusivo de mensagens ou qualquer atividade ilícita;</li>
          <li>violar direitos de terceiros;</li>
          <li>contornar limites de planos, adulterar o aplicativo ou interferir em seu funcionamento.</li>
        </ul>
      </>
    ),
  },
  {
    id: "informacoes",
    title: "Informações inseridas nos orçamentos",
    body: (
      <>
        <p>
          Você é responsável pelo conteúdo dos orçamentos, incluindo descrições, quantidades, preços, descontos,
          prazos, dados de clientes e observações. O aplicativo faz cálculos a partir do que você informa; confira o
          documento antes de enviá-lo.
        </p>
        <p>
          O orçamento gerado pelo {site.name} não é nota fiscal nem recibo. Um campo de aceite impresso no PDF não
          constitui assinatura eletrônica fornecida pelo aplicativo.
        </p>
      </>
    ),
  },
  {
    id: "negociacao",
    title: "Relação entre prestadores e clientes",
    body: (
      <p>
        Negociações, contratos, execução dos serviços, entregas, garantias, pagamentos e disputas são de
        responsabilidade do prestador e do cliente. O desenvolvedor do {site.name} não é parte nessas relações.
        Marcar um orçamento como aprovado no aplicativo serve apenas ao seu controle.
      </p>
    ),
  },
  {
    id: "documentos",
    title: "Geração e compartilhamento de documentos",
    body: (
      <>
        <p>
          Os PDFs são gerados no aparelho. O compartilhamento é iniciado por você e depende do aplicativo escolhido,
          como o WhatsApp, que tem termos e políticas próprios. O {site.name} não é afiliado ao WhatsApp nem garante a
          entrega, a leitura ou a disponibilidade de serviços de terceiros.
        </p>
        <p>WhatsApp, Android e Google Play são marcas de seus respectivos titulares.</p>
      </>
    ),
  },
  {
    id: "propriedade",
    title: "Propriedade intelectual",
    body: (
      <>
        <p>
          O aplicativo, seu código, design, marca e conteúdos próprios pertencem ao responsável pelo {site.name} ou
          são usados mediante licença. Componentes de terceiros seguem suas próprias licenças.
        </p>
        <p>
          Você recebe uma licença pessoal, limitada, não exclusiva e intransferível para usar o aplicativo conforme
          estes termos. Os dados que você cadastra e o conteúdo dos seus orçamentos continuam sendo seus.
        </p>
      </>
    ),
  },
  {
    id: "planos",
    title: "Plano gratuito e planos pagos planejados",
    body: (
      <>
        <p>
          <strong>Hoje todos os usuários estão no plano gratuito (Free).</strong> Ele permite criar até 10 novos
          orçamentos por mês; duplicar um orçamento também conta, e excluir não devolve a unidade. Atingido o limite,
          você continua podendo consultar, editar quando a situação do orçamento permitir, gerar PDF, compartilhar e
          excluir o que já criou.
        </p>
        <p>
          Estão <strong>planejados</strong> os planos Pro mensal, Pro anual e Vitalício.{" "}
          <strong>Eles ainda não estão disponíveis para compra</strong>, e nenhuma cobrança é feita pelo aplicativo.
          Recursos previstos para esses planos, como backup em nuvem, ainda não existem e podem mudar.
        </p>
        <p>
          Preços, benefícios e condições de contratação, renovação e cancelamento serão informados antes de qualquer
          oferta, e estes termos serão atualizados.
        </p>
      </>
    ),
  },
  {
    id: "disponibilidade",
    title: "Disponibilidade e manutenção",
    body: (
      <p>
        O aplicativo pode receber atualizações, correções e mudanças, e pode deixar de funcionar corretamente em
        certos aparelhos ou versões do Android. Não há garantia de funcionamento ininterrupto ou livre de erros, nem
        compromisso de prazo para correções, sem prejuízo dos direitos previstos em lei.
      </p>
    ),
  },
  {
    id: "limitacoes",
    title: "Limitação de responsabilidade",
    body: (
      <>
        <p>
          Na máxima extensão permitida pela legislação, o desenvolvedor não responde por perdas decorrentes de:
        </p>
        <ul>
          <li>informações incorretas inseridas pelo usuário ou documentos enviados sem conferência;</li>
          <li>negociações e relações entre prestadores e clientes;</li>
          <li>perda, roubo, defeito ou troca do aparelho, limpeza de dados, desinstalação ou falha de backup ou restauração;</li>
          <li>falhas de aplicativos e serviços de terceiros.</li>
        </ul>
        <p>
          Nada nestes termos exclui ou limita direitos do consumidor ou responsabilidades que a lei não permita
          excluir ou limitar.
        </p>
      </>
    ),
  },
  {
    id: "alteracoes",
    title: "Alteração e encerramento",
    body: (
      <>
        <p>
          Estes termos podem ser atualizados. A versão vigente ficará nesta página, com a data de atualização, e
          mudanças relevantes serão comunicadas quando a lei exigir.
        </p>
        <p>
          Funcionalidades podem ser modificadas, e o aplicativo pode ser descontinuado ou retirado da loja,
          respeitados os direitos adquiridos e a legislação. Você pode encerrar o uso a qualquer momento
          desinstalando o aplicativo; lembre-se de guardar antes os PDFs de que precisar.
        </p>
      </>
    ),
  },
  {
    id: "disposicoes",
    title: "Contato e disposições gerais",
    body: (
      <>
        <p>
          Estes termos são regidos pelas leis da República Federativa do Brasil. Quando houver relação de consumo,
          fica preservado o direito de o consumidor propor ação no foro do seu domicílio. Se alguma cláusula for
          considerada inválida, as demais continuam em vigor.
        </p>
        <p>
          Suporte e dúvidas sobre estes termos: <Value email>{site.supportEmail}</Value>.
        </p>
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalDocument
      title="Termos de Uso"
      intro={<p>Leia estas condições antes de usar o aplicativo {site.name}.</p>}
      sections={sections}
    />
  );
}
