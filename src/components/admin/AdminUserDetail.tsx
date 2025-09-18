"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  ArrowLeft, 
  Save, 
  User, 
  CreditCard, 
  FileText, 
  Utensils, 
  History,
  AlertCircle
} from "lucide-react";

interface AdminUserDetailProps {
  userId: string;
  onBack: () => void;
}

interface UserDetail {
  id: string;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
  createdAt: string;
  userPlan?: {
    planActive: boolean;
    plan: {
      id: string;
      name: string;
    };
  };
  questionnaire?: {
    answers: any;
  };
  diet?: {
    dietHtml?: string;
    dietOnlineUrl?: string;
    dietActive: boolean;
    structureJson?: any;
  };
  auditLogs: Array<{
    id: string;
    action: string;
    createdAt: string;
    admin: {
      name: string;
    };
    payload: any;
  }>;
}

export function AdminUserDetail({ userId, onBack }: AdminUserDetailProps) {
  const [user, setUser] = useState<UserDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('dados');

  // Estados dos formulários
  const [userData, setUserData] = useState({
    name: '',
    isActive: true
  });

  const [planData, setPlanData] = useState({
    planActive: false
  });

  const [dietData, setDietData] = useState({
    dietHtml: '',
    dietOnlineUrl: '',
    dietActive: false
  });

  useEffect(() => {
    fetchUser();
  }, [userId]);

  const fetchUser = async () => {
    try {
      const response = await fetch(`/api/admin/users/${userId}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('auth-token')}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
        
        // Inicializar formulários
        setUserData({
          name: data.user.name,
          isActive: data.user.isActive
        });

        setPlanData({
          planActive: data.user.userPlan?.planActive || false
        });

        setDietData({
          dietHtml: data.user.diet?.dietHtml || '',
          dietOnlineUrl: data.user.diet?.dietOnlineUrl || '',
          dietActive: data.user.diet?.dietActive || false
        });
      }
    } catch (error) {
      console.error('Erro ao buscar usuário:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveUser = async () => {
    setIsSaving(true);
    try {
      const response = await fetch(`/api/admin/users/${userId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('auth-token')}`
        },
        body: JSON.stringify(userData)
      });

      if (response.ok) {
        fetchUser();
        alert('Dados do usuário atualizados com sucesso!');
      }
    } catch (error) {
      console.error('Erro ao salvar usuário:', error);
      alert('Erro ao salvar dados do usuário');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSavePlan = async () => {
    setIsSaving(true);
    try {
      const response = await fetch(`/api/admin/users/${userId}/plan`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('auth-token')}`
        },
        body: JSON.stringify({
          planId: user?.userPlan?.plan.id || 'default-plan-id',
          planActive: planData.planActive
        })
      });

      if (response.ok) {
        fetchUser();
        alert('Plano atualizado com sucesso!');
      }
    } catch (error) {
      console.error('Erro ao salvar plano:', error);
      alert('Erro ao salvar plano');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveDiet = async (publish: boolean = false) => {
    setIsSaving(true);
    try {
      const response = await fetch(`/api/admin/users/${userId}/diet`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('auth-token')}`
        },
        body: JSON.stringify({
          ...dietData,
          dietActive: publish
        })
      });

      if (response.ok) {
        fetchUser();
        alert(publish ? 'Dieta publicada com sucesso!' : 'Rascunho salvo com sucesso!');
      }
    } catch (error) {
      console.error('Erro ao salvar dieta:', error);
      alert('Erro ao salvar dieta');
    } finally {
      setIsSaving(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const renderQuestionnaire = () => {
    if (!user?.questionnaire?.answers) {
      return (
        <div className="text-center py-8">
          <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">Usuário ainda não preencheu o questionário</p>
        </div>
      );
    }

    const answers = user.questionnaire.answers;
    
    return (
      <div className="space-y-6">
        {answers.userData && (
          <Card>
            <CardHeader>
              <CardTitle>Dados Pessoais</CardTitle>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>Peso</Label>
                <p className="text-gray-900">{answers.userData.weight} kg</p>
              </div>
              <div>
                <Label>Altura</Label>
                <p className="text-gray-900">{answers.userData.height} cm</p>
              </div>
              <div>
                <Label>Idade</Label>
                <p className="text-gray-900">{answers.userData.age} anos</p>
              </div>
              <div>
                <Label>Sexo</Label>
                <p className="text-gray-900">{answers.userData.gender}</p>
              </div>
              <div>
                <Label>Objetivo</Label>
                <p className="text-gray-900">{answers.userData.goal}</p>
              </div>
              <div>
                <Label>Nível de Atividade</Label>
                <p className="text-gray-900">{answers.userData.activityLevel}</p>
              </div>
            </CardContent>
          </Card>
        )}

        {answers.selectedFoods && (
          <Card>
            <CardHeader>
              <CardTitle>Preferências Alimentares</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                {Object.entries(answers.selectedFoods).map(([meal, foods]) => (
                  <div key={meal}>
                    <Label className="text-base font-semibold">
                      {meal === 'breakfast' && 'Café da Manhã'}
                      {meal === 'morningSnack' && 'Lanche da Manhã'}
                      {meal === 'lunch' && 'Almoço'}
                      {meal === 'afternoonSnack' && 'Lanche da Tarde'}
                      {meal === 'dinner' && 'Janta'}
                    </Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {(foods as string[]).map((food, index) => (
                        <Badge key={index} variant="secondary">
                          {food}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    );
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/3 mb-4"></div>
          <div className="h-64 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">Usuário não encontrado</p>
        <Button onClick={onBack} className="mt-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Voltar
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Voltar
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
          <p className="text-gray-600">{user.email}</p>
        </div>
        <div className="flex space-x-2">
          <Badge variant={user.role === 'ADMIN' ? 'default' : 'secondary'}>
            {user.role === 'ADMIN' ? 'Admin' : 'Usuário'}
          </Badge>
          <Badge variant={user.isActive ? 'default' : 'destructive'}>
            {user.isActive ? 'Ativo' : 'Inativo'}
          </Badge>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="dados" className="flex items-center space-x-2">
            <User className="h-4 w-4" />
            <span>Dados</span>
          </TabsTrigger>
          <TabsTrigger value="plano" className="flex items-center space-x-2">
            <CreditCard className="h-4 w-4" />
            <span>Plano</span>
          </TabsTrigger>
          <TabsTrigger value="questionario" className="flex items-center space-x-2">
            <FileText className="h-4 w-4" />
            <span>Questionário</span>
          </TabsTrigger>
          <TabsTrigger value="dieta" className="flex items-center space-x-2">
            <Utensils className="h-4 w-4" />
            <span>Dieta</span>
          </TabsTrigger>
          <TabsTrigger value="logs" className="flex items-center space-x-2">
            <History className="h-4 w-4" />
            <span>Logs</span>
          </TabsTrigger>
        </TabsList>

        {/* Aba Dados */}
        <TabsContent value="dados">
          <Card>
            <CardHeader>
              <CardTitle>Dados do Usuário</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Nome</Label>
                  <Input
                    id="name"
                    value={userData.name}
                    onChange={(e) => setUserData(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    value={user.email}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Switch
                  id="isActive"
                  checked={userData.isActive}
                  onCheckedChange={(checked) => setUserData(prev => ({ ...prev, isActive: checked }))}
                />
                <Label htmlFor="isActive">Conta ativa</Label>
              </div>

              <div className="flex space-x-2">
                <Button onClick={handleSaveUser} disabled={isSaving}>
                  <Save className="h-4 w-4 mr-2" />
                  {isSaving ? 'Salvando...' : 'Salvar'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Aba Plano */}
        <TabsContent value="plano">
          <Card>
            <CardHeader>
              <CardTitle>Gestão de Plano</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <Switch
                  id="planActive"
                  checked={planData.planActive}
                  onCheckedChange={(checked) => setPlanData(prev => ({ ...prev, planActive: checked }))}
                />
                <Label htmlFor="planActive">Plano ativo</Label>
              </div>

              {user.userPlan && (
                <div>
                  <Label>Plano atual</Label>
                  <p className="text-gray-900">{user.userPlan.plan.name}</p>
                </div>
              )}

              <div className="flex space-x-2">
                <Button onClick={handleSavePlan} disabled={isSaving}>
                  <Save className="h-4 w-4 mr-2" />
                  {isSaving ? 'Salvando...' : 'Salvar'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Aba Questionário */}
        <TabsContent value="questionario">
          <Card>
            <CardHeader>
              <CardTitle>Respostas do Questionário</CardTitle>
            </CardHeader>
            <CardContent>
              {renderQuestionnaire()}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Aba Dieta */}
        <TabsContent value="dieta">
          <Card>
            <CardHeader>
              <CardTitle>Editor de Dieta</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="dietHtml">Conteúdo da Dieta (HTML)</Label>
                <Textarea
                  id="dietHtml"
                  value={dietData.dietHtml}
                  onChange={(e) => setDietData(prev => ({ ...prev, dietHtml: e.target.value }))}
                  rows={12}
                  placeholder="Cole aqui o HTML da dieta..."
                  className="font-mono text-sm"
                />
              </div>

              <div>
                <Label htmlFor="dietOnlineUrl">URL da Dieta Online (opcional)</Label>
                <Input
                  id="dietOnlineUrl"
                  type="url"
                  value={dietData.dietOnlineUrl}
                  onChange={(e) => setDietData(prev => ({ ...prev, dietOnlineUrl: e.target.value }))}
                  placeholder="https://exemplo.com/dieta-online"
                />
              </div>

              <div className="flex items-center space-x-2">
                <Switch
                  id="dietActive"
                  checked={dietData.dietActive}
                  onCheckedChange={(checked) => setDietData(prev => ({ ...prev, dietActive: checked }))}
                />
                <Label htmlFor="dietActive">Dieta ativa (liberar para o usuário)</Label>
              </div>

              <div className="flex space-x-2">
                <Button 
                  onClick={() => handleSaveDiet(false)} 
                  disabled={isSaving}
                  variant="outline"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Salvar Rascunho
                </Button>
                <Button 
                  onClick={() => handleSaveDiet(true)} 
                  disabled={isSaving}
                  className="bg-green-500 hover:bg-green-600"
                >
                  <Utensils className="h-4 w-4 mr-2" />
                  Publicar Dieta
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Aba Logs */}
        <TabsContent value="logs">
          <Card>
            <CardHeader>
              <CardTitle>Histórico de Alterações</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {user.auditLogs.map((log) => (
                  <div key={log.id} className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900">{log.action}</p>
                        <p className="text-sm text-gray-600">
                          Por: {log.admin.name} em {formatDate(log.createdAt)}
                        </p>
                      </div>
                    </div>
                    {log.payload && Object.keys(log.payload).length > 0 && (
                      <pre className="mt-2 text-xs bg-gray-100 p-2 rounded overflow-x-auto">
                        {JSON.stringify(log.payload, null, 2)}
                      </pre>
                    )}
                  </div>
                ))}
                {user.auditLogs.length === 0 && (
                  <p className="text-gray-500 text-center py-4">
                    Nenhum log encontrado
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}