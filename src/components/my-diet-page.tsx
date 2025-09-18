"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Target, Activity, User, Download, Share2, AlertCircle } from "lucide-react";

export function MyDietPage() {
  const [dietStatus, setDietStatus] = useState<'pending' | 'ready'>('pending');
  const [dietData, setDietData] = useState<any>(null);

  useEffect(() => {
    // Simular verificação do status da dieta
    // Em produção, isso seria uma chamada para API
    const checkDietStatus = () => {
      const savedDiet = localStorage.getItem('userDiet');
      if (savedDiet) {
        setDietData(JSON.parse(savedDiet));
        setDietStatus('ready');
      } else {
        setDietStatus('pending');
      }
    };

    checkDietStatus();
  }, []);

  if (dietStatus === 'pending') {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Minha Dieta</h1>
          <p className="text-gray-600">Acompanhe o status da sua dieta personalizada</p>
        </div>

        <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm">
          <CardContent className="p-8 text-center">
            <div className="bg-gradient-to-r from-amber-100 to-orange-100 p-6 rounded-full w-fit mx-auto mb-6">
              <AlertCircle className="h-12 w-12 text-amber-600" />
            </div>
            
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Sua dieta está sendo construída
            </h2>
            
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              Nossa equipe de nutricionistas está preparando sua dieta personalizada. 
              Em breve você terá acesso ao seu plano alimentar completo.
            </p>

            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg mb-6">
              <p className="text-blue-800 font-medium">
                ⏱️ Tempo estimado: 24-48 horas
              </p>
            </div>

            <div className="space-y-2 text-sm text-gray-500">
              <p>✓ Pagamento confirmado</p>
              <p>✓ Preferências alimentares registradas</p>
              <p>🔄 Dieta sendo elaborada</p>
              <p>⏳ Aguardando liberação</p>
            </div>
          </CardContent>
        </Card>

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
      </div>
    );
  }

  // Se a dieta estiver pronta, mostrar a dieta completa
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
            <p className="text-2xl font-bold text-blue-800">2000</p>
            <p className="text-sm text-blue-600">Calorias/dia</p>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-lg bg-gradient-to-br from-green-50 to-emerald-50">
          <CardContent className="p-4 text-center">
            <User className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-green-800">70kg</p>
            <p className="text-sm text-green-600">Peso atual</p>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-50 to-pink-50">
          <CardContent className="p-4 text-center">
            <Activity className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <p className="text-lg font-bold text-purple-800">Emagrecimento</p>
            <p className="text-sm text-purple-600">Objetivo</p>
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

      {/* Meal Plan */}
      <div className="space-y-6">
        {[
          { name: 'Café da Manhã', time: '07:00', icon: '☕', color: 'from-orange-400 to-red-500', calories: 500 },
          { name: 'Lanche da Manhã', time: '10:00', icon: '🍎', color: 'from-green-400 to-emerald-500', calories: 200 },
          { name: 'Almoço', time: '13:00', icon: '🍽️', color: 'from-blue-400 to-indigo-500', calories: 700 },
          { name: 'Lanche da Tarde', time: '16:00', icon: '🥪', color: 'from-purple-400 to-pink-500', calories: 200 },
          { name: 'Janta', time: '20:00', icon: '🍛', color: 'from-amber-400 to-orange-500', calories: 400 }
        ].map((meal, index) => (
          <Card key={index} className="border-0 shadow-xl bg-white/90 backdrop-blur-sm overflow-hidden">
            <CardHeader className={`bg-gradient-to-r ${meal.color} text-white`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-3xl">{meal.icon}</span>
                  <div>
                    <CardTitle className="text-xl">{meal.name}</CardTitle>
                    <p className="text-white/90 flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {meal.time}
                    </p>
                  </div>
                </div>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                  {meal.calories} kcal
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                {['Aveia', 'Banana', 'Mel'].map((food, foodIndex) => (
                  <div key={foodIndex} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-gray-700 font-medium">{food}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}