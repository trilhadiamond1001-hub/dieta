"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CreditCard, CheckCircle, XCircle, Clock } from "lucide-react";

interface PaymentSimulatorProps {
  user: any;
  selectedPlan: string;
  onPaymentComplete: (status: 'paid' | 'failed') => void;
}

export function PaymentSimulator({ user, selectedPlan, onPaymentComplete }: PaymentSimulatorProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMetho, setPaymentMethod] = useState('');
  const [simulatedResult, setSimulatedResult] = useState<'paid' | 'failed' | null>(null);

  const handleSimulatePayment = async () => {
    setIsProcessing(true);
    
    // Simular tempo de processamento
    setTimeout(async () => {
      try {
        // Simular chamada para webhook
        const webhookData = {
          userId: user.id,
          status: simulatedResult || 'paid',
          planId: selectedPlan,
          amount: getPlanePrice(selectedPlan),
          provider: 'stripe_simulator'
        };

        // Chamar webhook local
        const response = await fetch('/api/webhooks/payment', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(webhookData)
        });

        const result = await response.json();
        console.log('Webhook response:', result);

        // Notificar componente pai
        onPaymentComplete(simulatedResult || 'paid');
        
      } catch (error) {
        console.error('Erro no pagamento simulado:', error);
        onPaymentComplete('failed');
      } finally {
        setIsProcessing(false);
      }
    }, 2000);
  };

  const getPlanePrice = (planId: string) => {
    const prices = {
      'basic': 29.90,
      'premium': 49.90,
      'pro': 79.90
    };
    return prices[planId as keyof typeof prices] || 0;
  };

  return (
    <Card className="border-0 shadow-lg bg-gradient-to-r from-blue-50 to-indigo-50">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <CreditCard className="h-5 w-5 text-blue-600" />
          <span>Simulador de Pagamento</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="p-3 bg-white rounded-lg">
          <p className="text-sm text-gray-600">
            <strong>Usuário:</strong> {user.name}
          </p>
          <p className="text-sm text-gray-600">
            <strong>Plano:</strong> {selectedPlan}
          </p>
          <p className="text-sm text-gray-600">
            <strong>Valor:</strong> R$ {getPlanePrice(selectedPlan).toFixed(2)}
          </p>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">Método de Pagamento</label>
          <Select value={paymentMetho} onValueChange={setPaymentMethod}>
            <SelectTrigger>
              <SelectValue placeholder="Selecione o método" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="credit_card">Cartão de Crédito</SelectItem>
              <SelectItem value="pix">PIX</SelectItem>
              <SelectItem value="boleto">Boleto</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">Simular Resultado</label>
          <Select value={simulatedResult || ''} onValueChange={(value) => setSimulatedResult(value as 'paid' | 'failed')}>
            <SelectTrigger>
              <SelectValue placeholder="Resultado do pagamento" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="paid">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>Pagamento Aprovado</span>
                </div>
              </SelectItem>
              <SelectItem value="failed">
                <div className="flex items-center space-x-2">
                  <XCircle className="h-4 w-4 text-red-500" />
                  <span>Pagamento Rejeitado</span>
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button
          onClick={handleSimulatePayment}
          disabled={!paymentMetho || !simulatedResult || isProcessing}
          className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white"
        >
          {isProcessing ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Processando Pagamento...
            </>
          ) : (
            <>
              <CreditCard className="h-4 w-4 mr-2" />
              Simular Pagamento
            </>
          )}
        </Button>

        <div className="text-xs text-gray-500 text-center">
          Este é um simulador para testes. Em produção, seria integrado com um provedor real de pagamentos.
        </div>
      </CardContent>
    </Card>
  );
}