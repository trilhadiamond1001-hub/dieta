"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Menu, X, User, Utensils, LogOut, Home, Settings, CreditCard, HelpCircle, FileText, MessageCircle } from "lucide-react";
import { DietBuilderPage } from "@/components/diet-builder-page";
import { MyDietPage } from "@/components/my-diet-page";
import { PlansPage } from "@/components/plans-page";
import { DietConstructorFlow } from "@/components/diet-constructor-flow";

export default function Dashboard() {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [user, setUser] = useState<any>(null);
  const [showConstructorFlow, setShowConstructorFlow] = useState(false);

  useEffect(() => {
    console.log('Dashboard carregando...');
    // Verificar se usuário está logado
    const userData = localStorage.getItem('user');
    if (userData) {
      const parsedUser = JSON.parse(userData);
      // Verificar se token é válido (simulação)
      if (parsedUser.token && parsedUser.isLoggedIn) {
        console.log('Usuário logado encontrado:', parsedUser);
        setUser(parsedUser);
        
        // Verificar se é primeira vez (não preencheu construtor)
        const hasFilledConstructor = localStorage.getItem('dietQuestionnaire');
        if (!hasFilledConstructor && parsedUser.diet_status === 'pending_payment') {
          console.log('Primeira vez - mostrando construtor');
          // Primeira vez - mostrar fluxo de construção
          setShowConstructorFlow(true);
        }
      } else {
        console.log('Token inválido, redirecionando para login');
        // Token inválido, redirecionar para login
        localStorage.removeItem('user');
        router.push('/auth');
      }
    } else {
      console.log('Usuário não logado, redirecionando para login');
      router.push('/auth');
    }
  }, [router]);

  const handleLogout = () => {
    console.log('Fazendo logout...');
    localStorage.removeItem('user');
    router.push('/');
  };

  const handleConstructorComplete = () => {
    setShowConstructorFlow(false);
    setCurrentPage('plans');
  };

  const menuItems = [
    { 
      id: 'home', 
      label: 'Início', 
      description: 'Construtor de dieta',
      icon: <Home className="h-5 w-5" />,
      hasIndicator: false
    },
    { 
      id: 'my-diet', 
      label: 'Minha Dieta', 
      description: 'Visualize sua dieta',
      icon: <Utensils className="h-5 w-5" />,
      hasIndicator: user?.diet_status === 'active'
    },
    { 
      id: 'plans', 
      label: 'Planos', 
      description: 'Escolha seu plano',
      icon: <CreditCard className="h-5 w-5" />,
      hasIndicator: false
    },
    { 
      id: 'profile', 
      label: 'Configurações', 
      description: 'Gestão do perfil',
      icon: <Settings className="h-5 w-5" />,
      hasIndicator: false
    }
  ];

  const getStatusMessage = () => {
    if (!user) return '';
    
    switch (user.diet_status) {
      case 'pending_payment':
        return 'Complete o pagamento para liberar sua dieta';
      case 'pending_admin':
        return 'Pagamento confirmado - Dieta sendo preparada';
      case 'active':
        return 'Dieta ativa e disponível';
      default:
        return 'Preencha o construtor de dieta';
    }
  };

  const getStatusColor = () => {
    if (!user) return 'bg-gray-100 text-gray-800';
    
    switch (user.diet_status) {
      case 'pending_payment':
        return 'bg-amber-100 text-amber-800';
      case 'pending_admin':
        return 'bg-blue-100 text-blue-800';
      case 'active':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusBadge = () => {
    if (!user) return null;
    
    switch (user.diet_status) {
      case 'active':
        return (
          <Badge className="bg-green-500 text-white px-3 py-1 text-xs">
            ✓ Dieta Liberada
          </Badge>
        );
      case 'pending_admin':
        return (
          <Badge className="bg-blue-500 text-white px-3 py-1 text-xs">
            ⏳ Em Preparação
          </Badge>
        );
      case 'pending_payment':
        return (
          <Badge className="bg-amber-500 text-white px-3 py-1 text-xs">
            💳 Pagamento Pendente
          </Badge>
        );
      default:
        return (
          <Badge className="bg-gray-500 text-white px-3 py-1 text-xs">
            📝 Preencher Dados
          </Badge>
        );
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      {/* Header - SEMPRE VISÍVEL */}
      <header className="bg-white/90 backdrop-blur-sm shadow-sm border-b border-gray-200 relative z-30">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="hover:bg-green-50"
            >
              <Menu className="h-6 w-6" />
            </Button>
            <h1 className="text-xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Dieta Fácil
            </h1>
          </div>
          
          <div className="flex items-center space-x-2">
            <div className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor()}`}>
              {getStatusMessage()}
            </div>
            <span className="text-gray-700 hidden md:block">Olá, {user.name}</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="hover:bg-red-50 hover:text-red-600"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Sidebar - SEMPRE VISÍVEL */}
      <div className={`fixed inset-y-0 left-0 z-50 w-80 bg-gradient-to-b from-green-600 to-emerald-800 shadow-xl transform transition-transform duration-300 ease-in-out ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        {/* Header da Sidebar */}
        <div className="flex items-center justify-between p-6 border-b border-green-500/30">
          <div className="flex items-center space-x-2">
            <Utensils className="h-6 w-6 text-white" />
            <h2 className="text-lg font-semibold text-white">Dieta Fácil</h2>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSidebarOpen(false)}
            className="hover:bg-green-500/30 text-white"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* User Info */}
        <div className="p-6 text-center border-b border-green-500/30">
          <div className="bg-green-500 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <User className="h-8 w-8 text-white" />
          </div>
          <h3 className="text-white font-semibold text-lg mb-1">
            Olá, {user.name}!
          </h3>
          <p className="text-green-200 text-sm mb-3">{user.email}</p>
          {getStatusBadge()}
        </div>

        {/* Menu Items */}
        <nav className="p-4 flex-1">
          <ul className="space-y-2">
            {menuItems.map((item) => (
              <li key={item.id}>
                <Button
                  variant="ghost"
                  className={`w-full justify-start p-4 h-auto text-left hover:bg-green-500/30 ${
                    (currentPage === item.id || (item.id === 'home' && showConstructorFlow))
                      ? 'bg-green-500/40 text-white' 
                      : 'text-green-100 hover:text-white'
                  }`}
                  onClick={() => {
                    if (item.id === 'home') {
                      // Início = Construtor de Dieta
                      setShowConstructorFlow(true);
                      setCurrentPage('home');
                    } else {
                      setCurrentPage(item.id);
                      setShowConstructorFlow(false);
                    }
                    setSidebarOpen(false);
                  }}
                >
                  <div className="flex items-center justify-between w-full">
                    <div className="flex items-center space-x-3">
                      {item.icon}
                      <div>
                        <div className="font-medium">{item.label}</div>
                        <div className="text-xs opacity-75">{item.description}</div>
                      </div>
                    </div>
                    {item.hasIndicator && (
                      <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                    )}
                  </div>
                </Button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer Buttons */}
        <div className="p-4 space-y-2">
          <Button
            variant="ghost"
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-3"
          >
            <MessageCircle className="h-4 w-4 mr-2" />
            Suporte no WhatsApp
          </Button>
          
          <Button
            variant="ghost"
            onClick={handleLogout}
            className="w-full text-green-200 hover:text-white hover:bg-green-500/30 py-3"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Sair
          </Button>
        </div>
      </div>

      {/* Overlay - SEMPRE DISPONÍVEL */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="relative">
        {/* Construtor Flow - COM HEADER E SIDEBAR DISPONÍVEIS */}
        {showConstructorFlow && (
          <div className="pt-0">
            <DietConstructorFlow 
              user={user} 
              setUser={setUser}
              onComplete={handleConstructorComplete}
            />
          </div>
        )}

        {/* Outras páginas - COM HEADER E SIDEBAR DISPONÍVEIS */}
        {!showConstructorFlow && (
          <div className="p-4">
            {currentPage === 'dashboard' && (
              <div className="max-w-4xl mx-auto">
                <div className="mb-8">
                  <h1 className="text-3xl font-bold text-gray-800 mb-2">
                    Bem-vindo, {user.name}!
                  </h1>
                  <p className="text-gray-600">
                    Sua área exclusiva para criar e acompanhar sua dieta personalizada.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <FileText className="h-6 w-6 text-blue-600" />
                        <span>Construtor de Dieta</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 mb-4">
                        Preencha suas preferências e objetivos para criar sua dieta personalizada.
                      </p>
                      <Button
                        onClick={() => setShowConstructorFlow(true)}
                        className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white"
                      >
                        Abrir Construtor
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Utensils className="h-6 w-6 text-green-600" />
                        <span>Minha Dieta</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 mb-4">
                        {user.diet_status === 'active' 
                          ? 'Sua dieta personalizada está pronta!'
                          : 'Acompanhe o status da sua dieta.'
                        }
                      </p>
                      <Button
                        onClick={() => setCurrentPage('my-diet')}
                        className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
                      >
                        Ver Minha Dieta
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <CreditCard className="h-6 w-6 text-purple-600" />
                        <span>Planos</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 mb-4">
                        {user.payment_status === 'paid' 
                          ? 'Seu plano está ativo.'
                          : 'Escolha seu plano para liberar sua dieta.'
                        }
                      </p>
                      <Button
                        onClick={() => setCurrentPage('plans')}
                        variant={user.payment_status === 'paid' ? 'outline' : 'default'}
                        className={user.payment_status === 'paid' 
                          ? '' 
                          : 'bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white'
                        }
                      >
                        {user.payment_status === 'paid' ? 'Ver Plano' : 'Escolher Plano'}
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {currentPage === 'my-diet' && <MyDietPage user={user} />}
            {currentPage === 'plans' && <PlansPage user={user} setUser={setUser} />}
            
            {/* Páginas placeholder */}
            {currentPage === 'support' && (
              <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-800 mb-4">Suporte</h1>
                <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
                  <CardContent className="p-8 text-center">
                    <p className="text-gray-600">Em breve: Central de ajuda e suporte ao cliente.</p>
                  </CardContent>
                </Card>
              </div>
            )}
            
            {currentPage === 'profile' && (
              <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-800 mb-4">Configurações</h1>
                <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
                  <CardContent className="p-8 text-center">
                    <p className="text-gray-600">Em breve: Configurações de perfil e preferências.</p>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}