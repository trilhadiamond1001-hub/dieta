"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Utensils, Heart, Target, Clock, CheckCircle } from "lucide-react";

export default function Home() {
  useEffect(() => {
    // Verificar se usuário já está logado
    const userData = localStorage.getItem('user');
    if (userData) {
      try {
        const parsedUser = JSON.parse(userData);
        if (parsedUser.token && parsedUser.isLoggedIn) {
          window.location.href = '/dashboard';
        }
      } catch (error) {
        // Se houver erro no parse, limpar localStorage
        localStorage.removeItem('user');
      }
    }
  }, []);

  const handleGoToAuth = () => {
    console.log('Navegando para /auth');
    window.location.href = '/auth';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-4 rounded-2xl">
              <Utensils className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-4">
            Dieta Fácil
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Crie sua dieta personalizada com acompanhamento profissional. Faça login para acessar sua área exclusiva.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="text-center">
              <div className="bg-green-100 p-3 rounded-full w-fit mx-auto mb-4">
                <Heart className="h-6 w-6 text-green-600" />
              </div>
              <CardTitle className="text-green-800">Personalizada</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-center">
                Baseada nas suas preferências e objetivos pessoais
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="text-center">
              <div className="bg-emerald-100 p-3 rounded-full w-fit mx-auto mb-4">
                <Target className="h-6 w-6 text-emerald-600" />
              </div>
              <CardTitle className="text-emerald-800">Profissional</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-center">
                Criada por nutricionistas qualificados
              </p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader className="text-center">
              <div className="bg-green-100 p-3 rounded-full w-fit mx-auto mb-4">
                <Clock className="h-6 w-6 text-green-600" />
              </div>
              <CardTitle className="text-green-800">Acompanhamento</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-center">
                Suporte contínuo para seus resultados
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="max-w-2xl mx-auto border-0 shadow-xl bg-white/90 backdrop-blur-sm">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-gray-800">Como funciona?</CardTitle>
            <CardDescription>
              Siga estes passos simples para ter sua dieta personalizada
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-4">
              <Badge variant="secondary" className="bg-green-100 text-green-800 px-3 py-1">1</Badge>
              <p className="text-gray-700">Faça login ou crie sua conta</p>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="secondary" className="bg-green-100 text-green-800 px-3 py-1">2</Badge>
              <p className="text-gray-700">Preencha o construtor de dieta com suas preferências</p>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="secondary" className="bg-green-100 text-green-800 px-3 py-1">3</Badge>
              <p className="text-gray-700">Escolha seu plano e faça o pagamento</p>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="secondary" className="bg-green-100 text-green-800 px-3 py-1">4</Badge>
              <p className="text-gray-700">Receba sua dieta personalizada por um nutricionista</p>
            </div>
            
            <div className="pt-6">
              <Button 
                onClick={handleGoToAuth}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white py-6 text-lg font-semibold rounded-xl shadow-lg"
              >
                Entrar na Área do Cliente
                <CheckCircle className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Botão adicional para debug */}
        <div className="text-center mt-8">
          <p className="text-gray-500 text-sm mb-4">Problemas para acessar?</p>
          <Button 
            onClick={handleGoToAuth}
            variant="outline"
            className="border-green-500 text-green-600 hover:bg-green-50"
          >
            Clique aqui para ir direto ao login
          </Button>
        </div>
      </div>
    </div>
  );
}