
import { useState, useEffect } from "react";

const MEU_NOME = "Alice Moreira";
const MAX_ITENS = 10; // o intervalo para ao atingir esse total

export default function ListaComIntervalo() {
  const [itens, setItens] = useState([]);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setItens((anteriores) => {
        if (anteriores.length >= MAX_ITENS) {
          clearInterval(intervalo);
          return anteriores;
        }
        const numero = anteriores.length + 1;
        return [...anteriores, `${numero} ${MEU_NOME}`];
      });
    }, 2000);

    return () => clearInterval(intervalo);
  }, []);

  return (
    <>
      <ul>
        {itens.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p>Total de itens na lista: {itens.length}</p>
      <p>
        Valores adicionados: {itens.length > 0 ? itens.join(", ") : "nenhum ainda"}
      </p>
    </>
  );
}
