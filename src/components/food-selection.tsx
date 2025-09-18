"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight, Check, CreditCard, Utensils, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { SelectedFoods } from "@/types";

interface FoodSelectionProps {
  mealType: string;
  title: string;
  icon: string;
  selectedFoods: string[];
  onFoodSelection: (foods: string[]) => void;
  onNext: () => void;
  onBack: () => void;
  currentStep: number;
  totalSteps: number;
  stepTitle: string;
}

const foodOptions = {
  breakfast: [
    { id: 'aveia', name: 'Aveia', emoji: '🥣' },
    { id: 'banana', name: 'Banana', emoji: '🍌' },
    { id: 'maca', name: 'Maçã', emoji: '🍎' },
    { id: 'mamao', name: 'Mamão', emoji: '🥭' },
    { id: 'morango', name: 'Morango', emoji: '🍓' },
    { id: 'melancia', name: 'Melancia', emoji: '🍉' },
    { id: 'melao', name: 'Melão', emoji: '🍈' },
    { id: 'abacaxi', name: 'Abacaxi', emoji: '🍍' },
    { id: 'laranja', name: 'Laranja', emoji: '🍊' },
    { id: 'whey-protein', name: 'Whey Protein', emoji: '🥤' },
    { id: 'biscoito-polvilho', name: 'Biscoito de Polvilho', emoji: '🍪' },
    { id: 'biscoito-agua-sal', name: 'Biscoito de Água e Sal', emoji: '🍪' },
    { id: 'biscoito-arroz', name: 'Biscoito de Arroz', emoji: '🍪' }
  ],
  morningSnack: [
    { id: 'pao-frango-morning', name: 'Pão + Frango', emoji: '🥪' },
    { id: 'pao-ovo-morning', name: 'Pão + Ovo', emoji: '🥪' },
    { id: 'pao-queijo-morning', name: 'Pão + Queijo', emoji: '🥪' },
    { id: 'pao-presunto-queijo-morning', name: 'Pão + Presunto e Queijo', emoji: '🥪' },
    { id: 'tapioca-queijo-morning', name: 'Tapioca de Queijo', emoji: '🫓' },
    { id: 'tapioca-frango-morning', name: 'Tapioca de Frango', emoji: '🫓' },
    { id: 'cuscuz-ovo-morning', name: 'Cuscuz + Ovo', emoji: '🌽' },
    { id: 'pao-queijo-food-morning', name: 'Pão de Queijo', emoji: '🧀' },
    { id: 'omelete-morning', name: 'Omelete', emoji: '🍳' },
    { id: 'maca-snack-morning', name: 'Maçã', emoji: '🍎' },
    { id: 'banana-snack-morning', name: 'Banana', emoji: '🍌' },
    { id: 'mamao-snack-morning', name: 'Mamão', emoji: '🥭' },
    { id: 'cafe-leite-morning', name: 'Café + Leite Desnatado', emoji: '☕' },
    { id: 'cafe-morning', name: 'Café', emoji: '☕' },
    { id: 'iogurte-morning', name: 'Iogurte', emoji: '🥛' }
  ],
  lunch: [
    { id: 'arroz', name: 'Arroz', emoji: '🍚' },
    { id: 'feijao-preto', name: 'Feijão Preto', emoji: '🫘' },
    { id: 'cuscuz', name: 'Cuscuz', emoji: '🌽' },
    { id: 'macarrao', name: 'Macarrão', emoji: '🍝' },
    { id: 'batata-doce', name: 'Batata Doce', emoji: '🍠' },
    { id: 'mandioca', name: 'Mandioca', emoji: '🥔' },
    { id: 'inhame', name: 'Inhame', emoji: '🥔' },
    { id: 'batata-inglesa', name: 'Batata Inglesa', emoji: '🥔' },
    { id: 'abobora', name: 'Abóbora', emoji: '🎃' },
    { id: 'frango-grelhado', name: 'Frango Grelhado', emoji: '🍗' },
    { id: 'carne-assada', name: 'Carne Assada', emoji: '🥩' },
    { id: 'carne-grelhada', name: 'Carne Grelhada', emoji: '🥩' },
    { id: 'carne-porco', name: 'Carne de Porco Lombo', emoji: '🥩' },
    { id: 'patinho-moido', name: 'Patinho Moído', emoji: '🥩' },
    { id: 'peixe', name: 'Peixe', emoji: '🐟' },
    { id: 'salada-alface-tomate', name: 'Salada de Alface e Tomate', emoji: '🥗' },
    { id: 'salada-alface', name: 'Salada de Alface', emoji: '🥬' },
    { id: 'salada-legumes', name: 'Salada de Legumes', emoji: '🥗' }
  ],
  afternoonSnack: [
    { id: 'pao-frango-afternoon', name: 'Pão + Frango', emoji: '🥪' },
    { id: 'pao-ovo-afternoon', name: 'Pão + Ovo', emoji: '🥪' },
    { id: 'pao-queijo-afternoon', name: 'Pão + Queijo', emoji: '🥪' },
    { id: 'pao-presunto-queijo-afternoon', name: 'Pão + Presunto e Queijo', emoji: '🥪' },
    { id: 'tapioca-queijo-afternoon', name: 'Tapioca de Queijo', emoji: '🫓' },
    { id: 'tapioca-frango-afternoon', name: 'Tapioca de Frango', emoji: '🫓' },
    { id: 'cuscuz-ovo-afternoon', name: 'Cuscuz + Ovo', emoji: '🌽' },
    { id: 'pao-queijo-food-afternoon', name: 'Pão de Queijo', emoji: '🧀' },
    { id: 'omelete-afternoon', name: 'Omelete', emoji: '🍳' },
    { id: 'maca-afternoon', name: 'Maçã', emoji: '🍎' },
    { id: 'banana-afternoon', name: 'Banana', emoji: '🍌' },
    { id: 'mamao-afternoon', name: 'Mamão', emoji: '🥭' },
    { id: 'cafe-leite-afternoon', name: 'Café + Leite Desnatado', emoji: '☕' },
    { id: 'cafe-afternoon', name: 'Café', emoji: '☕' },
    { id: 'iogurte-afternoon', name: 'Iogurte', emoji: '🥛' }
  ],
  dinner: [
    { id: 'arroz-dinner', name: 'Arroz', emoji: '🍚' },
    { id: 'feijao-preto-dinner', name: 'Feijão Preto', emoji: '🫘' },
    { id: 'cuscuz-dinner', name: 'Cuscuz', emoji: '🌽' },
    { id: 'macarrao-dinner', name: 'Macarrão', emoji: '🍝' },
    { id: 'batata-doce-dinner', name: 'Batata Doce', emoji: '🍠' },
    { id: 'mandioca-dinner', name: 'Mandioca', emoji: '🥔' },
    { id: 'inhame-dinner', name: 'Inhame', emoji: '🥔' },
    { id: 'batata-inglesa-dinner', name: 'Batata Inglesa', emoji: '🥔' },
    { id: 'abobora-dinner', name: 'Abóbora', emoji: '🎃' },
    { id: 'frango-grelhado-dinner', name: 'Frango Grelhado', emoji: '🍗' },
    { id: 'carne-assada-dinner', name: 'Carne Assada', emoji: '🥩' },
    { id: 'carne-grelhada-dinner', name: 'Carne Grelhada', emoji: '🥩' },
    { id: 'carne-porco-dinner', name: 'Carne de Porco Lombo', emoji: '🥩' },
    { id: 'patinho-moido-dinner', name: 'Patinho Moído', emoji: '🥩' },
    { id: 'peixe-dinner', name: 'Peixe', emoji: '🐟' },
    { id: 'salada-alface-tomate-dinner', name: 'Salada de Alface e Tomate', emoji: '🥗' },
    { id: 'salada-alface-dinner', name: 'Salada de Alface', emoji: '🥬' },
    { id: 'salada-legumes-dinner', name: 'Salada de Legumes', emoji: '🥗' }
  ]
};

