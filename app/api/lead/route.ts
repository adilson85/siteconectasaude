import { NextRequest, NextResponse } from 'next/server';
import { LeadFormData, ApiResponse } from '@/lib/types';

// Armazenamento em memória (temporário)
const leads: (LeadFormData & { timestamp: string })[] = [];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validação dos campos obrigatórios
    const requiredFields: (keyof LeadFormData)[] = [
      'nome',
      'cargo',
      'instituicao',
      'cidade',
      'email',
      'whatsapp',
      'tipo',
    ];

    const missingFields = requiredFields.filter((field) => !body[field]);

    if (missingFields.length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: `Campos obrigatórios faltando: ${missingFields.join(', ')}`,
        } as ApiResponse,
        { status: 400 }
      );
    }

    // Validação de e-mail
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        {
          success: false,
          error: 'E-mail inválido',
        } as ApiResponse,
        { status: 400 }
      );
    }

    // Validação de tipo
    const validTypes = ['Prefeitura', 'Clínica', 'Hospital', 'Outro'];
    if (!validTypes.includes(body.tipo)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Tipo de instituição inválido',
        } as ApiResponse,
        { status: 400 }
      );
    }

    const leadData: LeadFormData = {
      nome: body.nome.trim(),
      cargo: body.cargo.trim(),
      instituicao: body.instituicao.trim(),
      cidade: body.cidade.trim(),
      email: body.email.trim().toLowerCase(),
      whatsapp: body.whatsapp.trim(),
      tipo: body.tipo,
      mensagem: body.mensagem?.trim() || '',
    };

    // Salvar em memória
    const leadWithTimestamp = {
      ...leadData,
      timestamp: new Date().toISOString(),
    };
    leads.push(leadWithTimestamp);

    // Log no console
    console.log('========================================');
    console.log('NOVO LEAD RECEBIDO');
    console.log('========================================');
    console.log('Nome:', leadData.nome);
    console.log('Cargo:', leadData.cargo);
    console.log('Instituição:', leadData.instituicao);
    console.log('Cidade:', leadData.cidade);
    console.log('E-mail:', leadData.email);
    console.log('WhatsApp:', leadData.whatsapp);
    console.log('Tipo:', leadData.tipo);
    console.log('Mensagem:', leadData.mensagem || '(sem mensagem)');
    console.log('Data/Hora:', leadWithTimestamp.timestamp);
    console.log('========================================');
    console.log(`Total de leads: ${leads.length}`);
    console.log('========================================');

    // Enviar para webhook se configurado
    const webhookUrl = process.env.LEAD_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        const webhookResponse = await fetch(webhookUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(leadWithTimestamp),
        });

        if (webhookResponse.ok) {
          console.log('✅ Lead enviado para webhook com sucesso');
        } else {
          console.error('⚠️ Erro ao enviar lead para webhook:', webhookResponse.status);
        }
      } catch (webhookError) {
        console.error('⚠️ Erro ao enviar lead para webhook:', webhookError);
        // Não falha a requisição se o webhook falhar
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Lead recebido com sucesso! Entraremos em contato em breve.',
        data: {
          id: leads.length,
          timestamp: leadWithTimestamp.timestamp,
        },
      } as ApiResponse,
      { status: 201 }
    );
  } catch (error) {
    console.error('Erro ao processar lead:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Erro interno ao processar solicitação',
      } as ApiResponse,
      { status: 500 }
    );
  }
}

// Endpoint GET para listar leads (apenas para desenvolvimento/debug)
export async function GET() {
  // Em produção, você deve proteger este endpoint com autenticação
  return NextResponse.json(
    {
      success: true,
      data: {
        total: leads.length,
        leads: leads,
      },
    } as ApiResponse,
    { status: 200 }
  );
}
