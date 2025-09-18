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
  Settings
} from "lucide-react";

interface User {
  id: string;
  name: string;
  email: string;
  plan: string;
  dietStatus: 'pending' | 'ready';
  createdAt: string;
}

interface Diet {
  id: string;
  userId: string;
  userName: string;
  meals: {
    breakfast: string[];
    morningSnack: string[];
    lunch: string[];
    afternoonSnack: string[];
    dinner: string[];
  };
  calories: number;
  status: 'pending' | 'ready';
  createdAt: string;
}

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [users, setUsers] = useState<User[]>([]);
  const [diets, setDiets] = useState<Diet[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [dietForm, setDietForm] = useState({
    breakfast: "",
    morningSnack: "",
    lunch: "",
    afternoonSnack: "",
    dinner: "",
    calories: ""
  });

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
        dietStatus: 'pending',
        createdAt: '2024-01-15'
      },
      {
        id: '2',
        name: 'Maria Santos',
        email: 'maria@email.com',
        plan: 'basic',
        dietStatus: 'ready',
        createdAt: '2024-01-14'
      },
      {
        id: '3',
        name: 'Pedro Costa',
        email: 'pedro@email.com',
        plan: 'pro',
        dietStatus: 'pending',
        createdAt: '2024-01-13'
      }
    ];

    // Simular dietas existentes
    const mockDiets: Diet[] = [
      {
        id: '1',
        userId: '2',
        userName: 'Maria Santos',
        meals: {
          breakfast: ['Aveia', 'Banana', 'Mel'],
          morningSnack: ['Pão integral', 'Queijo branco'],
          lunch: ['Arroz', 'Feijão', 'Frango grelhado', 'Salada'],
          afternoonSnack: ['Iogurte', 'Granola'],
          dinner: ['Batata doce', 'Peixe', 'Legumes']
        },
        calories: 1800,
        status: 'ready',
        createdAt: '2024-01-14'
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

  const handleCreateDiet = () => {
    if (!selectedUser) return;

    const newDiet: Diet = {
      id: Date.now().toString(),
      userId: selectedUser.id,
      userName: selectedUser.name,
      meals: {
        breakfast: dietForm.breakfast.split(',').map(item => item.trim()),
        morningSnack: dietForm.morningSnack.split(',').map(item => item.trim()),
        lunch: dietForm.lunch.split(',').map(item => item.trim()),
        afternoonSnack: dietForm.afternoonSnack.split(',').map(item => item.trim()),
        dinner: dietForm.dinner.split(',').map(item => item.trim())
      },
      calories: Number(dietForm.calories),
      status: 'ready',
      createdAt: new Date().toISOString().split('T')[0]
    };

    setDiets([...diets, newDiet]);
    
    // Atualizar status do usuário
    setUsers(users.map(user => 
      user.id === selectedUser.id 
        ? { ...user, dietStatus: 'ready' }
        : user
    ));

    // Limpar formulário
    setDietForm({
      breakfast: "",
      morningSnack: "",
      lunch: "",
      afternoonSnack: "",
      dinner: "",
      calories: ""
    });
    setSelectedUser(null);

    alert('Dieta criada com sucesso!');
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
        <Tabs defaultValue="users" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="users" className="flex items-center space-x-2">
              <Users className="h-4 w-4" />
              <span>Usuários</span>
            </TabsTrigger>
            <TabsTrigger value="diets" className="flex items-center space-x-2">
              <Utensils className="h-4 w-4" />
              <span>Dietas</span>
            </TabsTrigger>
            <TabsTrigger value="create" className="flex items-center space-x-2">
              <Plus className="h-4 w-4" />
              <span>Criar Dieta</span>
            </TabsTrigger>
          </TabsList>

          {/* Aba Usuários */}
          <TabsContent value="users">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="h-5 w-5" />
                  <span>Usuários Cadastrados</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {users.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <h3 className="font-semibold text-gray-800">{user.name}</h3>
                        <p className="text-sm text-gray-600">{user.email}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <Badge variant="outline">{user.plan}</Badge>
                          <Badge 
                            variant={user.dietStatus === 'ready' ? 'default' : 'secondary'}
                            className={user.dietStatus === 'ready' ? 'bg-green-500' : 'bg-amber-500'}
                          >
                            {user.dietStatus === 'ready' ? 'Dieta Liberada' : 'Aguardando Dieta'}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedUser(user)}
                        >
                          <Edit className="h-4 w-4" />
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
                        </div>
                        <Badge className="bg-green-500">Liberada</Badge>
                      </div>
                      <div className="grid md:grid-cols-5 gap-2 text-sm">
                        <div>
                          <strong>Café:</strong> {diet.meals.breakfast.join(', ')}
                        </div>
                        <div>
                          <strong>Lanche AM:</strong> {diet.meals.morningSnack.join(', ')}
                        </div>
                        <div>
                          <strong>Almoço:</strong> {diet.meals.lunch.join(', ')}
                        </div>
                        <div>
                          <strong>Lanche PM:</strong> {diet.meals.afternoonSnack.join(', ')}
                        </div>
                        <div>
                          <strong>Janta:</strong> {diet.meals.dinner.join(', ')}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Aba Criar Dieta */}
          <TabsContent value="create">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Seleção de Usuário */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>Selecionar Usuário</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {users.filter(user => user.dietStatus === 'pending').map((user) => (
                      <div
                        key={user.id}
                        className={`p-3 rounded-lg cursor-pointer transition-colors ${
                          selectedUser?.id === user.id
                            ? 'bg-blue-100 border-2 border-blue-500'
                            : 'bg-gray-50 hover:bg-gray-100'
                        }`}
                        onClick={() => setSelectedUser(user)}
                      >
                        <h3 className="font-semibold">{user.name}</h3>
                        <p className="text-sm text-gray-600">{user.email}</p>
                        <Badge variant="outline">{user.plan}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Formulário de Dieta */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>Criar Dieta</CardTitle>
                  {selectedUser && (
                    <p className="text-sm text-gray-600">Para: {selectedUser.name}</p>
                  )}
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="breakfast">Café da Manhã</Label>
                      <Textarea
                        id="breakfast"
                        placeholder="Ex: Aveia, Banana, Mel"
                        value={dietForm.breakfast}
                        onChange={(e) => setDietForm(prev => ({ ...prev, breakfast: e.target.value }))}
                      />
                    </div>

                    <div>
                      <Label htmlFor="morningSnack">Lanche da Manhã</Label>
                      <Textarea
                        id="morningSnack"
                        placeholder="Ex: Pão integral, Queijo branco"
                        value={dietForm.morningSnack}
                        onChange={(e) => setDietForm(prev => ({ ...prev, morningSnack: e.target.value }))}
                      />
                    </div>

                    <div>
                      <Label htmlFor="lunch">Almoço</Label>
                      <Textarea
                        id="lunch"
                        placeholder="Ex: Arroz, Feijão, Frango grelhado, Salada"
                        value={dietForm.lunch}
                        onChange={(e) => setDietForm(prev => ({ ...prev, lunch: e.target.value }))}
                      />
                    </div>

                    <div>
                      <Label htmlFor="afternoonSnack">Lanche da Tarde</Label>
                      <Textarea
                        id="afternoonSnack"
                        placeholder="Ex: Iogurte, Granola"
                        value={dietForm.afternoonSnack}
                        onChange={(e) => setDietForm(prev => ({ ...prev, afternoonSnack: e.target.value }))}
                      />
                    </div>

                    <div>
                      <Label htmlFor="dinner">Janta</Label>
                      <Textarea
                        id="dinner"
                        placeholder="Ex: Batata doce, Peixe, Legumes"
                        value={dietForm.dinner}
                        onChange={(e) => setDietForm(prev => ({ ...prev, dinner: e.target.value }))}
                      />
                    </div>

                    <div>
                      <Label htmlFor="calories">Calorias Totais</Label>
                      <Input
                        id="calories"
                        type="number"
                        placeholder="Ex: 1800"
                        value={dietForm.calories}
                        onChange={(e) => setDietForm(prev => ({ ...prev, calories: e.target.value }))}
                      />
                    </div>

                    <Button
                      onClick={handleCreateDiet}
                      disabled={!selectedUser}
                      className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
                    >
                      <Save className="h-4 w-4 mr-2" />
                      Criar e Liberar Dieta
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}