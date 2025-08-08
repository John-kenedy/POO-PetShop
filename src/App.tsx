  import React, { useState } from 'react';

  import { Cliente } from './models/Cliente';
  import { Cachorro } from './models/Cachorro';
  import { Gato } from './models/Gato';
  import { Peixe } from './models/Peixe';

  type TipoAnimal = 'cachorro' | 'gato' | 'peixe';

  function App() {
    const [clientes, setClientes] = useState<Cliente[]>([]);
    const [animais, setAnimais] = useState<(Cachorro | Gato | Peixe)[]>([]);

    // Formulário cliente
    const [nomeCliente, setNomeCliente] = useState('');
    const [idadeCliente, setIdadeCliente] = useState('');
    const [enderecoCliente, setEnderecoCliente] = useState('');
    const [cpfCliente, setCpfCliente] = useState('');

    // Formulário animal
    const [tipoAnimal, setTipoAnimal] = useState<TipoAnimal>('cachorro');
    const [nomeAnimal, setNomeAnimal] = useState('');
    const [idadeAnimal, setIdadeAnimal] = useState('');
    const [pesoAnimal, setPesoAnimal] = useState('');
    const [tutorIndex, setTutorIndex] = useState(0);

    // Específicos cachorro/gato/peixe
    const [raca, setRaca] = useState('');
    const [porte, setPorte] = useState('');
    const [pelagem, setPelagem] = useState('');
    const [tipoAgua, setTipoAgua] = useState('');
    const [tamanhoAquario, setTamanhoAquario] = useState('');

    function adicionarCliente() {
      if (!nomeCliente || !idadeCliente || !enderecoCliente || !cpfCliente) {
        alert('Preencha todos os dados do cliente');
        return;
      }

      const cliente = new Cliente(nomeCliente, Number(idadeCliente), enderecoCliente, cpfCliente);
      setClientes((prev) => [...prev, cliente]);

      setNomeCliente('');
      setIdadeCliente('');
      setEnderecoCliente('');
      setCpfCliente('');
    }

    function adicionarAnimal() {
      if (!nomeAnimal || !idadeAnimal || !pesoAnimal || clientes.length === 0) {
        alert('Preencha os dados do animal e tenha pelo menos um cliente cadastrado');
        return;
      }

      const tutor = clientes[tutorIndex];
      let animal: Cachorro | Gato | Peixe | null = null;

      if (tipoAnimal === 'cachorro') {
        if (!raca || !porte) {
          alert('Preencha raça e porte para cachorro');
          return;
        }
        animal = new Cachorro(nomeAnimal, Number(idadeAnimal), Number(pesoAnimal), tutor, raca, porte);
      } else if (tipoAnimal === 'gato') {
        if (!raca || !pelagem) {
          alert('Preencha raça e pelagem para gato');
          return;
        }
        animal = new Gato(nomeAnimal, Number(idadeAnimal), Number(pesoAnimal), tutor, raca, pelagem);
      } else if (tipoAnimal === 'peixe') {
        if (!tipoAgua || !tamanhoAquario) {
          alert('Preencha tipo de água e tamanho do aquário para peixe');
          return;
        }
        animal = new Peixe(nomeAnimal, Number(idadeAnimal), Number(pesoAnimal), tutor, tipoAgua, Number(tamanhoAquario));
      }

      if (animal) {
        setAnimais((prev) => [...prev, animal]);

        setNomeAnimal('');
        setIdadeAnimal('');
        setPesoAnimal('');
        setRaca('');
        setPorte('');
        setPelagem('');
        setTipoAgua('');
        setTamanhoAquario('');
      }
    }

    return (
      <div className="container">
        <h1>Pet Reino Animal🐾</h1>
        <h1>🐈🐶🐱🐠</h1>
        <section className="listagem">
          <h2>Listagem de Animais e Tutores</h2>
          {animais.length === 0 ? (
            <p>Nenhum animal cadastrado.</p>
          ) : (
            <ul>
              {animais.map((animal, i) => (
                <li key={i}>
                  <strong>Animal:</strong> {animal.nome} <br />
                  <strong>Tutor:</strong> {animal.tutor.nome}
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="form-clientes">
          <h2>Cadastro de Clientes</h2>
          <input
            placeholder="Nome"
            value={nomeCliente}
            onChange={e => setNomeCliente(e.target.value)}
          />
          <input
            placeholder="Idade"
            type="number"
            value={idadeCliente}
            onChange={e => setIdadeCliente(e.target.value)}
          />
          <input
            placeholder="Endereço"
            value={enderecoCliente}
            onChange={e => setEnderecoCliente(e.target.value)}
          />
          <input
            placeholder="CPF"
            value={cpfCliente}
            onChange={e => setCpfCliente(e.target.value)}
          />
          <button onClick={adicionarCliente}>Adicionar Cliente</button>
        </section>

        <section className="form-animais">
          <h2>Cadastro de Animais</h2>
          <select
            value={tipoAnimal}
            onChange={e => setTipoAnimal(e.target.value as TipoAnimal)}
          >
            <option value="cachorro">Cachorro</option>
            <option value="gato">Gato</option>
            <option value="peixe">Peixe</option>
          </select>

          <input
            placeholder="Nome do animal"
            value={nomeAnimal}
            onChange={e => setNomeAnimal(e.target.value)}
          />
          <input
            placeholder="Idade"
            type="number"
            value={idadeAnimal}
            onChange={e => setIdadeAnimal(e.target.value)}
          />
          <input
            placeholder="Peso"
            type="number"
            value={pesoAnimal}
            onChange={e => setPesoAnimal(e.target.value)}
          />

          <select
            value={tutorIndex}
            onChange={e => setTutorIndex(Number(e.target.value))}
          >
            {clientes.map((c, i) => (
              <option key={i} value={i}>
                {c.nome}
              </option>
            ))}
          </select>

          {tipoAnimal === 'cachorro' && (
            <>
              <input
                placeholder="Raça"
                value={raca}
                onChange={e => setRaca(e.target.value)}
              />
              <input
                placeholder="Porte"
                value={porte}
                onChange={e => setPorte(e.target.value)}
              />
            </>
          )}

          {tipoAnimal === 'gato' && (
            <>
              <input
                placeholder="Raça"
                value={raca}
                onChange={e => setRaca(e.target.value)}
              />
              <input
                placeholder="Pelagem"
                value={pelagem}
                onChange={e => setPelagem(e.target.value)}
              />
            </>
          )}

          {tipoAnimal === 'peixe' && (
            <>
              <input
                placeholder="Tipo de Água"
                value={tipoAgua}
                onChange={e => setTipoAgua(e.target.value)}
              />
              <input
                placeholder="Tamanho do Aquário"
                type="number"
                value={tamanhoAquario}
                onChange={e => setTamanhoAquario(e.target.value)}
              />
            </>
          )}

          <button onClick={adicionarAnimal}>Adicionar Animal</button>
        </section>
      </div>
    );
  }

  export default App;
