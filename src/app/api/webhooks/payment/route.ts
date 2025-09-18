import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Simular validação do webhook (em produção seria validação real do provedor)
    const { userId, status, planId, amount, provider } = body;
    
    console.log('Webhook recebido:', {
      userId,
      status,
      planId,
      amount,
      provider,
      timestamp: new Date().toISOString()
    });

    // Em produção, aqui você faria:
    // 1. Validar assinatura do webhook
    // 2. Verificar se o pagamento é válido
    // 3. Atualizar banco de dados
    // 4. Enviar notificações

    // Simular processamento
    if (status === 'paid') {
      // Simular atualização do usuário no banco
      console.log(`Pagamento confirmado para usuário ${userId}`);
      
      // Aqui você atualizaria o banco de dados:
      // await updateUser(userId, {
      //   payment_status: 'paid',
      //   diet_status: 'pending_admin',
      //   selected_plan: planId
      // });
      
      return NextResponse.json({
        success: true,
        message: 'Pagamento processado com sucesso',
        userId,
        status: 'paid'
      });
    } else if (status === 'failed' || status === 'cancelled') {
      console.log(`Pagamento falhou para usuário ${userId}`);
      
      // Reverter status se necessário
      // await updateUser(userId, {
      //   payment_status: 'unpaid',
      //   diet_status: 'pending_payment'
      // });
      
      return NextResponse.json({
        success: true,
        message: 'Pagamento cancelado/falhou',
        userId,
        status: 'failed'
      });
    }

    return NextResponse.json({
      success: false,
      message: 'Status de pagamento não reconhecido'
    }, { status: 400 });

  } catch (error) {
    console.error('Erro no webhook:', error);
    
    return NextResponse.json({
      success: false,
      message: 'Erro interno do servidor'
    }, { status: 500 });
  }
}

// Permitir apenas POST
export async function GET() {
  return NextResponse.json({
    message: 'Webhook endpoint - apenas POST permitido'
  }, { status: 405 });
}