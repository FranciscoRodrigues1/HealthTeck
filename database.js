const sqlite3 = require("sqlite3");

const { open } = require("sqlite");

const criarBanco = async () => {
  const db = await open({
    filename: "./database.db",
    driver: sqlite3.Database,
  });

  // Criando a tabela de atendimentos

  await db.exec(`
    CREATE TABLE IF NOT EXISTS atendimentos(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome_paciente TEXT,
        endereco TEXT,
        descricao TEXT,
        dia_atendimento TEXT,
        Hora_atendimento TEXT,
        medicacoes TEXT,
        dosagem TEXT,
        status_evolucao TEXT DEFAULT 'Pendente'

        )
     `);

  console.log(
    "Banco de dados configurado: A tabela de atendimentos está pronta!",
  );

  //====== CRUD ========//

  //Insert - C do crud - que significa CREATE---inseri dados na tabela de atendimentos

  const checagem = await db.get(`SELECT COUNT (*) AS total FROM atendimentos`);

  if (checagem.total === 0) {
    await db.exec(`
  INSERT INTO atendimentos(nome_paciente, endereco, descricao, dia_atendimento, Hora_atendimento, medicacoes, dosagem) VALUES
  ("João Braga", "Rua dos Amigos, 582, Boa Esperança", "Hernia na coluna lombar", "Terça-Feira", "10:45", "Cetoprofeno", "10ml"),
  ("Francisco Rodrigues", "Rua Esperantina, 328, Bairro Praia", "Problema de Ganho de peso", "Terça-Feira", "14:00", "Mounjaro", "5ml"),
  ("Alanes França", "Rua Amapá, 905, Bairro Olinda", "Problema de Labirintite", "Terçã-Feira", "16:00", "Nevrix", "15ml"),
  ("Caio Lourero", "Rua frederico Lores, 412, Bairro Centro", "Osteoporose", "Quarta-Feira", "08:00", "Calcio D3", "1 comprimido")
  `);
  } else {
    console.log(`Banco pronto com ${checagem.total} de atendimentos`);
  }

  // SELECT - R do CRUD - READ que significa LER / CONSULTAR //

  const todosOsAtendimentos = await db.all("SELECT * FROM  atendimentos");
  console.log(todosOsAtendimentos);


// Exemplo de SELECT especifico pra teste //

  const chamadosFrancisco = await db.all(
    `SELECT * FROM atendimentos WHERE nome_paciente = "Francisco Rodrigues"`,
  );
  console.table(chamadosFrancisco);


  // U do CRUD - Update - Que siginifica atualizar //

  await db.run(`
    UPDATE atendimentos
    SET dosagem = "10ml"
    WHERE nome_paciente = "Francisco Rodrigues"
  `)


  await db.run(`DELETE FROM atendimentos WHERE id = 4 `);
  console.log("Registro do ID 4 deletados");

  const resultadoFinal = await db.all(`SELECT * FROM atendimentos`);
  console.table(resultadoFinal);

  return db;//Retorna o banco 
};

//fora da função

module.exports = { criarBanco };
