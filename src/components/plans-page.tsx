"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Crown, Star, Zap, CreditCard, ArrowLeft } from "lucide-react";

interface PlansPageProps {
  user: any;
  setUser: (user: any) => void;
  onGoBack?: () => void;
}

export function PlansPage({ user, setUser, onGoBack }: PlansPageProps) {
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
        'Suporte por email',
        'Acesso por 30 dias'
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
        'Atualizações mensais',
        'Acesso por 90 dias'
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
        'Suporte via WhatsApp',
        'Acesso ilimitado'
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
      // Atualizar status do usuário após pagamento
      const updatedUser = {
        ...user,
        payment_status: 'paid',
        diet_status: 'pending_admin',
        selected_plan: selectedPlan
      };
      
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      setIsProcessing(false);
      
      // Mostrar mensagem de sucesso
      alert('Pagamento realizado com sucesso! Sua dieta será preparada em breve.');
      
      // Redirecionar para Minha Dieta
      window.location.href = '/dashboard?page=my-diet';
    }, 2000);
  };

  const handleGoBack = () => {
    if (onGoBack) {
      // Se tem função de voltar personalizada (vindo do construtor), usar ela
      onGoBack();
    } else {
      // Senão, voltar para o dashboard
      window.location.href = '/dashboard';
    }
  };

  // Se já pagou, mostrar status
  if (user.payment_status === 'paid') {
    const userPlan = plans.find(p => p.id === user.selected_plan) || plans[1];
    
    return (
      <div className="max-w-4xl mx-auto">
        {/* Botão Voltar */}
        <div className="mb-6">
          <Button 
            variant="ghost" 
            onClick={handleGoBack}
            className="hover:bg-white/50"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Voltar ao Dashboard
          </Button>
        </div>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Meu Plano</h1>
          <p className="text-gray-600">Seu plano ativo e informações de pagamento</p>
        </div>

        <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm mb-6">
          <CardHeader className="bg-gradient-to-r from-green-500 to-emerald-600 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="bg-white/20 p-2 rounded-full">
                  {userPlan.icon}
                </div>
                <div>
                  <CardTitle className="text-xl">Plano Ativo: {userPlan.name}</CardTitle>
                  <p className="text-white/90">Pagamento confirmado</p>
                </div>
              </div>
              <Badge className="bg-white/20 text-white border-white/30">
                <CreditCard className="h-3 w-3 mr-1" />
                Pago
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-800 mb-3">Recursos Inclusos</h3>
                <ul className="space-y-2">
                  {userPlan.features.map((feature, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <Check className="h-4 w-4 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-3">Status da Dieta</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <span className="text-green-800 font-medium">Pagamento</span>
                    <Badge className="bg-green-500">Confirmado</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <span className="text-blue-800 font-medium">Dieta</span>
                    <Badge className="bg-blue-500">
                      {user.diet_status === 'active' ? 'Liberada' : 'Em Preparação'}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Próximos Passos</CardTitle>
            </CardHeader>
            <CardContent>
              {user.diet_status === 'active' ? (
                <div className="space-y-3">
                  <p className="text-green-700">✅ Sua dieta está pronta!</p>
                  <Button 
                    onClick={() => window.location.href = '/dashboard?page=my-diet'}
                    className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
                  >
                    Ver Minha Dieta
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-blue-700">🔄 Nossa equipe está preparando sua dieta personalizada</p>
                  <p className="text-gray-600 text-sm">Tempo estimado: 24-48 horas</p>
                  <Button 
                    onClick={() => window.location.href = '/dashboard?page=my-diet'}
                    variant="outline"
                    className="w-full"
                  >
                    Acompanhar Status
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Suporte</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Precisa de ajuda? Nossa equipe está pronta para atendê-lo.
              </p>
              <div className="space-y-2">
                <Button variant="outline" className="w-full">
                  📧 Enviar Email
                </Button>
                {userPlan.id === 'pro' && (
                  <Button variant="outline" className="w-full">
                    📱 WhatsApp (Plano Pro)
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Se ainda não pagou, mostrar planos
  return (
    <div className="max-w-6xl mx-auto">
      {/* Botão Voltar */}
      <div className="mb-6">
        <Button 
          variant="ghost" 
          onClick={handleGoBack}
          className="hover:bg-white/50"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          {onGoBack ? 'Voltar à Seleção de Alimentos' : 'Voltar ao Dashboard'}
        </Button>
      </div>

      <div className="mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
          Escolha seu Plano
        </h1>
        <p className="text-gray-600">Selecione o plano ideal para receber sua dieta personalizada</p>
      </div>

      {/* Status do Construtor */}
      <Card className="mb-8 border-0 shadow-lg bg-gradient-to-r from-blue-50 to-indigo-50">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-blue-800 mb-1">✅ Construtor de Dieta Preenchido</h3>
              <p className="text-blue-700 text-sm">Suas preferências foram salvas. Agora escolha seu plano para liberar sua dieta.</p>
            </div>
            <Badge className="bg-blue-500 text-white">Completo</Badge>
          </div>
        </CardContent>
      </Card>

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
              Processando Pagamento...
            </>
          ) : (
            <>
              <CreditCard className="h-5 w-5 mr-2" />
              Pagar {selectedPlan ? plans.find(p => p.id === selectedPlan)?.price : ''}
            </>
          )}
        </Button>
        
        {!selectedPlan && (
          <p className="text-gray-500 mt-2">Selecione um plano para continuar</p>
        )}
      </div>

      <Card className="mt-8 border-0 shadow-lg bg-gradient-to-r from-amber-50 to-orange-50">
        <CardContent className="p-6 text-center">
          <h3 className="font-semibold text-amber-800 mb-2">🔒 Pagamento Seguro</h3>
          <p className="text-amber-700 text-sm">
            Seus dados estão protegidos. Após o pagamento, sua dieta será preparada por nutricionistas qualificados.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}