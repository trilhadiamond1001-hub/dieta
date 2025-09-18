"use client";

import { useState } from "react";
import { PersonalInfoForm } from "@/components/personal-info-form";
import { FoodSelection } from "@/components/food-selection";
import { DietResult } from "@/components/diet-result";
import { UserData, SelectedFoods } from "@/types";

interface DietConstructorFlowProps {
  user: any;
  setUser: (user: any) => void;
  onComplete: () => void;
}

export function DietConstructorFlow({ user, setUser, onComplete }: DietConstructorFlowProps) {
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
    { id: 'personal-info', title: 'Informações Pessoais' },
    { id: 'breakfast', title: 'Café da Manhã', icon: '☕' },
    { id: 'morning-snack', title: 'Lanche da Manhã', icon: '🍎' },
    { id: 'lunch', title: 'Almoço', icon: '🍽️' },
    { id: 'afternoon-snack', title: 'Lanche da Tarde', icon: '🥪' },
    { id: 'dinner', title: 'Janta', icon: '🍛' },
    { id: 'result', title: 'Sua Dieta' }
  ];

  const handlePersonalInfoSubmit = (data: UserData) => {
    setUserData(data);
    setCurrentStep(1);
  };

  const handleFoodSelection = (mealType: keyof SelectedFoods, foods: string[]) => {
    setSelectedFoods(prev => ({
      ...prev,
      [mealType]: foods
    }));
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleGeneratePlan = () => {
    // Salvar dados e redirecionar para planos
    const constructorData = {
      userData,
      selectedFoods,
      completedAt: new Date().toISOString()
    };
    
    localStorage.setItem('dietQuestionnaire', JSON.stringify(constructorData));
    
    // Atualizar status do usuário
    const updatedUser = {
      ...user,
      diet_status: 'pending_payment'
    };
    
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
    
    onComplete();
  };

  const handleRestart = () => {
    setCurrentStep(0);
    setUserData(null);
    setSelectedFoods({
      breakfast: [],
      morningSnack: [],
      lunch: [],
      afternoonSnack: [],
      dinner: []
    });
  };

  // Etapa 0: Informações Pessoais
  if (currentStep === 0) {
    return (
      <PersonalInfoForm
        onSubmit={handlePersonalInfoSubmit}
        onBack={() => onComplete()}
      />
    );
  }

  // Etapas 1-5: Seleção de Alimentos
  if (currentStep >= 1 && currentStep <= 5) {
    const stepData = steps[currentStep];
    const mealTypes = ['breakfast', 'morningSnack', 'lunch', 'afternoonSnack', 'dinner'];
    const mealType = mealTypes[currentStep - 1] as keyof SelectedFoods;

    // Se é a última etapa de seleção de alimentos (step 5), redirecionar direto para planos
    const handleFinalNext = () => {
      if (currentStep === 5) {
        // Última etapa de seleção - ir direto para planos
        handleGeneratePlan();
      } else {
        handleNext();
      }
    };

    return (
      <FoodSelection
        mealType={mealType}
        title={stepData.title}
        icon={stepData.icon || '🍽️'}
        selectedFoods={selectedFoods[mealType]}
        onFoodSelection={(foods) => handleFoodSelection(mealType, foods)}
        onNext={handleFinalNext}
        onBack={handleBack}
        currentStep={currentStep}
        totalSteps={steps.length}
        stepTitle={stepData.title}
      />
    );
  }

  // Etapa 6: Resultado (não deve chegar aqui mais, mas mantendo como fallback)
  if (currentStep === 6 && userData) {
    return (
      <DietResult
        userData={userData}
        selectedFoods={selectedFoods}
        onBack={handleBack}
        onRestart={handleRestart}
        onGeneratePlan={handleGeneratePlan}
      />
    );
  }

  return null;
}