"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Save, 
  MessageCircle, 
  Palette, 
  FileText,
  Settings as SettingsIcon
} from "lucide-react";

interface Settings {
  whatsapp_url?: string;
  whatsapp_text?: string;
  app_name?: string;
  app_logo?: string;
  terms_url?: string;
  privacy_url?: string;
  support_email?: string;
}

export function AdminSettings() {
  const [settings, setSettings] = useState<Settings>({});
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const response = await fetch('/api/admin/settings', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('auth-token')}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setSettings(data.settings);
      }
    } catch (error) {
      console.error('Erro ao buscar configurações:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const response = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('auth-token')}`
        },
        body: JSON.stringify(settings)
      });

      if (response.ok) {
        alert('Configurações salvas com sucesso!');
      }
    } catch (error) {
      console.error('Erro ao salvar configurações:', error);
      alert('Erro ao salvar configurações');
    } finally {
      setIsSaving(false);
    }
  };

  const updateSetting = (key: keyof Settings, value: string) => {
    setSettings(prev => ({ ...prev, [key]: value }));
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Configurações</h1>
        <p className="text-gray-600">Configure as opções do sistema</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Suporte WhatsApp */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MessageCircle className="h-5 w-5 text-green-600" />
              <span>Suporte WhatsApp</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="whatsapp_url">URL do WhatsApp</Label>
              <Input
                id="whatsapp_url"
                type="url"
                value={settings.whatsapp_url || ''}
                onChange={(e) => updateSetting('whatsapp_url', e.target.value)}
                placeholder="https://wa.me/5511999999999"
              />
              <p className="text-xs text-gray-500 mt-1">
                Formato: https://wa.me/SEU_NUMERO
              </p>
            </div>

            <div>
              <Label htmlFor="whatsapp_text">Texto padrão da mensagem</Label>
              <Textarea
                id="whatsapp_text"
                value={settings.whatsapp_text || ''}
                onChange={(e) => updateSetting('whatsapp_text', e.target.value)}
                placeholder="Olá! Preciso de ajuda com minha dieta..."
                rows={3}
              />
              <p className="text-xs text-gray-500 mt-1">
                Texto que aparecerá automaticamente no WhatsApp
              </p>
            </div>

            <div>
              <Label htmlFor="support_email">Email de Suporte</Label>
              <Input
                id="support_email"
                type="email"
                value={settings.support_email || ''}
                onChange={(e) => updateSetting('support_email', e.target.value)}
                placeholder="suporte@dietafacil.com"
              />
            </div>
          </CardContent>
        </Card>

        {/* Branding */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Palette className="h-5 w-5 text-purple-600" />
              <span>Branding</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="app_name">Nome do App</Label>
              <Input
                id="app_name"
                value={settings.app_name || ''}
                onChange={(e) => updateSetting('app_name', e.target.value)}
                placeholder="Dieta Fácil"
              />
            </div>

            <div>
              <Label htmlFor="app_logo">URL do Logo</Label>
              <Input
                id="app_logo"
                type="url"
                value={settings.app_logo || ''}
                onChange={(e) => updateSetting('app_logo', e.target.value)}
                placeholder="https://exemplo.com/logo.png"
              />
              <p className="text-xs text-gray-500 mt-1">
                URL da imagem do logo (opcional)
              </p>
            </div>

            {settings.app_logo && (
              <div>
                <Label>Preview do Logo</Label>
                <div className="mt-2 p-4 border rounded-lg bg-gray-50">
                  <img 
                    src={settings.app_logo} 
                    alt="Logo preview" 
                    className="h-12 object-contain"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Políticas */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5 text-blue-600" />
              <span>Políticas e Termos</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="terms_url">URL dos Termos de Uso</Label>
              <Input
                id="terms_url"
                type="url"
                value={settings.terms_url || ''}
                onChange={(e) => updateSetting('terms_url', e.target.value)}
                placeholder="https://exemplo.com/termos"
              />
            </div>

            <div>
              <Label htmlFor="privacy_url">URL da Política de Privacidade</Label>
              <Input
                id="privacy_url"
                type="url"
                value={settings.privacy_url || ''}
                onChange={(e) => updateSetting('privacy_url', e.target.value)}
                placeholder="https://exemplo.com/privacidade"
              />
            </div>

            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-blue-800 text-sm">
                <strong>Dica:</strong> Essas URLs aparecerão no footer do site e nas páginas de cadastro.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Configurações Gerais */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <SettingsIcon className="h-5 w-5 text-gray-600" />
              <span>Configurações Gerais</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-semibold text-gray-800 mb-2">Status do Sistema</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Banco de dados:</span>
                  <Badge className="bg-green-500">Conectado</Badge>
                </div>
                <div className="flex justify-between">
                  <span>API:</span>
                  <Badge className="bg-green-500">Funcionando</Badge>
                </div>
                <div className="flex justify-between">
                  <span>Autenticação:</span>
                  <Badge className="bg-green-500">Ativa</Badge>
                </div>
              </div>
            </div>

            <div className="p-4 bg-amber-50 rounded-lg">
              <h4 className="font-semibold text-amber-800 mb-2">⚠️ Importante</h4>
              <p className="text-amber-700 text-sm">
                Algumas configurações podem exigir reinicialização do sistema para ter efeito completo.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Botão Salvar */}
      <div className="flex justify-center">
        <Button 
          onClick={handleSave} 
          disabled={isSaving}
          className="px-8 py-3 bg-green-500 hover:bg-green-600 text-white"
        >
          <Save className="h-4 w-4 mr-2" />
          {isSaving ? 'Salvando...' : 'Salvar Configurações'}
        </Button>
      </div>
    </div>
  );
}