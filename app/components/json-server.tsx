// entrar dentro da pasta db e executar o comando:
//npx json-server db.json --port 3001

'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';

// Interface para tipagem dos dados do aluno
interface Aluno {
  id: number;
  nome: string;
  email: string;
  curso: string;
  idade: number;
}

export default function CrudAlunos() {
  const [alunos, setAlunos] = useState<Aluno[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Estados do formulário
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [curso, setCurso] = useState('');
  const [idade, setIdade] = useState('');
  const [editandoId, setEditandoId] = useState<number | null>(null);

  // Função para buscar alunos
  const buscarAlunos = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await axios.get('http://localhost:3001/alunos');
      setAlunos(response.data);
    } catch (err) {
      setError('Erro ao carregar alunos.');
      console.error('Erro:', err);
    } finally {
      setLoading(false);
    }
  };

  // Função para adicionar/editar aluno
  const salvarAluno = async () => {
    if (!nome || !email || !curso || !idade) {
      setError('Preencha todos os campos');
      return;
    }

    const alunoData = {
      nome,
      email,
      curso,
      idade: parseInt(idade)
    };

    try {
      if (editandoId) {
        // Editar
        await axios.put(`http://localhost:3001/alunos/${editandoId}`, alunoData);
      } else {
        // Adicionar
        await axios.post('http://localhost:3001/alunos', alunoData);
      }
      
      limparFormulario();
      buscarAlunos();
    } catch (err) {
      setError('Erro ao salvar aluno');
    }
  };

  // Função para deletar aluno
  const deletarAluno = async (id: number) => {
    try {
      await axios.delete(`http://localhost:3001/alunos/${id}`);
      buscarAlunos();
    } catch (err) {
      setError('Erro ao deletar aluno');
    }
  };

  // Função para editar aluno
  const editarAluno = (aluno: Aluno) => {
    setNome(aluno.nome);
    setEmail(aluno.email);
    setCurso(aluno.curso);
    setIdade(aluno.idade.toString());
    setEditandoId(aluno.id);
  };

  // Limpar formulário
  const limparFormulario = () => {
    setNome('');
    setEmail('');
    setCurso('');
    setIdade('');
    setEditandoId(null);
  };

  // useEffect para buscar dados ao montar o componente
  useEffect(() => {
    buscarAlunos();
  }, []);

  return (
    <div className="bg-background p-6 space-y-6">
      <h1 className="text-2xl font-bold text-foreground text-center">CRUD Alunos</h1>

      {/* Formulário */}
      <div className="bg-card border border-border rounded-lg p-4">
        <h2 className="text-lg font-semibold text-card-foreground mb-3">
          {editandoId ? 'Editar Aluno' : 'Novo Aluno'}
        </h2>
        
        <div className="grid grid-cols-2 gap-3 mb-4">
          <input
            type="text"
            placeholder="Nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className="px-3 py-2 bg-background border border-input rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="px-3 py-2 bg-background border border-input rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <input
            type="text"
            placeholder="Curso"
            value={curso}
            onChange={(e) => setCurso(e.target.value)}
            className="px-3 py-2 bg-background border border-input rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <input
            type="number"
            placeholder="Idade"
            value={idade}
            onChange={(e) => setIdade(e.target.value)}
            className="px-3 py-2 bg-background border border-input rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        <div className="flex gap-2">
          <button
            onClick={salvarAluno}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
          >
            {editandoId ? 'Atualizar' : 'Adicionar'}
          </button>
          {editandoId && (
            <button
              onClick={limparFormulario}
              className="px-4 py-2 bg-muted text-muted-foreground rounded-md hover:bg-muted/80 transition-colors"
            >
              Cancelar
            </button>
          )}
        </div>
      </div>

      {/* Mensagem de erro */}
      {error && (
        <div className="bg-destructive/10 border border-destructive/20 text-destructive p-3 rounded-md text-sm">
          {error}
        </div>
      )}

      {/* Lista de alunos */}
      {loading ? (
        <div className="text-center py-8 ">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary mx-auto mb-2"></div>
          <p className="text-muted-foreground text-sm">Carregando...</p>
        </div>
      ) : (
        <div className="space-y-3 max-h-52 overflow-auto">
          {alunos.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              Nenhum aluno cadastrado
            </div>
          ) : (
            alunos.map((aluno) => (
              <div
                key={aluno.id}
                className="bg-card  border border-border rounded-lg p-4 flex items-center justify-between"
              >
                <div>
                  <h3 className="font-semibold text-card-foreground">{aluno.nome}</h3>
                  <p className="text-sm text-muted-foreground">{aluno.email}</p>
                  <p className="text-sm text-muted-foreground">{aluno.curso} • {aluno.idade} anos</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => editarAluno(aluno)}
                    className="px-3 py-1 bg-primary/10 text-primary rounded-md hover:bg-primary/20 transition-colors text-sm"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => deletarAluno(aluno.id)}
                    className="px-3 py-1 bg-destructive/10 text-destructive rounded-md hover:bg-destructive/20 transition-colors text-sm"
                  >
                    Deletar
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}