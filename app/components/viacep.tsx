'use client';

import { useState } from 'react';
import axios from 'axios';

// Interface para tipagem dos dados do CEP
interface CepData {
  cep: string;
  logradouro: string;
  complemento: string;
  bairro: string;
  localidade: string;
  uf: string;
  ibge: string;
  gia: string;
  ddd: string;
  siafi: string;
}

export default function CepConsulta() {
  const [cep, setCep] = useState('');
  const [cepData, setCepData] = useState<CepData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const consultarCep = async () => {
    // Validação básica
    if (!cep || cep.length !== 8) {
      setError('CEP deve ter 8 dígitos');
      return;
    }

    setLoading(true);
    setError('');
    setCepData(null);

    try {
      const response = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);
      
      // Verifica se o CEP existe
      if (response.data.erro) {
        setError('CEP não encontrado');
      } else {
        setCepData(response.data);
      }
    } catch (err) {
      setError('Erro ao consultar CEP');
      console.error('Erro:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Remove caracteres não numéricos
    const valor = e.target.value.replace(/\D/g, '');
    setCep(valor);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-background">
      <h1 className="text-3xl font-bold text-foreground mb-8 text-center">Consulta CEP</h1>
      
      <div className="mb-6 flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={cep}
          onChange={handleInputChange}
          placeholder="Digite o CEP (somente números)"
          maxLength={8}
          className="flex-1 px-4 py-3 text-lg bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-input transition-all text-foreground placeholder:text-muted-foreground"
        />
        <button
          onClick={consultarCep}
          disabled={loading}
          className="px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-md hover:bg-primary/90 disabled:bg-muted disabled:text-muted-foreground disabled:cursor-not-allowed transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
        >
          {loading ? (
            <div className="flex items-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary-foreground mr-2"></div>
              Consultando...
            </div>
          ) : (
            'Consultar'
          )}
        </button>
      </div>

      {error && (
        <div className="bg-destructive/10 border-l-4 border-destructive text-destructive-foreground p-4 mb-6 rounded-md">
          <div className="flex items-center">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {error}
          </div>
        </div>
      )}

      {cepData && (
        <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-card-foreground mb-4 flex items-center">
            <svg className="w-6 h-6 mr-2 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Endereço Encontrado
          </h2>
          <div className="grid gap-3">
            <div className="flex border-b border-border pb-2">
              <span className="font-semibold text-muted-foreground w-24">CEP:</span>
              <span className="text-card-foreground">{cepData.cep}</span>
            </div>
            <div className="flex border-b border-border pb-2">
              <span className="font-semibold text-muted-foreground w-24">Logradouro:</span>
              <span className="text-card-foreground">{cepData.logradouro}</span>
            </div>
            <div className="flex border-b border-border pb-2">
              <span className="font-semibold text-muted-foreground w-24">Bairro:</span>
              <span className="text-card-foreground">{cepData.bairro}</span>
            </div>
            <div className="flex border-b border-border pb-2">
              <span className="font-semibold text-muted-foreground w-24">Cidade:</span>
              <span className="text-card-foreground">{cepData.localidade}</span>
            </div>
            <div className="flex border-b border-border pb-2">
              <span className="font-semibold text-muted-foreground w-24">UF:</span>
              <span className="text-card-foreground uppercase font-semibold">{cepData.uf}</span>
            </div>
            <div className="flex border-b border-border pb-2">
              <span className="font-semibold text-muted-foreground w-24">DDD:</span>
              <span className="text-card-foreground">({cepData.ddd})</span>
            </div>
            {cepData.complemento && (
              <div className="flex">
                <span className="font-semibold text-muted-foreground w-24">Complemento:</span>
                <span className="text-card-foreground">{cepData.complemento}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}