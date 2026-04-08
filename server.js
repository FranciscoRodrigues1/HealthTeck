const express = require("express");
const { criarBanco } = require("./database");

const app = express(); // aqui inicializa o motor do servidor

app.use(express.json());

//Porta do servidor
const PORT = 3000;

//Ligando o Servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});

//Rota Principal - Rota raiz
app.get("/", (req, res) => {
  //res.send: Envia uma resposta simples (texto, html, json)
  res.send(`
        <body>
          <h1> Health Tech</h1>
          <h2> Gestão de Atendimentos à pacientes </h2>
          <p> Endpoint que leva aos atendimentos cadastrados: /atendimentos </p> 
        </body>
        
      `);
});

// Rota de listagem - listar os atendimentos
app.get("/atendimentos", async (req, res) => {
  const db = await criarBanco();

  const listaAtendimentos = await db.all(`SELECT * FROM atendimentos`);

  res.json(listaAtendimentos);
});


// rota especifica

app.get("/atendimentos/:id", async (req, res) => {
  const { id } = req.params;

  const db = await criarBanco();

  const atendimentoEspecifico = await db.all(
    `SELECT * FROM atendimentos WHERE id = ?`,
    [id],
  );
  // esse ? é um espaço reservado que será preenchido pelo valor da variavel [id]

  res.json(atendimentoEspecifico);
});


//Rota POST - Novos Registros /Endpoints pra utilizar com POSTMAN

app.post("/atendimentos", async (req, res) => {
  const {
    nome_paciente,
    endereco,
    descricao,
    dia_atendimento,
    Hora_atendimento,
    medicacoes,
    dosagem,
  } = req.body;

  const db = await criarBanco();

  await db.run(
    `INSERT INTO atendimentos(nome_paciente, endereco, descricao, dia_atendimento, Hora_atendimento, medicacoes, dosagem) VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      nome_paciente,
      endereco,
      descricao,
      dia_atendimento,
      Hora_atendimento,
      medicacoes,
      dosagem,
    ],
  );

  res.send(
    `atendimentos novo registrado: ${nome_paciente} registrado no dia ${dia_atendimento} com ${descricao}`,
  );
});


//Rota de atualização

app.put("/atendimentos/:id", async (req, res) => {
  //pega o ID do atendimento que vem pela URL (ex: /atendimentos/4)
  const { id } = req.params;

  // pega os novos dados enviados no corpo da requisição (o que será atualizado)
  const { endereco, dia_atendimento, Hora_atendimento } = req.body;

  //Abre a conexão com o banco de dados
  const db = await criarBanco();

  await db.run(
    `
    UPDATE atendimentos
    SET endereco = ?,
    dia_atendimento = ?,
    Hora_atendimento = ?
    WHERE id = ?`,
    [endereco, dia_atendimento, Hora_atendimento, id],
  );

  //enviar uma resposta para o cliente
  res.send(`O atendimento de ${id} foi atualizada com sucesso `);
});


//Rota de remoção

app.delete("/atendimentos/:id", async (req, res) => {
  const { id } = req.params;

  const db = await criarBanco();

  await db.run(`
    
    DELETE FROM atendimentos WHERE id = ?`,
    [id],);

  res.send(` O atendimento de ${id} foi deletado com sucesso`);
});