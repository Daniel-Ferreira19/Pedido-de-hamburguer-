const funcionarios = [
    { id: 1, nome: "Ana", setor: "RH" },
    { id: 2, nome: "Carlos", setor: "TI" },
    { id: 3, nome: "Bruno", setor: "Financeiro" },
    { id: 4, nome: "Carla", setor: "TI" },
  ];
  
  input.addEventListener("input", (e) => {
    busca = e.target.value;
  });

  const buscarFiltro = funcionarios.filter((i) => {
    <div>{i.nome}</div>
  })