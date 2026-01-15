'use client';

import { useState, FormEvent } from 'react';
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { LeadFormData } from '@/lib/types';

interface ContactFormProps {
  ctaText?: string;
  defaultTipo?: LeadFormData['tipo'];
}

export default function ContactForm({ 
  ctaText = 'Solicitar demonstração',
  defaultTipo 
}: ContactFormProps) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    const formData = new FormData(e.currentTarget);
    const data: LeadFormData = {
      nome: formData.get('nome') as string,
      cargo: formData.get('cargo') as string,
      instituicao: formData.get('instituicao') as string,
      cidade: formData.get('cidade') as string,
      email: formData.get('email') as string,
      whatsapp: formData.get('whatsapp') as string,
      tipo: formData.get('tipo') as LeadFormData['tipo'],
      mensagem: formData.get('mensagem') as string,
    };

    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Erro ao enviar formulário');
      }

      setSuccess(true);
      (e.target as HTMLFormElement).reset();
      
      setTimeout(() => {
        setSuccess(false);
      }, 5000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao enviar formulário. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="nome" className="block text-sm font-medium text-gray-700 mb-2">
            Nome completo *
          </label>
          <input
            type="text"
            id="nome"
            name="nome"
            required
            className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div>
          <label htmlFor="cargo" className="block text-sm font-medium text-gray-700 mb-2">
            Cargo *
          </label>
          <input
            type="text"
            id="cargo"
            name="cargo"
            required
            placeholder="Ex: Secretário de Saúde, Diretor, etc."
            className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div>
          <label htmlFor="instituicao" className="block text-sm font-medium text-gray-700 mb-2">
            Instituição *
          </label>
          <input
            type="text"
            id="instituicao"
            name="instituicao"
            required
            placeholder="Nome da prefeitura, clínica ou hospital"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div>
          <label htmlFor="cidade" className="block text-sm font-medium text-gray-700 mb-2">
            Cidade/UF *
          </label>
          <input
            type="text"
            id="cidade"
            name="cidade"
            required
            placeholder="Ex: Florianópolis/SC"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
            E-mail *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        <div>
          <label htmlFor="whatsapp" className="block text-sm font-medium text-gray-700 mb-2">
            WhatsApp *
          </label>
          <input
            type="tel"
            id="whatsapp"
            name="whatsapp"
            required
            placeholder="(00) 00000-0000"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
      </div>

      <div>
        <label htmlFor="tipo" className="block text-sm font-medium text-gray-700 mb-2">
          Tipo de instituição *
        </label>
        <select
          id="tipo"
          name="tipo"
          required
          defaultValue={defaultTipo}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="">Selecione</option>
          <option value="Prefeitura">Prefeitura</option>
          <option value="Clínica">Clínica</option>
          <option value="Hospital">Hospital</option>
          <option value="Outro">Outro</option>
        </select>
      </div>

      <div>
        <label htmlFor="mensagem" className="block text-sm font-medium text-gray-700 mb-2">
          Mensagem (opcional)
        </label>
        <textarea
          id="mensagem"
          name="mensagem"
          rows={4}
          placeholder="Conte-nos um pouco sobre sua necessidade..."
          className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
      </div>

      {success && (
        <div className="flex items-center space-x-2 rounded-lg bg-green-50 p-4 text-green-800">
          <CheckCircle className="h-5 w-5 flex-shrink-0" />
          <p className="text-sm font-medium">
            Mensagem enviada com sucesso! Entraremos em contato em breve.
          </p>
        </div>
      )}

      {error && (
        <div className="flex items-center space-x-2 rounded-lg bg-red-50 p-4 text-red-800">
          <AlertCircle className="h-5 w-5 flex-shrink-0" />
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Enviando...
          </>
        ) : (
          ctaText
        )}
      </button>

      <p className="text-xs text-gray-500 text-center">
        Ao enviar este formulário, você concorda com nossa{' '}
        <a href="/privacidade" className="text-primary-600 hover:underline">
          Política de Privacidade
        </a>
        .
      </p>
    </form>
  );
}
