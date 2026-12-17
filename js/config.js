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
    scheduleWindow: "Seg. a sex. · horários compatíveis com agenda executiva (início da manhã e pós-expediente)",
    approach: "Terapia Cognitivo-Comportamental (TCC) aliada à vivência na área organizacional",
    audienceSummary: "Banqueiros, gerentes, coordenadores, diretores e especialistas (28 a 50 anos)",
    bioLead:
      "Séria sem ser engessada. Acolhedora sem ser infantil.",
    bioDetail:
      "Psicóloga clínica (CRP 13/14591), une a escuta estruturada da Terapia Cognitivo-Comportamental (TCC) à vivência na área organizacional. Esse repertório permite olhar para a pessoa por trás do cargo e da rotina — acolhendo o cansaço sem julgamento e trazendo assertividade para os próximos passos, sempre com você como protagonista da própria história.",
    feePolicy:
      "Em conformidade com o Código de Ética do CFP, os valores das sessões são informados diretamente no primeiro contato, com emissão de recibo/NF para solicitação de reembolso nos atendimentos de Psicoterapia Clínica.",
  },

  contact: {
    whatsappNumber: "5583999999999", // [AGUARDANDO CONFIRMAÇÃO: confirmar se (11) 98243-7923 do cartão mockup é real ou se há outro DDD 83]
    instagramUrl: "https://instagram.com/psi.renataoliveira",
    instagramHandle: "@psi.renataoliveira",
    email: "", // Opcional
  },

  // Chaves modulares: ligue/desligue em 1 linha conforme necessidade
  features: {
    onlineService: true,
    inPersonService: false, // Trocar para true se atender presencialmente
    inPersonCity: "João Pessoa, PB",
    inPersonAddress: "",
    reimbursementInvoice: true, // Destaque de recibo/NF para reembolso de plano de saúde (Psicoterapia)
    floatingWhatsapp: true,
  },

  assets: {
    logoImgUrl: "assets/simbolo-vinho.svg",
    heroPhotoUrl: "assets/renata-hero.jpg",
    aboutPhotoUrl: "assets/renata-sobre.jpg",
  },
};