export function FoodSelection({
  mealType,
  title,
  icon,
  selectedFoods,
  onFoodSelection,
  onNext,
  onBack,
  currentStep,
  totalSteps,
  stepTitle
}: FoodSelectionProps) {
  const foods = foodOptions[mealType as keyof typeof foodOptions] || [];
  const progress = (currentStep / (totalSteps - 1)) * 100;

  const toggleFood = (foodId: string) => {
    if (selectedFoods.includes(foodId)) {
      onFoodSelection(selectedFoods.filter(id => id !== foodId));
    } else {
      onFoodSelection([...selectedFoods, foodId]);
    }
  };

  const canProceed = selectedFoods.length >= 3;
  const isLastStep = currentStep === totalSteps - 1;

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
                <h1 className="text-3xl font-bold text-gray-800 flex items-center">
                  <span className="text-4xl mr-3">{icon}</span>
                  {title}
                </h1>
                <p className="text-gray-600">Monte sua {title.toLowerCase()} selecionando alimentos de cada categoria</p>
              </div>
            </div>
            <Badge variant="secondary" className="bg-green-100 text-green-800 px-4 py-2 text-lg">
              {selectedFoods.length} selecionado(s)
            </Badge>
          </div>

          {/* Progress */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">Progresso</span>
              <span className="text-sm text-gray-500">{currentStep} de {totalSteps - 1}</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Minimum selection notice */}
          <Card className="mb-6 border-0 shadow-lg bg-gradient-to-r from-amber-50 to-orange-50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <p className="text-amber-800 font-medium">
                  Selecione pelo menos 3 alimentos para continuar
                </p>
                {canProceed && (
                  <Badge className="bg-green-500 text-white">
                    <Check className="h-3 w-3 mr-1" />
                    Pronto!
                  </Badge>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Food Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
            {foods.map((food) => {
              const isSelected = selectedFoods.includes(food.id);
              return (
                <Card
                  key={food.id}
                  className={cn(
                    "cursor-pointer transition-all duration-200 border-2 hover:shadow-lg",
                    isSelected 
                      ? "border-green-500 bg-gradient-to-br from-green-50 to-emerald-50 shadow-lg" 
                      : "border-gray-200 bg-white hover:border-green-300"
                  )}
                  onClick={() => toggleFood(food.id)}
                >
                  <CardContent className="p-4 text-center">
                    <div className="text-3xl mb-2">{food.emoji}</div>
                    <p className={cn(
                      "font-medium text-sm",
                      isSelected ? "text-green-800" : "text-gray-700"
                    )}>
                      {food.name}
                    </p>
                    {isSelected && (
                      <div className="mt-2">
                        <Badge className="bg-green-500 text-white text-xs">
                          <Check className="h-3 w-3 mr-1" />
                          Selecionado
                        </Badge>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Navigation */}
          <div className="flex justify-between">
            <Button 
              variant="outline" 
              onClick={onBack}
              className="px-8 py-3 border-gray-300 hover:bg-gray-50"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar
            </Button>
            
            {isLastStep ? (
              <Button 
                onClick={onNext}
                disabled={!canProceed}
                className={cn(
                  "px-12 py-4 text-lg font-bold rounded-xl shadow-xl transform transition-all duration-300",
                  canProceed 
                    ? "bg-gradient-to-r from-purple-600 via-pink-600 to-red-500 hover:from-purple-700 hover:via-pink-700 hover:to-red-600 text-white hover:scale-105 hover:shadow-2xl animate-pulse" 
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                )}
              >
                <Sparkles className="h-5 w-5 mr-2" />
                Montar Minha Dieta
                <Utensils className="h-5 w-5 ml-2" />
              </Button>
            ) : (
              <Button 
                onClick={onNext}
                disabled={!canProceed}
                className={cn(
                  "px-8 py-3",
                  canProceed 
                    ? "bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white" 
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                )}
              >
                Próximo
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}