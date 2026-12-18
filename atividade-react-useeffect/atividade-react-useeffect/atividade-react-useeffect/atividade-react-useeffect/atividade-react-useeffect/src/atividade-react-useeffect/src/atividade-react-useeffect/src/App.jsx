
import Exercicio1 from "./components/Exercicio1";
import DimensoesTela from "./components/DimensoesTela";
import NomeComDelay from "./components/NomeComDelay";
import ListaComIntervalo from "./components/ListaComIntervalo";
import EstadosIBGE from "./components/EstadosIBGE";

export default function App() {
  return (
    <>
      <h1>Atividade React - useEffect</h1>
      <section>
        <h2>Exercício 1 - Exemplos da W3Schools</h2>
        <Exercicio1 />
      </section>
      <section>
        <h2>Exercício 2 - Dimensões da tela</h2>
        <DimensoesTela />
      </section>
      <section>
        <h2>Exercício 3 - Nome após 3 segundos (setTimeout)</h2>
        <NomeComDelay />
      </section>
      <section>
        <h2>Exercício 4 - Lista com setInterval</h2>
        <ListaComIntervalo />
      </section>
      <section>
        <h2>Exercício 5 - Estados brasileiros (API do IBGE)</h2>
        <EstadosIBGE />
      </section>
    </>
  );
}
