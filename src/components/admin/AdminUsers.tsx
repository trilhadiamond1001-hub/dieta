"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Edit, 
  Shield, 
  ShieldOff, 
  UserCheck, 
  UserX, 
  Trash2,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

interface AdminUsersProps {
  onUserSelect: (userId: string) => void;
}

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
  updatedAt: string;
  userPlan?: {
    planActive: boolean;
    plan: {
      name: string;
    };
  };
  diet?: {
    dietActive: boolean;
  };
}

export function AdminUsers({ onUserSelect }: AdminUsersProps) {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setIsLoading(true);
    try {
      // Simular dados para demonstração
      const mockUsers: User[] = [
        {
          id: '1',
          name: 'João Silva',
          email: 'joao@email.com',
          role: 'USER',
          isActive: true,
          updatedAt: '2024-01-15T10:30:00Z',
          userPlan: {
            planActive: true,
            plan: { name: 'Premium' }
          },
          diet: { dietActive: false }
        },
        {
          id: '2',
          name: 'Maria Santos',
          email: 'maria@email.com',
          role: 'USER',
          isActive: true,
          updatedAt: '2024-01-14T15:20:00Z',
          userPlan: {
            planActive: true,
            plan: { name: 'Básico' }
          },
          diet: { dietActive: true }
        },
        {
          id: '3',
          name: 'Admin User',
          email: 'admin@dietafacil.com',
          role: 'ADMIN',
          isActive: true,
          updatedAt: '2024-01-10T09:00:00Z'
        }
      ];
      setUsers(mockUsers);
    } catch (error) {
      console.error('Erro ao buscar usuários:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getPlanBadge = (user: User) => {
    if (!user.userPlan) {
      return <Badge variant="secondary">Sem Plano</Badge>;
    }
    
    return user.userPlan.planActive ? (
      <Badge className="bg-green-500">Ativo</Badge>
    ) : (
      <Badge variant="secondary">Inativo</Badge>
    );
  };

  const getDietBadge = (user: User) => {
    if (!user.userPlan?.planActive) {
      return <Badge variant="secondary">-</Badge>;
    }

    if (!user.diet) {
      return <Badge className="bg-amber-500">Pendente</Badge>;
    }

    return user.diet.dietActive ? (
      <Badge className="bg-green-500">Ativa</Badge>
    ) : (
      <Badge className="bg-amber-500">Pendente</Badge>
    );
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Gestão de Usuários</h1>
        <p className="text-gray-600">Gerencie usuários, planos e permissões</p>
      </div>

      {/* Filtros */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle>Busca</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Buscar por nome ou email..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Tabela de Usuários */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle>
            Usuários ({filteredUsers.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="h-16 bg-gray-200 rounded"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredUsers.map((user) => (
                <div key={user.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4">
                      <div>
                        <h3 className="font-semibold text-gray-900">{user.name}</h3>
                        <p className="text-sm text-gray-600">{user.email}</p>
                      </div>
                      <div className="flex space-x-2">
                        {getPlanBadge(user)}
                        {getDietBadge(user)}
                        <Badge variant={user.role === 'ADMIN' ? 'default' : 'secondary'}>
                          {user.role === 'ADMIN' ? 'Admin' : 'Usuário'}
                        </Badge>
                        <Badge variant={user.isActive ? 'default' : 'destructive'}>
                          {user.isActive ? 'Ativo' : 'Inativo'}
                        </Badge>
                      </div>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">
                      Atualizado em: {formatDate(user.updatedAt)}
                    </p>
                  </div>

                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onUserSelect(user.id)}
                    >
                      <Edit className="h-4 w-4 mr-1" />
                      Editar
                    </Button>
                  </div>
                </div>
              ))}

              {filteredUsers.length === 0 && (
                <div className="text-center py-8">
                  <p className="text-gray-500">Nenhum usuário encontrado</p>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}