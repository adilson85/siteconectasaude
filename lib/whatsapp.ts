export function getWhatsAppLink(customMessage?: string): string {
  const phoneNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5599999999999';
  const defaultMessage = 'Olá! Quero uma demonstração do Conecta Saúde.';
  const message = encodeURIComponent(customMessage || defaultMessage);
  
  return `https://wa.me/${phoneNumber}?text=${message}`;
}

export function getWhatsAppNumber(): string {
  return process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5599999999999';
}
