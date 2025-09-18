"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Target, Activity, User, Download, Share2, AlertCircle, ExternalLink, FileText } from "lucide-react";

interface MyDietPageProps {
  user: any;
}

export function MyDietPage({ user }: MyDietPageProps) {
  const [dietData, setDietData] = useState<any>(null);

  useEffect(() => {
    // Simular busca da dieta do usuário
    if (user.diet_status === 'active') {
      // Simular dados da dieta liberada pelo admin
      const mockDietData = {
        diet_html: `
          <h2>Sua Dieta Personalizada</h2>
          <p><strong>Objetivo:</strong> Emagrecimento saudável</p>
          <p><strong>Calorias diárias:</strong> 1800 kcal</p>
          
          <h3>☕ Café da Manhã (7:00)</h3>
          <ul>
            <li>1 xícara de aveia com leite desnatado</li>
            <li>1 banana média</li>
            <li>1 colher de sopa de mel</li>
          </ul>
          
          <h3>🍎 Lanche da Manhã (10:00)</h3>
          <ul>
            <li>1 maçã média</li>
            <li>10 castanhas do Pará</li>
          </ul>
          
          <h3>🍽️ Almoço (13:00)</h3>
          <ul>
            <li>150g de arroz integral</li>
            <li>100g de feijão preto</li>
            <li>120g de frango grelhado</li>
            <li>Salada verde à vontade</li>
          </ul>
          
          <h3>🥪 Lanche da Tarde (16:00)</h3>
          <ul>
            <li>1 iogurte natural</li>
            <li>2 colheres de sopa de granola</li>
          </ul>
          
          <h3>🍛 Janta (19:30)</h3>
          <ul>
            <li>150g de batata doce</li>
            <li>120g de peixe assado</li>
            <li>Legumes refogados</li>
          </ul>
          
          <h3>💧 Hidratação</h3>
          <p>Beba pelo menos 2 litros de água por dia.</p>
          
          <h3>📝 Observações Importantes</h3>
          <ul>
            <li>Evite açúcar refinado e alimentos processados</li>
            <li>Faça as refeições nos horários indicados</li>
            <li>Pratique atividade física regularmente</li>
            <li>Em caso de dúvidas, entre em contato conosco</li>
          </ul>
        `,
        diet_online_url: 'https://exemplo.com/dieta-online',
        calories: 1800,
        created_at: '2024-01-15'
      };
      setDietData(mockDietData);
    }
  }, [user.diet_status]);

  const getStatusInfo = () => {
    switch (user.diet_status) {
      case 'pending_payment':
        return {
          title: 'Pagamento Pendente',
          message: 'Complete o pagamento para liberar sua dieta personalizada.',
          color: 'from-amber-100 to-orange-100',
          textColor: 'text-amber-800',
          icon: '💳',
          action: 'Ir para Planos'
        };
      case 'pending_admin':
        return {
          title: 'Dieta em Preparação',
          message: 'Pagamento confirmado! Nossa equipe está preparando sua dieta personalizada.',
          color: 'from-blue-100 to-indigo-100',
          textColor: 'text-blue-800',
          icon: '👨‍⚕️',
          action: null
        };
      case 'active':
        return {
          title: 'Dieta Ativa',
          message: 'Sua dieta personalizada está pronta!',
          color: 'from-green-100 to-emerald-100',
          textColor: 'text-green-800',
          icon: '✅',
          action: null
        };
      default:
        return {
          title: 'Preencha o Construtor',
          message: 'Complete o construtor de dieta para começar.',
          color: 'from-gray-100 to-slate-100',
          textColor: 'text-gray-800',
          icon: '📝',
          action: 'Ir para Construtor'
        };
    }
  };

  const statusInfo = getStatusInfo();

  // Se a dieta não está ativa, mostrar status
  if (user.diet_status !== 'active') {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Minha Dieta</h1>
          <p className="text-gray-600">Acompanhe o status da sua dieta personalizada</p>
        </div>

        <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm">
          <CardContent className="p-8 text-center">
            <div className={`bg-gradient-to-r ${statusInfo.color} p-6 rounded-full w-fit mx-auto mb-6`}>
              <div className="text-4xl">{statusInfo.icon}</div>
            </div>
            
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              {statusInfo.title}
            </h2>
            
            <p className={`${statusInfo.textColor} mb-6 max-w-md mx-auto font-medium`}>
              {statusInfo.message}
            </p>

            {user.diet_status === 'pending_admin' && (
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg mb-6">
                <p className="text-blue-800 font-medium">
                  ⏱️ Tempo estimado: 24-48 horas
                </p>
              </div>
            )}

            <div className="space-y-2 text-sm text-gray-500 mb-6">
              <p className={user.payment_status === 'paid' ? 'text-green-600' : 'text-gray-500'}>
                {user.payment_status === 'paid' ? '✓' : '○'} Pagamento {user.payment_status === 'paid' ? 'confirmado' : 'pendente'}
              </p>
              <p className={user.diet_status === 'pending_admin' ? 'text-blue-600' : 'text-gray-500'}>
                {user.diet_status === 'pending_admin' ? '🔄' : '○'} Dieta sendo elaborada
              </p>
              <p className={user.diet_status === 'active' ? 'text-green-600' : 'text-gray-500'}>
                {user.diet_status === 'active' ? '✓' : '⏳'} Aguardando liberação
              </p>
            </div>

            {statusInfo.action && (
              <Button
                onClick={() => {
                  if (statusInfo.action === 'Ir para Planos') {
                    window.location.href = '/dashboard?page=plans';
                  } else if (statusInfo.action === 'Ir para Construtor') {
                    window.location.href = '/dashboard?page=diet-builder';
                  }
                }}
                className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
              >
                {statusInfo.action}
              </Button>
            )}
          </CardContent>
        </Card>

        {user.diet_status === 'pending_admin' && (
          <Card className="mt-6 border-0 shadow-lg bg-gradient-to-r from-green-50 to-emerald-50">
            <CardContent className="p-6">
              <h3 className="font-semibold text-green-800 mb-2">
                📧 Você será notificado
              </h3>
              <p className="text-green-700 text-sm">
                Assim que sua dieta estiver pronta, enviaremos um email de confirmação. 
                Você também pode verificar aqui no painel a qualquer momento.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    );
  }

  // Se a dieta está ativa, mostrar a dieta completa
  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Minha Dieta</h1>
          <p className="text-gray-600">Sua dieta personalizada está pronta!</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" className="hidden md:flex">
            <Share2 className="h-4 w-4 mr-2" />
            Compartilhar
          </Button>
          <Button variant="outline" className="hidden md:flex">
            <Download className="h-4 w-4 mr-2" />
            Baixar PDF
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-indigo-50">
          <CardContent className="p-4 text-center">
            <Target className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-blue-800">{dietData?.calories || '1800'}</p>
            <p className="text-sm text-blue-600">Calorias/dia</p>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-lg bg-gradient-to-br from-green-50 to-emerald-50">
          <CardContent className="p-4 text-center">
            <User className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-green-800">Ativa</p>
            <p className="text-sm text-green-600">Status</p>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-50 to-pink-50">
          <CardContent className="p-4 text-center">
            <Activity className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <p className="text-lg font-bold text-purple-800">Personalizada</p>
            <p className="text-sm text-purple-600">Tipo</p>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-lg bg-gradient-to-br from-orange-50 to-red-50">
          <CardContent className="p-4 text-center">
            <Clock className="h-8 w-8 text-orange-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-orange-800">5</p>
            <p className="text-sm text-orange-600">Refeições</p>
          </CardContent>
        </Card>
      </div>

      {/* Diet Content */}
      <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm mb-6">
        <CardHeader className="bg-gradient-to-r from-green-500 to-emerald-600 text-white">
          <CardTitle className="flex items-center space-x-2">
            <FileText className="h-6 w-6" />
            <span>Sua Dieta Personalizada</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          {dietData?.diet_html && (
            <div 
              className="prose prose-sm max-w-none"
              dangerouslySetInnerHTML={{ __html: dietData.diet_html }}
              style={{
                lineHeight: '1.6',
                color: '#374151'
              }}
            />
          )}
        </CardContent>
      </Card>

      {/* Online Diet Link */}
      {dietData?.diet_online_url && (
        <Card className="border-0 shadow-lg bg-gradient-to-r from-blue-50 to-indigo-50 mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-blue-800 mb-1">🌐 Dieta Online</h3>
                <p className="text-blue-700 text-sm">Acesse sua dieta em formato online interativo</p>
              </div>
              <Button 
                onClick={() => window.open(dietData.diet_online_url, '_blank')}
                className="bg-blue-500 hover:bg-blue-600 text-white"
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                Abrir Dieta Online
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col md:flex-row gap-4 justify-center mb-6">
        <Button 
          className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
        >
          <Download className="h-4 w-4 mr-2" />
          Baixar Dieta Completa
        </Button>
        <Button variant="outline" className="px-8 py-3">
          <Share2 className="h-4 w-4 mr-2" />
          Compartilhar Dieta
        </Button>
      </div>

      {/* Footer Note */}
      <Card className="border-0 shadow-lg bg-gradient-to-r from-amber-50 to-orange-50">
        <CardContent className="p-6 text-center">
          <p className="text-amber-800 font-medium mb-2">
            ⚠️ Importante
          </p>
          <p className="text-amber-700 text-sm">
            Esta dieta foi criada especialmente para você por nutricionistas qualificados. 
            Em caso de dúvidas ou necessidade de ajustes, entre em contato conosco.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}