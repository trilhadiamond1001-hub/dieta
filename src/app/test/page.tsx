"use client";

export default function TestPage() {
  return (
    <div className="min-h-screen bg-blue-100 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-blue-800 mb-4">
          Página de Teste
        </h1>
        <p className="text-blue-600 mb-8">
          Se você está vendo esta página, o roteamento está funcionando!
        </p>
        <button 
          onClick={() => window.location.href = '/'}
          className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600"
        >
          Voltar ao Início
        </button>
      </div>
    </div>
  );
}