"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  CreditCard, 
  Shield, 
  Clock, 
  TrendingUp,
  UserPlus,
  Settings,
  MessageCircle
} from "lucide-react";

interface AdminDashboardProps {
  onNavigate: (page: string) => void;
}

interface Metrics {
  totalUsers: number;
  activePlans: number;
  totalAdmins: number;
  pendingDiets: number;
}

interface RecentUser {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  role: string;
}

export function AdminDashboard({ onNavigate }: AdminDashboardProps) {
  const [metrics, setMetrics] = useState<Metrics>({
    totalUsers: 0,
    activePlans: 0,
    totalAdmins: 0,
    pendingDiets: 0
  });
  const [recentUsers, setRecentUsers] = useState<RecentUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchMetrics();
  }, []);

  const fetchMetrics = async () => {
    try {
      // Simular dados para demonstração
      setMetrics({
        totalUsers: 150,
        activePlans: 89,
        totalAdmins: 3,
        pendingDiets: 12
      });

      setRecentUsers([
        {
          id: '1',
          name: 'João Silva',
          email: 'joao@email.com',
          createdAt: '2024-01-15',
          role: 'USER'
        },
        {
          id: '2',
          name: 'Maria Santos',
          email: 'maria@email.com',
          createdAt: '2024-01-14',
          role: 'USER'
        }
      ]);
    } catch (error) {
      console.error('Erro ao buscar métricas:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-16 bg-gray-200 rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Visão geral do sistema Dieta Fácil</p>
      </div>

      {/* Métricas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-indigo-50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-600">Total de Usuários</p>
                <p className="text-3xl font-bold text-blue-900">{metrics.totalUsers}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-green-50 to-emerald-50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-600">Planos Ativos</p>
                <p className="text-3xl font-bold text-green-900">{metrics.activePlans}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-full">
                <CreditCard className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-50 to-pink-50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-600">Administradores</p>
                <p className="text-3xl font-bold text-purple-900">{metrics.totalAdmins}</p>
              </div>
              <div className="bg-purple-100 p-3 rounded-full">
                <Shield className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-amber-50 to-orange-50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-amber-600">Dietas Pendentes</p>
                <p className="text-3xl font-bold text-amber-900">{metrics.pendingDiets}</p>
              </div>
              <div className="bg-amber-100 p-3 rounded-full">
                <Clock className="h-6 w-6 text-amber-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Últimos Cadastros */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <UserPlus className="h-5 w-5 text-blue-600" />
              <span>Últimos Cadastros</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentUsers.map((user) => (
                <div key={user.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{user.name}</p>
                    <p className="text-sm text-gray-600">{user.email}</p>
                  </div>
                  <div className="text-right">
                    <Badge variant={user.role === 'ADMIN' ? 'default' : 'secondary'}>
                      {user.role === 'ADMIN' ? 'Admin' : 'Usuário'}
                    </Badge>
                    <p className="text-xs text-gray-500 mt-1">
                      {formatDate(user.createdAt)}
                    </p>
                  </div>
                </div>
              ))}
              {recentUsers.length === 0 && (
                <p className="text-gray-500 text-center py-4">
                  Nenhum cadastro recente
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Ações Rápidas */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-green-600" />
              <span>Ações Rápidas</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Button
                onClick={() => onNavigate('users')}
                className="w-full justify-start bg-blue-500 hover:bg-blue-600 text-white"
              >
                <Users className="h-4 w-4 mr-2" />
                Ver Usuários
              </Button>
              
              <Button
                onClick={() => onNavigate('plans')}
                className="w-full justify-start bg-green-500 hover:bg-green-600 text-white"
              >
                <CreditCard className="h-4 w-4 mr-2" />
                Criar/Editar Planos
              </Button>
              
              <Button
                onClick={() => onNavigate('settings')}
                className="w-full justify-start bg-purple-500 hover:bg-purple-600 text-white"
              >
                <Settings className="h-4 w-4 mr-2" />
                Configurações
              </Button>
              
              <Button
                variant="outline"
                className="w-full justify-start border-green-500 text-green-600 hover:bg-green-50"
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                Configurar WhatsApp
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Alertas */}
      {metrics.pendingDiets > 0 && (
        <Card className="border-0 shadow-lg bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-amber-500">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <Clock className="h-6 w-6 text-amber-600" />
              <div>
                <h3 className="font-semibold text-amber-800">
                  Atenção: {metrics.pendingDiets} dieta(s) pendente(s)
                </h3>
                <p className="text-amber-700 text-sm">
                  Existem usuários com plano ativo aguardando a criação de suas dietas.
                </p>
              </div>
              <Button
                onClick={() => onNavigate('users')}
                className="bg-amber-500 hover:bg-amber-600 text-white"
              >
                Ver Pendências
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}