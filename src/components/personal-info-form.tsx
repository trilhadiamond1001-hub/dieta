"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, User, Target, Activity } from "lucide-react";
import { UserData } from "@/app/page";

interface PersonalInfoFormProps {
  onSubmit: (data: UserData) => void;
  onBack: () => void;
}

export function PersonalInfoForm({ onSubmit, onBack }: PersonalInfoFormProps) {
  const [formData, setFormData] = useState({
    weight: "",
    height: "",
    age: "",
    goal: "",
    activityLevel: "",
    mealTimes: "",
    gender: ""
  });

  const mealTimeOptions = [
    { value: "05:30, 08:30, 12:00, 15:00, 19:00", label: "05:30, 08:30, 12:00, 15:00, 19:00" },
    { value: "06:00, 09:00, 12:00, 15:00, 19:00", label: "06:00, 09:00, 12:00, 15:00, 19:00" },
    { value: "06:30, 09:30, 13:00, 16:00, 20:00", label: "06:30, 09:30, 13:00, 16:00, 20:00" },
    { value: "07:00, 10:00, 12:30, 15:30, 19:30", label: "07:00, 10:00, 12:30, 15:30, 19:30" },
    { value: "07:30, 10:30, 12:00, 15:00, 19:00", label: "07:30, 10:30, 12:00, 15:00, 19:00" },
    { value: "08:00, 11:00, 13:30, 16:30, 20:30", label: "08:00, 11:00, 13:30, 16:30, 20:30" },
    { value: "09:00, 11:00, 13:00, 16:00, 21:00", label: "09:00, 11:00, 13:00, 16:00, 21:00" }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    console.log("Form data:", formData);
    
    // Validação mais específica
    if (!formData.weight) {
      alert("Por favor, preencha o peso");
      return;
    }
    if (!formData.height) {
      alert("Por favor, preencha a altura");
      return;
    }
    if (!formData.age) {
      alert("Por favor, preencha a idade");
      return;
    }
    if (!formData.goal) {
      alert("Por favor, selecione seu objetivo");
      return;
    }
    if (!formData.activityLevel) {
      alert("Por favor, selecione seu nível de atividade");
      return;
    }
    if (!formData.gender) {
      alert("Por favor, selecione seu sexo");
      return;
    }

    const userData: UserData = {
      weight: Number(formData.weight),
      height: Number(formData.height),
      age: Number(formData.age),
      goal: formData.goal,
      activityLevel: formData.activityLevel,
      mealTimes: formData.mealTimes || "06:30, 09:30, 13:00, 16:00, 20:00",
      gender: formData.gender
    };

    console.log("Submitting user data:", userData);
    onSubmit(userData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center mb-8">
            <Button 
              variant="ghost" 
              onClick={onBack}
              className="mr-4 hover:bg-white/50"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Informações Pessoais</h1>
              <p className="text-gray-600">Preencha seus dados para calcular sua dieta personalizada</p>
            </div>
          </div>

          <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm">
            <CardHeader className="text-center">
              <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-3 rounded-full w-fit mx-auto mb-4">
                <User className="h-6 w-6 text-white" />
              </div>
              <CardTitle className="text-2xl text-gray-800">Medidas Corporais</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="weight" className="text-gray-700 font-medium">Peso (kg) *</Label>
                    <Input
                      id="weight"
                      type="number"
                      placeholder="70"
                      value={formData.weight}
                      onChange={(e) => setFormData(prev => ({ ...prev, weight: e.target.value }))}
                      className="border-gray-200 focus:border-green-500 focus:ring-green-500"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="height" className="text-gray-700 font-medium">Altura (cm) *</Label>
                    <Input
                      id="height"
                      type="number"
                      placeholder="175"
                      value={formData.height}
                      onChange={(e) => setFormData(prev => ({ ...prev, height: e.target.value }))}
                      className="border-gray-200 focus:border-green-500 focus:ring-green-500"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="age" className="text-gray-700 font-medium">Idade *</Label>
                    <Input
                      id="age"
                      type="number"
                      placeholder="30"
                      value={formData.age}
                      onChange={(e) => setFormData(prev => ({ ...prev, age: e.target.value }))}
                      className="border-gray-200 focus:border-green-500 focus:ring-green-500"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-2 mb-4">
                    <Target className="h-5 w-5 text-green-600" />
                    <Label className="text-lg font-semibold text-gray-800">Objetivo</Label>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="goal" className="text-gray-700 font-medium">Qual é seu objetivo? *</Label>
                    <Select value={formData.goal} onValueChange={(value) => setFormData(prev => ({ ...prev, goal: value }))}>
                      <SelectTrigger className="border-gray-200 focus:border-green-500 focus:ring-green-500">
                        <SelectValue placeholder="Selecione seu objetivo" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="emagrecimento">Emagrecimento</SelectItem>
                        <SelectItem value="ganho-massa">Ganho de Massa Muscular</SelectItem>
                        <SelectItem value="manutencao">Manutenção do Peso</SelectItem>
                        <SelectItem value="definicao">Definição Muscular</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="activityLevel" className="text-gray-700 font-medium">Nível de Atividade *</Label>
                    <Select value={formData.activityLevel} onValueChange={(value) => setFormData(prev => ({ ...prev, activityLevel: value }))}>
                      <SelectTrigger className="border-gray-200 focus:border-green-500 focus:ring-green-500">
                        <SelectValue placeholder="Selecione seu nível de atividade" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sedentario">Sedentário (pouco ou nenhum exercício)</SelectItem>
                        <SelectItem value="leve">Leve (exercícios leves 1-3 dias por semana)</SelectItem>
                        <SelectItem value="moderado">Moderado (exercícios moderados 3-5 dias por semana)</SelectItem>
                        <SelectItem value="intenso">Intenso (exercícios intensos 6-7 dias por semana)</SelectItem>
                        <SelectItem value="muito-intenso">Muito Intenso (exercícios muito intensos, trabalho físico)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-2 mb-4">
                    <Activity className="h-5 w-5 text-green-600" />
                    <Label className="text-lg font-semibold text-gray-800">Informações Adicionais</Label>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="gender" className="text-gray-700 font-medium">Sexo *</Label>
                    <Select value={formData.gender} onValueChange={(value) => setFormData(prev => ({ ...prev, gender: value }))}>
                      <SelectTrigger className="border-gray-200 focus:border-green-500 focus:ring-green-500">
                        <SelectValue placeholder="Selecione seu sexo" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="masculino">Masculino</SelectItem>
                        <SelectItem value="feminino">Feminino</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="mealTimes" className="text-gray-700 font-medium">Horários para Refeição</Label>
                    <Select 
                      value={formData.mealTimes} 
                      onValueChange={(value) => setFormData(prev => ({ ...prev, mealTimes: value }))}
                    >
                      <SelectTrigger 
                        id="mealTimes"
                        className="border-gray-200 focus:border-green-500 focus:ring-green-500"
                      >
                        <SelectValue placeholder="Selecione os horários das refeições" />
                      </SelectTrigger>
                      <SelectContent>
                        {mealTimeOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <p className="text-sm text-gray-500">Escolha o horário que melhor se adapta à sua rotina</p>
                  </div>
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white py-6 text-lg font-semibold rounded-xl shadow-lg"
                >
                  Continuar para Seleção de Alimentos
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}