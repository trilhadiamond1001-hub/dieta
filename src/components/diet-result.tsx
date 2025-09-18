"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Download, Share2, Clock, Target, Activity, User, CreditCard } from "lucide-react";
import { UserData, SelectedFoods } from "@/types";

interface DietResultProps {
  userData: UserData;
  selectedFoods: SelectedFoods;
  onBack: () => void;
  onRestart: () => void;
  onGeneratePlan?: () => void;
}

export function DietResult({ userData, selectedFoods, onBack, onRestart, onGeneratePlan }: DietResultProps) {
  // Cálculo básico de calorias baseado na fórmula de Harris-Benedict
  const calculateCalories = () => {
    let bmr;
    if (userData.gender === 'masculino') {
      bmr = 88.362 + (13.397 * userData.weight) + (4.799 * userData.height) - (5.677 * userData.age);
    } else {
      bmr = 447.593 + (9.247 * userData.weight) + (3.098 * userData.height) - (4.330 * userData.age);
    }

    const activityMultipliers = {
      'sedentario': 1.2,
      'leve': 1.375,
      'moderado': 1.55,
      'intenso': 1.725,
      'muito-intenso': 1.9
    };

    const tdee = bmr * activityMultipliers[userData.activityLevel as keyof typeof activityMultipliers];

    const goalMultipliers = {
      'emagrecimento': 0.8,
      'ganho-massa': 1.15,
      'manutencao': 1.0,
      'definicao': 0.9
    };

    return Math.round(tdee * goalMultipliers[userData.goal as keyof typeof goalMultipliers]);
  };

  const totalCalories = calculateCalories();
  const caloriesPerMeal = {
    breakfast: Math.round(totalCalories * 0.25),
    morningSnack: Math.round(totalCalories * 0.1),
    lunch: Math.round(totalCalories * 0.35),
    afternoonSnack: Math.round(totalCalories * 0.1),
    dinner: Math.round(totalCalories * 0.2)
  };

  const mealTimes = userData.mealTimes.split(',').map((time: string) => time.trim());

  const meals = [
    {
      name: 'Café da Manhã',
      time: mealTimes[0] || '07:00',
      icon: '☕',
      foods: selectedFoods.breakfast,
      calories: caloriesPerMeal.breakfast,
      color: 'from-orange-400 to-red-500'
    },
    {
      name: 'Lanche da Manhã',
      time: mealTimes[1] || '10:00',
      icon: '🍎',
      foods: selectedFoods.morningSnack,
      calories: caloriesPerMeal.morningSnack,
      color: 'from-green-400 to-emerald-500'
    },
    {
      name: 'Almoço',
      time: mealTimes[2] || '13:00',
      icon: '🍽️',
      foods: selectedFoods.lunch,
      calories: caloriesPerMeal.lunch,
      color: 'from-blue-400 to-indigo-500'
    },
    {
      name: 'Lanche da Tarde',
      time: mealTimes[3] || '16:00',
      icon: '🥪',
      foods: selectedFoods.afternoonSnack,
      calories: caloriesPerMeal.afternoonSnack,
      color: 'from-purple-400 to-pink-500'
    },
    {
      name: 'Janta',
      time: mealTimes[4] || '20:00',
      icon: '🍛',
      foods: selectedFoods.dinner,
      calories: caloriesPerMeal.dinner,
      color: 'from-amber-400 to-orange-500'
    }
  ];

  const foodNames: { [key: string]: string } = {
    // Breakfast
    'aveia': 'Aveia',
    'banana': 'Banana',
    'maca': 'Maçã',
    'mamao': 'Mamão',
    'morango': 'Morango',
    'melancia': 'Melancia',
    'melao': 'Melão',
    'abacaxi': 'Abacaxi',
    'laranja': 'Laranja',
    'whey-protein': 'Whey Protein',
    'biscoito-polvilho': 'Biscoito de Polvilho',
    'biscoito-agua-sal': 'Biscoito de Água e Sal',
    'biscoito-arroz': 'Biscoito de Arroz',
    
    // Morning Snacks
    'pao-frango-morning': 'Pão + Frango',
    'pao-ovo-morning': 'Pão + Ovo',
    'pao-queijo-morning': 'Pão + Queijo',
    'pao-presunto-queijo-morning': 'Pão + Presunto e Queijo',
    'tapioca-queijo-morning': 'Tapioca de Queijo',
    'tapioca-frango-morning': 'Tapioca de Frango',
    'cuscuz-ovo-morning': 'Cuscuz + Ovo',
    'pao-queijo-food-morning': 'Pão de Queijo',
    'omelete-morning': 'Omelete',
    'maca-snack-morning': 'Maçã',
    'banana-snack-morning': 'Banana',
    'mamao-snack-morning': 'Mamão',
    'cafe-leite-morning': 'Café + Leite Desnatado',
    'cafe-morning': 'Café',
    'iogurte-morning': 'Iogurte',
    
    // Lunch/Dinner
    'arroz': 'Arroz',
    'feijao-preto': 'Feijão Preto',
    'cuscuz': 'Cuscuz',
    'macarrao': 'Macarrão',
    'batata-doce': 'Batata Doce',
    'mandioca': 'Mandioca',
    'inhame': 'Inhame',
    'batata-inglesa': 'Batata Inglesa',
    'abobora': 'Abóbora',
    'frango-grelhado': 'Frango Grelhado',
    'carne-assada': 'Carne Assada',
    'carne-grelhada': 'Carne Grelhada',
    'carne-porco': 'Carne de Porco Lombo',
    'patinho-moido': 'Patinho Moído',
    'peixe': 'Peixe',
    'salada-alface-tomate': 'Salada de Alface e Tomate',
    'salada-alface': 'Salada de Alface',
    'salada-legumes': 'Salada de Legumes',
    
    // Afternoon Snacks
    'pao-frango-afternoon': 'Pão + Frango',
    'pao-ovo-afternoon': 'Pão + Ovo',
    'pao-queijo-afternoon': 'Pão + Queijo',
    'pao-presunto-queijo-afternoon': 'Pão + Presunto e Queijo',
    'tapioca-queijo-afternoon': 'Tapioca de Queijo',
    'tapioca-frango-afternoon': 'Tapioca de Frango',
    'cuscuz-ovo-afternoon': 'Cuscuz + Ovo',
    'pao-queijo-food-afternoon': 'Pão de Queijo',
    'omelete-afternoon': 'Omelete',
    'maca-afternoon': 'Maçã',
    'banana-afternoon': 'Banana',
    'mamao-afternoon': 'Mamão',
    'cafe-leite-afternoon': 'Café + Leite Desnatado',
    'cafe-afternoon': 'Café',
    'iogurte-afternoon': 'Iogurte',
    
    // Dinner items
    'arroz-dinner': 'Arroz',
    'feijao-preto-dinner': 'Feijão Preto',
    'cuscuz-dinner': 'Cuscuz',
    'macarrao-dinner': 'Macarrão',
    'batata-doce-dinner': 'Batata Doce',
    'mandioca-dinner': 'Mandioca',
    'inhame-dinner': 'Inhame',
    'batata-inglesa-dinner': 'Batata Inglesa',
    'abobora-dinner': 'Abóbora',
    'frango-grelhado-dinner': 'Frango Grelhado',
    'carne-assada-dinner': 'Carne Assada',
    'carne-grelhada-dinner': 'Carne Grelhada',
    'carne-porco-dinner': 'Carne de Porco Lombo',
    'patinho-moido-dinner': 'Patinho Moído',
    'peixe-dinner': 'Peixe',
    'salada-alface-tomate-dinner': 'Salada de Alface e Tomate',
    'salada-alface-dinner': 'Salada de Alface',
    'salada-legumes-dinner': 'Salada de Legumes'
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center">
              <Button 
                variant="ghost" 
                onClick={onBack}
                className="mr-4 hover:bg-white/50"
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  Sua Dieta Personalizada
                </h1>
                <p className="text-gray-600">Plano alimentar completo baseado nas suas preferências</p>
              </div>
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
                <p className="text-2xl font-bold text-blue-800">{totalCalories}</p>
                <p className="text-sm text-blue-600">Calorias/dia</p>
              </CardContent>
            </Card>
            
            <Card className="border-0 shadow-lg bg-gradient-to-br from-green-50 to-emerald-50">
              <CardContent className="p-4 text-center">
                <User className="h-8  w-8 text-green-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-green-800">{userData.weight}kg</p>
                <p className="text-sm text-green-600">Peso atual</p>
              </CardContent>
            </Card>
            
            <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-50 to-pink-50">
              <CardContent className="p-4 text-center">
                <Activity className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <p className="text-lg font-bold text-purple-800 capitalize">{userData.goal.replace('-', ' ')}</p>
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
          <div className="space-y-6 mb-8">
            {meals.map((meal, index) => (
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
                    {meal.foods.map((foodId: string, foodIndex: number) => (
                      <div key={foodIndex} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-gray-700 font-medium">
                          {foodNames[foodId] || foodId}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Button 
              onClick={onRestart}
              variant="outline"
              className="px-8 py-3 border-green-500 text-green-600 hover:bg-green-50"
            >
              Criar Nova Dieta
            </Button>
            
            {onGeneratePlan ? (
              <Button 
                onClick={onGeneratePlan}
                className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
              >
                <CreditCard className="h-4 w-4 mr-2" />
                Escolher Plano e Pagar
              </Button>
            ) : (
              <Button 
                className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
              >
                <Download className="h-4 w-4 mr-2" />
                Baixar Dieta Completa
              </Button>
            )}
          </div>

          {/* Footer Note */}
          <Card className="mt-8 border-0 shadow-lg bg-gradient-to-r from-amber-50 to-orange-50">
            <CardContent className="p-6 text-center">
              <p className="text-amber-800 font-medium mb-2">
                ⚠️ Importante
              </p>
              <p className="text-amber-700 text-sm">
                Esta dieta foi gerada automaticamente baseada nas suas preferências. 
                {onGeneratePlan 
                  ? ' Escolha um plano para receber acompanhamento profissional personalizado.'
                  : ' Consulte sempre um nutricionista para um acompanhamento profissional personalizado.'
                }
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}