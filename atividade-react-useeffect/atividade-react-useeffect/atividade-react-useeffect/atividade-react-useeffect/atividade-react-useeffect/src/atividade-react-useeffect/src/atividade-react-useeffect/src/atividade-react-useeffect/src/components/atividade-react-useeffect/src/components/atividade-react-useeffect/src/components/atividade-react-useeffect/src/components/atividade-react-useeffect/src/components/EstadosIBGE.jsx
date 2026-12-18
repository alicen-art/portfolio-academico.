
import { useState, useEffect } from "react";

const URL_IBGE =
  "https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome";

export default function EstadosIBGE() {
  const [estados, setEstados] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    fetch(URL_IBGE)
      .then((resposta) => {
        if (!resposta.ok) throw new Error("Erro ao buscar dados do IBGE");
        return resposta.json();
      })
      .then((dados) => setEstados(dados))
      .catch((e) => setErro(e.message))
      .finally(() => setCarregando(false));
  }, []);

  if (carregando) return <p>Carregando estados...</p>;
  if (erro) return <p>Erro: {erro}</p>;

  return (
    <>
      <p>Total de estados: {estados.length}</p>
      <ul>
        {estados.map((estado) => (
          <li key={estado.id}>
            {estado.nome} ({estado.sigla}) - Região {estado.regiao.nome}
          </li>
        ))}
      </ul>
    </>
  );
}
