"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { FileText, Target, Activity, Clock, DollarSign, Save } from "lucide-react";

interface DietBuilderPageProps {
  user: any;
  setUser: (user: any) => void;
}

export function DietBuilderPage({ user, setUser }: DietBuilderPageProps) {
  const [formData, setFormData] = useState({
    // Dados pessoais
    weight: "",
    height: "",
    age: "",
    gender: "",
    
    // Objetivos
    goal: "",
    activityLevel: "",
    targetWeight: "",
    timeframe: "",
    
    // Preferências alimentares
    restrictions: [] as string[],
    preferences: [] as string[],
    dislikedFoods: "",
    
    // Rotina
    mealsPerDay: "",
    mealTimes: "",
    budget: "",
    
    // Observações
    observations: ""
  });

  const [isSaving, setIsSaving] = useState(false);

  const restrictionOptions = [
    { id: 'gluten', label: 'Sem Glúten' },
    { id: 'lactose', label: 'Sem Lactose' },
    { id: 'vegetarian', label: 'Vegetariano' },
    { id: 'vegan', label: 'Vegano' },
    { id: 'diabetes', label: 'Diabético' },
    { id: 'hypertension', label: 'Hipertensão' },
    { id: 'low-sodium', label: 'Baixo Sódio' },
    { id: 'low-carb', label: 'Low Carb' }
  ];

  const preferenceOptions = [
    { id: 'fruits', label: 'Frutas' },
    { id: 'vegetables', label: 'Vegetais' },
    { id: 'proteins', label: 'Proteínas' },
    { id: 'grains', label: 'Grãos' },
    { id: 'dairy', label: 'Laticínios' },
    { id: 'nuts', label: 'Oleaginosas' },
    { id: 'fish', label: 'Peixes' },
    { id: 'chicken', label: 'Frango' }
  ];

  const handleRestrictionChange = (restrictionId: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      restrictions: checked 
        ? [...prev.restrictions, restrictionId]
        : prev.restrictions.filter(id => id !== restrictionId)
    }));
  };

  const handlePreferenceChange = (preferenceId: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      preferences: checked 
        ? [...prev.preferences, preferenceId]
        : prev.preferences.filter(id => id !== preferenceId)
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    
    // Simular salvamento
    setTimeout(() => {
      // Salvar no localStorage (em produção seria API)
      localStorage.setItem('dietQuestionnaire', JSON.stringify(formData));
      
      setIsSaving(false);
      alert('Construtor de dieta salvo com sucesso!');
    }, 1000);
  };

  const handleGeneratePlan = async () => {
    setIsSaving(true);
    
    // Simular salvamento e redirecionamento
    setTimeout(() => {
      // Salvar respostas
      localStorage.setItem('dietQuestionnaire', JSON.stringify(formData));
      
      // Atualizar status do usuário
      const updatedUser = {
        ...user,
        diet_status: 'pending_payment'
      };
      
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      setIsSaving(false);
      
      // Redirecionar para planos
      window.location.href = '/dashboard?page=plans';
    }, 1000);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Construtor de Dieta</h1>
        <p className="text-gray-600">
          Preencha suas informações para criarmos sua dieta personalizada
        </p>
      </div>

      <div className="space-y-8">
        {/* Dados Pessoais */}
        <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="h-5 w-5 text-blue-600" />
              <span>Dados Pessoais</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-4 gap-4">
              <div>
                <Label htmlFor="weight">Peso (kg)</Label>
                <Input
                  id="weight"
                  type="number"
                  placeholder="70"
                  value={formData.weight}
                  onChange={(e) => setFormData(prev => ({ ...prev, weight: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="height">Altura (cm)</Label>
                <Input
                  id="height"
                  type="number"
                  placeholder="175"
                  value={formData.height}
                  onChange={(e) => setFormData(prev => ({ ...prev, height: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="age">Idade</Label>
                <Input
                  id="age"
                  type="number"
                  placeholder="30"
                  value={formData.age}
                  onChange={(e) => setFormData(prev => ({ ...prev, age: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="gender">Sexo</Label>
                <Select value={formData.gender} onValueChange={(value) => setFormData(prev => ({ ...prev, gender: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="masculino">Masculino</SelectItem>
                    <SelectItem value="feminino">Feminino</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Objetivos */}
        <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Activity className="h-5 w-5 text-green-600" />
              <span>Objetivos</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="goal">Objetivo Principal</Label>
                <Select value={formData.goal} onValueChange={(value) => setFormData(prev => ({ ...prev, goal: value }))}>
                  <SelectTrigger>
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
              <div>
                <Label htmlFor="activityLevel">Nível de Atividade</Label>
                <Select value={formData.activityLevel} onValueChange={(value) => setFormData(prev => ({ ...prev, activityLevel: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sedentario">Sedentário</SelectItem>
                    <SelectItem value="leve">Leve (1-3x/semana)</SelectItem>
                    <SelectItem value="moderado">Moderado (3-5x/semana)</SelectItem>
                    <SelectItem value="intenso">Intenso (6-7x/semana)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="targetWeight">Peso Meta (kg)</Label>
                <Input
                  id="targetWeight"
                  type="number"
                  placeholder="65"
                  value={formData.targetWeight}
                  onChange={(e) => setFormData(prev => ({ ...prev, targetWeight: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="timeframe">Prazo Desejado</Label>
                <Select value={formData.timeframe} onValueChange={(value) => setFormData(prev => ({ ...prev, timeframe: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1-mes">1 mês</SelectItem>
                    <SelectItem value="3-meses">3 meses</SelectItem>
                    <SelectItem value="6-meses">6 meses</SelectItem>
                    <SelectItem value="1-ano">1 ano</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Restrições Alimentares */}
        <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Restrições Alimentares</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-4">
              {restrictionOptions.map((restriction) => (
                <div key={restriction.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={restriction.id}
                    checked={formData.restrictions.includes(restriction.id)}
                    onCheckedChange={(checked) => handleRestrictionChange(restriction.id, checked as boolean)}
                  />
                  <Label htmlFor={restriction.id} className="text-sm">
                    {restriction.label}
                  </Label>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Preferências */}
        <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Preferências Alimentares</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="text-base font-medium">Alimentos Preferidos</Label>
              <div className="grid md:grid-cols-4 gap-4 mt-2">
                {preferenceOptions.map((preference) => (
                  <div key={preference.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={preference.id}
                      checked={formData.preferences.includes(preference.id)}
                      onCheckedChange={(checked) => handlePreferenceChange(preference.id, checked as boolean)}
                    />
                    <Label htmlFor={preference.id} className="text-sm">
                      {preference.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <Label htmlFor="dislikedFoods">Alimentos que não gosta</Label>
              <Textarea
                id="dislikedFoods"
                placeholder="Liste os alimentos que você não gosta ou não quer incluir na dieta"
                value={formData.dislikedFoods}
                onChange={(e) => setFormData(prev => ({ ...prev, dislikedFoods: e.target.value }))}
              />
            </div>
          </CardContent>
        </Card>

        {/* Rotina */}
        <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-purple-600" />
              <span>Rotina Alimentar</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="mealsPerDay">Refeições por dia</Label>
                <Select value={formData.mealsPerDay} onValueChange={(value) => setFormData(prev => ({ ...prev, mealsPerDay: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="3">3 refeições</SelectItem>
                    <SelectItem value="4">4 refeições</SelectItem>
                    <SelectItem value="5">5 refeições</SelectItem>
                    <SelectItem value="6">6 refeições</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="mealTimes">Horários preferidos</Label>
                <Input
                  id="mealTimes"
                  placeholder="Ex: 07:00, 12:00, 19:00"
                  value={formData.mealTimes}
                  onChange={(e) => setFormData(prev => ({ ...prev, mealTimes: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="budget">Orçamento mensal</Label>
                <Select value={formData.budget} onValueChange={(value) => setFormData(prev => ({ ...prev, budget: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ate-200">Até R$ 200</SelectItem>
                    <SelectItem value="200-400">R$ 200 - R$ 400</SelectItem>
                    <SelectItem value="400-600">R$ 400 - R$ 600</SelectItem>
                    <SelectItem value="acima-600">Acima de R$ 600</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Observações */}
        <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Observações Adicionais</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="Conte-nos mais sobre suas necessidades, rotina, medicamentos, ou qualquer informação que considere importante para sua dieta..."
              value={formData.observations}
              onChange={(e) => setFormData(prev => ({ ...prev, observations: e.target.value }))}
              rows={4}
            />
          </CardContent>
        </Card>

        {/* Botões de Ação */}
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <Button
            onClick={handleSave}
            disabled={isSaving}
            variant="outline"
            className="px-8 py-3"
          >
            {isSaving ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-600 mr-2"></div>
                Salvando...
              </>
            ) : (
              <>
                <Save className="h-4 w-4 mr-2" />
                Salvar Rascunho
              </>
            )}
          </Button>
          
          <Button
            onClick={handleGeneratePlan}
            disabled={isSaving}
            className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
          >
            {isSaving ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Processando...
              </>
            ) : (
              <>
                <DollarSign className="h-4 w-4 mr-2" />
                Gerar Plano
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}