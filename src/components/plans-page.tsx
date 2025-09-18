"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Check, Crown, Star, Zap } from "lucide-react";
import { UserData, SelectedFoods } from "@/app/page";

interface PlansPageProps {
  userData: UserData;
  selectedFoods: SelectedFoods;
  onBack: () => void;
}

export function PlansPage({ userData, selectedFoods, onBack }: PlansPageProps) {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const plans = [
    {
      id: 'basic',
      name: 'Plano Básico',
      price: 'R$ 29,90',
      icon: <Star className="h-8 w-8" />,
      color: 'from-blue-500 to-indigo-600',
      features: [
        'Dieta personalizada completa',
        'Baseada nas suas preferências',
        'Cálculo de calorias',
        'Suporte por email'
      ]
    },
    {
      id: 'premium',
      name: 'Plano Premium',
      price: 'R$ 49,90',
      icon: <Crown className="h-8 w-8" />,
      color: 'from-purple-500 to-pink-600',
      popular: true,
      features: [
        'Tudo do plano básico',
        'Lista de compras incluída',
        'Receitas detalhadas',
        'Suporte prioritário',
        'Atualizações mensais'
      ]
    },
    {
      id: 'pro',
      name: 'Plano Pro',
      price: 'R$ 79,90',
      icon: <Zap className="h-8 w-8" />,
      color: 'from-green-500 to-emerald-600',
      features: [
        'Tudo do plano premium',
        'Consultoria nutricional',
        'Acompanhamento semanal',
        'Ajustes personalizados',
        'Suporte via WhatsApp'
      ]
    }
  ];

  const handlePlanSelect = (planId: string) => {
    setSelectedPlan(planId);
  };

  const handlePayment = async () => {
    if (!selectedPlan) return;
    
    setIsProcessing(true);
    
    // Simular processamento de pagamento
    setTimeout(() => {
      // Redirecionar para página de login/registro
      window.location.href = '/auth';
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex items-center mb-8">
            <Button 
              variant="ghost" 
              onClick={onBack}
              className="mr-4 hover:bg-white/50"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                Escolha seu Plano
              </h1>
              <p className="text-gray-600">Selecione o plano ideal para receber sua dieta personalizada</p>
            </div>
          </div>

          {/* Plans Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {plans.map((plan) => (
              <Card
                key={plan.id}
                className={`relative border-2 cursor-pointer transition-all duration-300 ${
                  selectedPlan === plan.id
                    ? 'border-green-500 shadow-xl scale-105'
                    : 'border-gray-200 hover:border-green-300 hover:shadow-lg'
                } ${plan.popular ? 'ring-2 ring-purple-500 ring-opacity-50' : ''}`}
                onClick={() => handlePlanSelect(plan.id)}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-purple-500 text-white px-4 py-1">
                      Mais Popular
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="text-center">
                  <div className={`bg-gradient-to-r ${plan.color} p-4 rounded-full w-fit mx-auto mb-4 text-white`}>
                    {plan.icon}
                  </div>
                  <CardTitle className="text-2xl text-gray-800">{plan.name}</CardTitle>
                  <div className="text-3xl font-bold text-gray-900 mt-2">{plan.price}</div>
                  <p className="text-gray-500">pagamento único</p>
                </CardHeader>
                
                <CardContent>
                  <ul className="space-y-3">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-center space-x-2">
                        <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  {selectedPlan === plan.id && (
                    <div className="mt-4 p-3 bg-green-50 rounded-lg">
                      <p className="text-green-800 font-medium text-center">
                        ✓ Plano Selecionado
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Summary */}
          <Card className="mb-8 border-0 shadow-xl bg-white/90 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-xl text-gray-800">Resumo da sua Dieta</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Informações Pessoais</h3>
                  <ul className="text-gray-600 space-y-1">
                    <li>Peso: {userData.weight}kg</li>
                    <li>Altura: {userData.height}cm</li>
                    <li>Idade: {userData.age} anos</li>
                    <li>Objetivo: {userData.goal.replace('-', ' ')}</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Alimentos Selecionados</h3>
                  <ul className="text-gray-600 space-y-1">
                    <li>Café da manhã: {selectedFoods.breakfast.length} alimentos</li>
                    <li>Lanche da manhã: {selectedFoods.morningSnack.length} alimentos</li>
                    <li>Almoço: {selectedFoods.lunch.length} alimentos</li>
                    <li>Lanche da tarde: {selectedFoods.afternoonSnack.length} alimentos</li>
                    <li>Janta: {selectedFoods.dinner.length} alimentos</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Button */}
          <div className="text-center">
            <Button
              onClick={handlePayment}
              disabled={!selectedPlan || isProcessing}
              className="px-12 py-4 text-lg font-semibold bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white rounded-xl shadow-lg disabled:opacity-50"
            >
              {isProcessing ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Processando...
                </>
              ) : (
                `Pagar ${selectedPlan ? plans.find(p => p.id === selectedPlan)?.price : ''}`
              )}
            </Button>
            
            {!selectedPlan && (
              <p className="text-gray-500 mt-2">Selecione um plano para continuar</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}