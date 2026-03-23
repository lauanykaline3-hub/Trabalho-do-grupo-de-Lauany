import Link from "next/link";

export default function Home() {
  return (
    // Container principal de toda a página
    <div className="bg-blue-400" >

      {/* --- CABEÇALHO --- */}
      <div>
        <div>
          <h1>
            Projeto Web 1 - regras baiscas sobre logaritmo
          </h1>
          <p>
            <Link href="https://github.com/SEU-NOME/NOME-PROJETO.git">Repositório Github</Link>
          </p>
        </div>
      </div>

      {/* --- CONTEÚDO --- */}
      <div>
        {/* --- PRIMEIRO BLOCO --- */}
        <div>
          <h2>
            Integrantes da Equipe
          </h2>
          <ul>
            <li>Cauã Henrique PINTO de Lima</li>
            <li>Lauany Kaline Alves Do Nascimento</li>
            <li>Luis Diogo Nascimento Arruda</li>
            <li>Pedro Ricardo Da Silva Arruda</li>
          </ul>
        </div>

        {/* --- SEGUNDO BLOCO --- */}
        <div>
          <h2>
            logaritmo
          </h2>
          <img src="https://arquivos.respondeai.com.br/seo/2022/0eb7891f-59ca-40b5-9773-a8953130a081.webp" alt="" />
          <p>
            Aqui entra o texto descritivo sobre o projeto.
          </p>
        </div>
      </div>

      {/* --- RODAPÉ --- */}
      <div>
        <h3>
          ETE jose humberto de moura cavalcanti - 2dsa
        </h3>
      </div>

    </div>
  );
}
