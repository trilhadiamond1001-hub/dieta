"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Utensils, Heart, Target, Clock, CheckCircle } from "lucide-react";
import { PersonalInfoForm } from "@/components/personal-info-form";
import { FoodSelection } from "@/components/food-selection";
import { DietResult } from "@/components/diet-result";

export type UserData = {
  weight: number;
  height: number;
  age: number;
  goal: string;
  activityLevel: string;
  mealTimes: string;
  gender: string;
};

export type SelectedFoods = {
  breakfast: string[];
  morningSnack: string[];
  lunch: string[];
  afternoonSnack: string[];
  dinner: string[];
};

export default function Home() {
  const [currentStep, setCurrentStep] = useState(0);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [selectedFoods, setSelectedFoods] = useState<SelectedFoods>({
    breakfast: [],
    morningSnack: [],
    lunch: [],
    afternoonSnack: [],
    dinner: []
  });

  const steps = [
    "Informações Pessoais",
    "Café da Manhã", 
    "Lanche da Manhã",
    "Almoço",
    "Lanche da Tarde", 
    "Janta",
    "Sua Dieta"
  ];

  const handleUserDataSubmit = (data: UserData) => {
    console.log("Received user data:", data);
    setUserData(data);
    console.log("Setting current step to 2");
    setCurrentStep(2); // Vai direto para o primeiro passo de seleção de alimentos
  };

  const handleFoodSelection = (mealType: keyof SelectedFoods, foods: string[]) => {
    console.log(`Selecting foods for ${mealType}:`, foods);
    setSelectedFoods(prev => ({
      ...prev,
      [mealType]: foods
    }));
  };

  const nextStep = () => {
    console.log("Next step from:", currentStep);
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    console.log("Previous step from:", currentStep);
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  console.log("Current step:", currentStep);

  if (currentStep === 0) {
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
              Crie sua dieta personalizada em minutos. Escolha seus alimentos favoritos e receba um plano alimentar completo.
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
                <CardTitle className="text-emerald-800">Eficiente</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-center">
                  Resultados rápidos com alimentos que você gosta
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader className="text-center">
                <div className="bg-green-100 p-3 rounded-full w-fit mx-auto mb-4">
                  <Clock className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle className="text-green-800">Prática</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-center">
                  Criada em poucos minutos, sem complicações
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="max-w-2xl mx-auto border-0 shadow-xl bg-white/90 backdrop-blur-sm">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl text-gray-800">Como funciona?</CardTitle>
              <CardDescription>
                Siga estes passos simples para criar sua dieta personalizada
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-4">
                <Badge variant="secondary" className="bg-green-100 text-green-800 px-3 py-1">1</Badge>
                <p className="text-gray-700">Preencha suas informações pessoais</p>
              </div>
              <div className="flex items-center space-x-4">
                <Badge variant="secondary" className="bg-green-100 text-green-800 px-3 py-1">2</Badge>
                <p className="text-gray-700">Escolha pelo menos 3 alimentos para cada refeição</p>
              </div>
              <div className="flex items-center space-x-4">
                <Badge variant="secondary" className="bg-green-100 text-green-800 px-3 py-1">3</Badge>
                <p className="text-gray-700">Receba sua dieta personalizada completa</p>
              </div>
              
              <div className="pt-6">
                <Button 
                  onClick={() => setCurrentStep(1)} 
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white py-6 text-lg font-semibold rounded-xl shadow-lg"
                >
                  Começar Agora
                  <CheckCircle className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (currentStep === 1) {
    return (
      <PersonalInfoForm 
        onSubmit={handleUserDataSubmit}
        onBack={() => setCurrentStep(0)}
      />
    );
  }

  if (currentStep >= 2 && currentStep <= 6) {
    const mealTypes = {
      2: { key: 'breakfast' as keyof SelectedFoods, title: 'Café da Manhã', icon: '☕' },
      3: { key: 'morningSnack' as keyof SelectedFoods, title: 'Lanche da Manhã', icon: '🍎' },
      4: { key: 'lunch' as keyof SelectedFoods, title: 'Almoço', icon: '🍽️' },
      5: { key: 'afternoonSnack' as keyof SelectedFoods, title: 'Lanche da Tarde', icon: '🥪' },
      6: { key: 'dinner' as keyof SelectedFoods, title: 'Janta', icon: '🍛' }
    };

    const currentMeal = mealTypes[currentStep as keyof typeof mealTypes];

    return (
      <FoodSelection
        mealType={currentMeal.key}
        title={currentMeal.title}
        icon={currentMeal.icon}
        selectedFoods={selectedFoods[currentMeal.key]}
        onFoodSelection={(foods) => handleFoodSelection(currentMeal.key, foods)}
        onNext={nextStep}
        onBack={prevStep}
        currentStep={currentStep}
        totalSteps={steps.length}
        stepTitle={steps[currentStep - 1]}
      />
    );
  }

  if (currentStep === 7) {
    return (
      <DietResult 
        userData={userData!}
        selectedFoods={selectedFoods}
        onBack={prevStep}
        onRestart={() => {
          setCurrentStep(0);
          setUserData(null);
          setSelectedFoods({
            breakfast: [],
            morningSnack: [],
            lunch: [],
            afternoonSnack: [],
            dinner: []
          });
        }}
      />
    );
  }

  return null;
}