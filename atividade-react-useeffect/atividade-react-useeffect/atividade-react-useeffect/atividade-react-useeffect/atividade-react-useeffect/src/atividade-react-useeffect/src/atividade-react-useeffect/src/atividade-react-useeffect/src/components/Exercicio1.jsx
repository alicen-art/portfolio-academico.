
import { useState, useEffect } from "react";

// Exemplo 1 (W3Schools): timer com setTimeout, sem array de dependências
function ContadorTimer() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setTimeout(() => {
      setCount((c) => c + 1);
    }, 1000);
  });

  return <p>Exemplo 1 - Eu renderizei {count} vezes!</p>;
}

// Exemplo 2 (W3Schools): executa apenas na primeira renderização ([])
function ContadorUmaVez() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setTimeout(() => {
      setCount((c) => c + 1);
    }, 1000);
  }, []);

  return <p>Exemplo 2 - Eu renderizei {count} vez(es)!</p>;
}

// Exemplo 3 (W3Schools): executa quando uma dependência muda
function ContadorComDependencia() {
  const [count, setCount] = useState(0);
  const [calculation, setCalculation] = useState(0);

  useEffect(() => {
    setCalculation(() => count * 2);
  }, [count]);

  return (
    <>
      <p>Contagem: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>+</button>
      <p>Cálculo (contagem x 2): {calculation}</p>
    </>
  );
}

// Exemplo 4 (W3Schools): limpeza (cleanup) do timer
function ContadorComCleanup() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCount((c) => c + 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return <p>Exemplo 4 (com cleanup) - Eu renderizei {count} vez(es)!</p>;
}

export default function Exercicio1() {
  return (
    <>
      <ContadorTimer />
      <ContadorUmaVez />
      <ContadorComDependencia />
      <ContadorComCleanup />
    </>
  );
}
