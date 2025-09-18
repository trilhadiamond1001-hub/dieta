"use client";

import { useState } from "react";
import { PersonalInfoForm } from "@/components/personal-info-form";
import { FoodSelection } from "@/components/food-selection";
import { DietResult } from "@/components/diet-result";
import { PlansPage } from "@/components/plans-page";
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
    { id: 'plans', title: 'Escolher Plano' }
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

  const handleGoToPlans = () => {
    // Salvar dados antes de ir para planos
    const constructorData = {
      userData,
      selectedFoods,
      completedAt: new Date().toISOString()
    };
    
    localStorage.setItem('dietQuestionnaire', JSON.stringify(constructorData));
    
    // Ir para a página de planos (step 6)
    setCurrentStep(6);
  };

  const handlePlansBack = () => {
    // Voltar para a última etapa de seleção de alimentos (Janta - step 5)
    setCurrentStep(5);
  };

  const handleGeneratePlan = () => {
    // Salvar dados e finalizar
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

    // Se é a última etapa de seleção de alimentos (step 5), ir para planos
    const handleFinalNext = () => {
      if (currentStep === 5) {
        // Última etapa de seleção - ir para planos
        handleGoToPlans();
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

  // Etapa 6: Página de Planos
  if (currentStep === 6) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
        <div className="container mx-auto px-4 py-8">
          <PlansPage 
            user={user} 
            setUser={setUser}
            onGoBack={handlePlansBack}
          />
        </div>
      </div>
    );
  }

  return null;
}