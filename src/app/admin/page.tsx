"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { 
  Shield, 
  Users, 
  Utensils, 
  Plus, 
  Edit, 
  Trash2, 
  Save,
  Eye,
  LogOut,
  Settings,
  Search,
  FileText,
  Clock,
  CheckCircle,
  AlertCircle
} from "lucide-react";

interface User {
  id: string;
  name: string;
  email: string;
  plan: string;
  payment_status: 'unpaid' | 'paid';
  diet_status: 'pending_payment' | 'pending_admin' | 'active';
  createdAt: string;
  selected_plan?: string;
}

interface Diet {
  id: string;
  userId: string;
  userName: string;
  diet_html: string;
  diet_online_url?: string;
  is_active: boolean;
  calories: number;
  created_at: string;
  updated_at: string;
  updated_by: string;
}

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [users, setUsers] = useState<User[]>([]);
  const [diets, setDiets] = useState<Diet[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [selectedUserQuestionnaire, setSelectedUserQuestionnaire] = useState<any>(null);
  const [currentTab, setCurrentTab] = useState('users');
  const [searchTerm, setSearchTerm] = useState('');
  const [dietForm, setDietForm] = useState({
    diet_html: "",
    diet_online_url: "",
    is_active: false,
    calories: ""
  });
  const [isSaving, setIsSaving] = useState(false);

  // Senha do admin (em produção, isso seria mais seguro)
  const ADMIN_PASSWORD = "admin123";

  useEffect(() => {
    // Verificar se admin está logado
    const adminAuth = localStorage.getItem('adminAuth');
    if (adminAuth === 'true') {
      setIsAuthenticated(true);
      loadData();
    }
  }, []);

  const loadData = () => {
    // Simular dados de usuários
    const mockUsers: User[] = [
      {
        id: '1',
        name: 'João Silva',
        email: 'joao@email.com',
        plan: 'premium',
        payment_status: 'paid',
        diet_status: 'pending_admin',
        createdAt: '2024-01-15',
        selected_plan: 'premium'
      },
      {
        id: '2',
        name: 'Maria Santos',
        email: 'maria@email.com',
        plan: 'basic',
        payment_status: 'paid',
        diet_status: 'active',
        createdAt: '2024-01-14',
        selected_plan: 'basic'
      },
      {
        id: '3',
        name: 'Pedro Costa',
        email: 'pedro@email.com',
        plan: 'pro',
        payment_status: 'unpaid',
        diet_status: 'pending_payment',
        createdAt: '2024-01-13'
      }
    ];

    // Simular dietas existentes
    const mockDiets: Diet[] = [
      {
        id: '1',
        userId: '2',
        userName: 'Maria Santos',
        diet_html: `
          <h2>Dieta Personalizada - Maria Santos</h2>
          <p><strong>Objetivo:</strong> Emagrecimento saudável</p>
          <p><strong>Calorias diárias:</strong> 1600 kcal</p>
          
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
            <li>120g de arroz integral</li>
            <li>80g de feijão preto</li>
            <li>100g de frango grelhado</li>
            <li>Salada verde à vontade</li>
          </ul>
          
          <h3>🥪 Lanche da Tarde (16:00)</h3>
          <ul>
            <li>1 iogurte natural</li>
            <li>2 colheres de sopa de granola</li>
          </ul>
          
          <h3>🍛 Janta (19:30)</h3>
          <ul>
            <li>120g de batata doce</li>
            <li>100g de peixe assado</li>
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
        diet_online_url: 'https://exemplo.com/dieta-maria',
        is_active: true,
        calories: 1600,
        created_at: '2024-01-14',
        updated_at: '2024-01-14',
        updated_by: 'admin'
      }
    ];

    setUsers(mockUsers);
    setDiets(mockDiets);
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPassword === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      localStorage.setItem('adminAuth', 'true');
      loadData();
    } else {
      alert('Senha incorreta!');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('adminAuth');
    setAdminPassword("");
  };

  const handleUserSelect = (user: User) => {
    setSelectedUser(user);
    setCurrentTab('user-detail');
    
    // Carregar questionário do usuário
    const questionnaire = localStorage.getItem('dietQuestionnaire');
    if (questionnaire) {
      setSelectedUserQuestionnaire(JSON.parse(questionnaire));
    }
    
    // Carregar dieta existente se houver
    const existingDiet = diets.find(d => d.userId === user.id);
    if (existingDiet) {
      setDietForm({
        diet_html: existingDiet.diet_html,
        diet_online_url: existingDiet.diet_online_url || "",
        is_active: existingDiet.is_active,
        calories: existingDiet.calories.toString()
      });
    } else {
      setDietForm({
        diet_html: "",
        diet_online_url: "",
        is_active: false,
        calories: ""
      });
    }
  };

  const handleSaveDiet = async () => {
    if (!selectedUser) return;
    
    setIsSaving(true);
    
    // Simular salvamento
    setTimeout(() => {
      const newDiet: Diet = {
        id: Date.now().toString(),
        userId: selectedUser.id,
        userName: selectedUser.name,
        diet_html: dietForm.diet_html,
        diet_online_url: dietForm.diet_online_url,
        is_active: dietForm.is_active,
        calories: Number(dietForm.calories) || 0,
        created_at: new Date().toISOString().split('T')[0],
        updated_at: new Date().toISOString().split('T')[0],
        updated_by: 'admin'
      };

      // Atualizar ou adicionar dieta
      const existingDietIndex = diets.findIndex(d => d.userId === selectedUser.id);
      if (existingDietIndex >= 0) {
        const updatedDiets = [...diets];
        updatedDiets[existingDietIndex] = { ...newDiet, id: diets[existingDietIndex].id };
        setDiets(updatedDiets);
      } else {
        setDiets([...diets, newDiet]);
      }
      
      // Atualizar status do usuário com tipagem correta
      const updatedUsers = users.map(user => 
        user.id === selectedUser.id 
          ? { 
              ...user, 
              diet_status: (dietForm.is_active ? 'active' : 'pending_admin') as 'pending_payment' | 'pending_admin' | 'active'
            }
          : user
      );
      setUsers(updatedUsers);

      // Atualizar localStorage do usuário se for o usuário logado
      const currentUser = localStorage.getItem('user');
      if (currentUser) {
        const userData = JSON.parse(currentUser);
        if (userData.id === selectedUser.id) {
          const updatedUserData = {
            ...userData,
            diet_status: dietForm.is_active ? 'active' : 'pending_admin'
          };
          localStorage.setItem('user', JSON.stringify(updatedUserData));
        }
      }

      setIsSaving(false);
      alert(`Dieta ${dietForm.is_active ? 'ativada' : 'salva'} com sucesso!`);
    }, 1000);
  };

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending_payment':
        return <Badge className="bg-amber-500">Aguardando Pagamento</Badge>;
      case 'pending_admin':
        return <Badge className="bg-blue-500">Aguardando Dieta</Badge>;
      case 'active':
        return <Badge className="bg-green-500">Dieta Ativa</Badge>;
      default:
        return <Badge variant="secondary">Indefinido</Badge>;
    }
  };

  const getPaymentBadge = (status: string) => {
    return status === 'paid' 
      ? <Badge className="bg-green-500">Pago</Badge>
      : <Badge className="bg-red-500">Pendente</Badge>;
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 flex items-center justify-center p-4">
        <Card className="w-full max-w-md border-0 shadow-xl bg-white/90 backdrop-blur-sm">
          <CardHeader className="text-center">
            <div className="bg-gradient-to-r from-slate-600 to-gray-700 p-3 rounded-full w-fit mx-auto mb-4">
              <Shield className="h-8 w-8 text-white" />
            </div>
            <CardTitle className="text-2xl text-gray-800">Painel Administrativo</CardTitle>
            <p className="text-gray-600">Digite a senha para acessar</p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="password">Senha do Administrador</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Digite a senha"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  className="border-gray-200 focus:border-slate-500 focus:ring-slate-500"
                  required
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-slate-600 to-gray-700 hover:from-slate-700 hover:to-gray-800 text-white"
              >
                Entrar
              </Button>
            </form>
            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <p className="text-blue-800 text-sm">
                <strong>Senha de teste:</strong> admin123
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm shadow-sm border-b border-gray-200">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-slate-600 to-gray-700 p-2 rounded-lg">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">Painel Administrativo</h1>
              <p className="text-sm text-gray-600">Dieta Fácil</p>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={handleLogout}
            className="hover:bg-red-50 hover:text-red-600 hover:border-red-200"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Sair
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <Tabs value={currentTab} onValueChange={setCurrentTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="users" className="flex items-center space-x-2">
              <Users className="h-4 w-4" />
              <span>Usuários</span>
            </TabsTrigger>
            <TabsTrigger value="diets" className="flex items-center space-x-2">
              <Utensils className="h-4 w-4" />
              <span>Dietas</span>
            </TabsTrigger>
            <TabsTrigger value="user-detail" className="flex items-center space-x-2" disabled={!selectedUser}>
              <FileText className="h-4 w-4" />
              <span>Detalhe do Usuário</span>
            </TabsTrigger>
          </TabsList>

          {/* Aba Usuários */}
          <TabsContent value="users">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <Users className="h-5 w-5" />
                    <span>Usuários Cadastrados</span>
                  </CardTitle>
                  <div className="flex items-center space-x-2">
                    <Search className="h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Buscar usuários..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-64"
                    />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredUsers.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800">{user.name}</h3>
                        <p className="text-sm text-gray-600">{user.email}</p>
                        <div className="flex items-center space-x-2 mt-2">
                          <Badge variant="outline">{user.selected_plan || 'Sem plano'}</Badge>
                          {getPaymentBadge(user.payment_status)}
                          {getStatusBadge(user.diet_status)}
                        </div>
                        <p className="text-xs text-gray-500 mt-1">Cadastrado em: {user.createdAt}</p>
                      </div>
                      <div className="flex space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleUserSelect(user)}
                        >
                          <Edit className="h-4 w-4 mr-1" />
                          Editar
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Aba Dietas */}
          <TabsContent value="diets">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Utensils className="h-5 w-5" />
                  <span>Dietas Criadas</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {diets.map((diet) => (
                    <div key={diet.id} className="p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-gray-800">{diet.userName}</h3>
                          <p className="text-sm text-gray-600">{diet.calories} kcal/dia</p>
                          <p className="text-xs text-gray-500">Atualizada em: {diet.updated_at}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          {diet.is_active ? (
                            <Badge className="bg-green-500">
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Ativa
                            </Badge>
                          ) : (
                            <Badge className="bg-gray-500">
                              <Clock className="h-3 w-3 mr-1" />
                              Inativa
                            </Badge>
                          )}
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              const user = users.find(u => u.id === diet.userId);
                              if (user) handleUserSelect(user);
                            }}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="text-sm text-gray-600">
                        <div 
                          className="prose prose-sm max-w-none line-clamp-3"
                          dangerouslySetInnerHTML={{ __html: diet.diet_html.substring(0, 200) + '...' }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Aba Detalhe do Usuário */}
          <TabsContent value="user-detail">
            {selectedUser && (
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Informações do Usuário */}
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle>Informações do Usuário</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="font-semibold">Nome</Label>
                      <p className="text-gray-700">{selectedUser.name}</p>
                    </div>
                    <div>
                      <Label className="font-semibold">Email</Label>
                      <p className="text-gray-700">{selectedUser.email}</p>
                    </div>
                    <div>
                      <Label className="font-semibold">Plano Selecionado</Label>
                      <p className="text-gray-700">{selectedUser.selected_plan || 'Nenhum'}</p>
                    </div>
                    <div>
                      <Label className="font-semibold">Status do Pagamento</Label>
                      <div className="mt-1">{getPaymentBadge(selectedUser.payment_status)}</div>
                    </div>
                    <div>
                      <Label className="font-semibold">Status da Dieta</Label>
                      <div className="mt-1">{getStatusBadge(selectedUser.diet_status)}</div>
                    </div>
                    
                    {/* Questionário */}
                    {selectedUserQuestionnaire && (
                      <div className="mt-6">
                        <Label className="font-semibold">Respostas do Construtor</Label>
                        <div className="mt-2 p-3 bg-gray-50 rounded-lg text-sm">
                          <p><strong>Peso:</strong> {selectedUserQuestionnaire.userData?.weight}kg</p>
                          <p><strong>Altura:</strong> {selectedUserQuestionnaire.userData?.height}cm</p>
                          <p><strong>Idade:</strong> {selectedUserQuestionnaire.userData?.age} anos</p>
                          <p><strong>Objetivo:</strong> {selectedUserQuestionnaire.userData?.goal}</p>
                          <p><strong>Atividade:</strong> {selectedUserQuestionnaire.userData?.activityLevel}</p>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Editor de Dieta */}
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle>Editor de Dieta</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="diet_html">Conteúdo da Dieta (HTML)</Label>
                      <Textarea
                        id="diet_html"
                        placeholder="Cole aqui o HTML da dieta..."
                        value={dietForm.diet_html}
                        onChange={(e) => setDietForm(prev => ({ ...prev, diet_html: e.target.value }))}
                        rows={12}
                        className="font-mono text-sm"
                      />
                    </div>

                    <div>
                      <Label htmlFor="diet_online_url">URL da Dieta Online (opcional)</Label>
                      <Input
                        id="diet_online_url"
                        type="url"
                        placeholder="https://exemplo.com/dieta-online"
                        value={dietForm.diet_online_url}
                        onChange={(e) => setDietForm(prev => ({ ...prev, diet_online_url: e.target.value }))}
                      />
                    </div>

                    <div>
                      <Label htmlFor="calories">Calorias Totais</Label>
                      <Input
                        id="calories"
                        type="number"
                        placeholder="1800"
                        value={dietForm.calories}
                        onChange={(e) => setDietForm(prev => ({ ...prev, calories: e.target.value }))}
                      />
                    </div>

                    <div className="flex items-center space-x-2">
                      <Switch
                        id="is_active"
                        checked={dietForm.is_active}
                        onCheckedChange={(checked) => setDietForm(prev => ({ ...prev, is_active: checked }))}
                      />
                      <Label htmlFor="is_active" className="font-semibold">
                        Dieta Ativa (liberar para o usuário)
                      </Label>
                    </div>

                    <Button
                      onClick={handleSaveDiet}
                      disabled={isSaving}
                      className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
                    >
                      {isSaving ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Salvando...
                        </>
                      ) : (
                        <>
                          <Save className="h-4 w-4 mr-2" />
                          {dietForm.is_active ? 'Salvar e Ativar Dieta' : 'Salvar Dieta'}
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}