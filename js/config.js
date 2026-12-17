/**
 * CONFIGURAÇÃO CENTRAL — PSI. RENATA OLIVEIRA (CRP 13/14591)
 * ---------------------------------------------------------------------------
 * Edite apenas este arquivo quando os arquivos do Google Drive chegarem
 * (Manual da Marca, fotos profissionais, número oficial de WhatsApp e bio).
 * Não usa import/export para funcionar tanto na Vercel quanto abrindo local.
 */

window.RENATA_CONFIG = {
  professional: {
    name: "Renata Oliveira",
    title: "Psicóloga",
    crp: "CRP 13/14591",
    motto: "Para crescer sem se perder de si.",
    scheduleWindow: "Seg. a sex. · horários compatíveis com agenda executiva (incluindo início da manhã e pós-expediente)", // [PENDENTE DRIVE: confirmar janela exata]
    approach: "Psicologia clínica fundamentada na ética, na escuta qualificada e na leitura concreta das pressões do trabalho contemporâneo", // [PENDENTE DRIVE: Manual da Marca]
    audienceSummary: "Banqueiros, gerentes, coordenadores, diretores e especialistas (28 a 50 anos)",
    bioLead:
      "Acompanho profissionais que sustentam metas exigentes, lideram equipes e respondem por decisões de alto impacto — mas percebem que a hiperexigência começou a cobrar seu preço no sono, na saúde emocional e na presença fora do trabalho.",
    bioDetail:
      "Minha atuação articula rigor clínico e compreensão real da rotina corporativa: um espaço reservado onde você não precisa performar fortaleza, podendo elaborar o desgaste com profundidade ou estruturar próximos passos de carreira sem negociar quem você é.", // [PENDENTE DRIVE: Ajustar com a bio e formação do Manual da Marca]
    feePolicy:
      "Em conformidade com o Código de Ética do CFP, os valores das sessões são informados diretamente no primeiro contato, com emissão de recibo/NF para solicitação de reembolso nos atendimentos de Psicoterapia Clínica.",
  },

  contact: {
    whatsappNumber: "5583999999999", // [PENDENTE DRIVE: Trocar pelo DDD + número real para liberar envio direto ao WhatsApp]
    instagramUrl: "", // Se vazio, deriva automaticamente de instagramHandle
    instagramHandle: "@renataoliveira.psi", // [PENDENTE DRIVE: @ oficial]
    email: "", // Opcional
  },

  // Chaves modulares: ligue/desligue em 1 linha conforme o que vier no Drive
  features: {
    onlineService: true,
    inPersonService: false, // Trocar para true se atender presencialmente
    inPersonCity: "João Pessoa, PB", // [PENDENTE DRIVE]
    inPersonAddress: "", // [PENDENTE DRIVE: Endereço ou bairro do consultório]
    reimbursementInvoice: true, // Destaque de recibo/NF para reembolso de plano de saúde (Psicoterapia)
    floatingWhatsapp: true,
  },

  assets: {
    logoImgUrl: "", // Ex: "assets/logo-oficial.svg"; vazio usa o monograma SVG fiel aos posts
    heroPhotoUrl: "", // Ex: "assets/renata-hero.jpg"; vazio exibe Carta Editorial de Consultório
    aboutPhotoUrl: "", // Ex: "assets/renata-sobre.jpg"; vazio exibe Ficha Profissional completa sem buracos visuais
  },
};
