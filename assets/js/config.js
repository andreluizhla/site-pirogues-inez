/**
 * Configurações principais do site.
 * Edite este arquivo sempre que quiser mudar o nome provisório da marca,
 * os números de WhatsApp ou os itens e preços do cardápio.
 */
window.SITE_CONFIG = {
  brandName: "Pirogues da Inêz",
  brandTagline: "Cozinha de Família • Pinhais e Curitiba",
  cityArea: "Pinhais e Curitiba (PR)",
  hours: "Atendimento todos os dias",
  leadTimeNote: "Recomendamos pedir com 1 a 2 dias de antecedência para garantir produção fresquinha e entrega no prazo.",
  paymentMethods: ["Pix", "Dinheiro"],

  // Contatos de WhatsApp (use apenas números com DDI + DDD, ex: 5541999999999)
  // primary = número principal para receber os pedidos fechados pelo carrinho
  whatsapp: {
    primary: "5541992046466",
    primaryName: "Inêz",
    contacts: [
      {
        name: "Inêz",
        role: "Atendimento principal: pedidos, entregas e dúvidas",
        phoneDisplay: "(41) 99204-6466",
        phoneWhatsApp: "5541992046466",
        recommended: true
      },
      {
        name: "André",
        role: "Apoio no atendimento, dúvidas e melhorias no site",
        phoneDisplay: "(41) 98460-5620",
        phoneWhatsApp: "5541984605620",
        recommended: false
      }
    ]
  },

  // Nota destacada sobre os pirogues
  pirogueDoughNote: "Todos os pirogues são feitos com a mesma massa artesanal macia — o que muda é o recheio!",

  // Cardápio completo
  products: [
    {
      id: "pirogue-batata",
      category: "pirogues",
      name: "Pirogue Só Batata",
      subtitle: "Pré-cozido • Bandeja 500g (16 unidades)",
      description: "Nossa massa artesanal tradicional recheada apenas com purê de batata. Pronto para finalizar na manteiga, cebola ou no molho da sua preferência.",
      price: 15.0,
      unit: "bandeja 500g",
      badge: "Tradicional",
      image: "assets/img/pirogue-batata.jpg"
    },
    {
      id: "pirogue-calabresa",
      category: "pirogues",
      name: "Pirogue de Batata c/ Calabresa",
      subtitle: "Pré-cozido • Bandeja 500g (16 unidades)",
      description: "A mesma massa artesanal macia com recheio de batata e calabresa refogada no ponto certo. Sabor marcante, caseiro e muito elogiado pelos nossos clientes.",
      price: 15.0,
      unit: "bandeja 500g",
      badge: "Mais pedido",
      image: "assets/img/pirogue-calabresa.jpg"
    },
    {
      id: "pirogue-bacon",
      category: "pirogues",
      name: "Pirogue de Batata c/ Bacon",
      subtitle: "Pré-cozido • Bandeja 500g (16 unidades)",
      description: "A mesma massa artesanal macia com recheio saboroso de batata e bacon douradinho. Uma opção irresistível, caseira e cheia de aroma para toda a família.",
      price: 15.0,
      unit: "bandeja 500g",
      badge: "Artesanal",
      image: "assets/img/pirogue-bacon.jpg"
    },
    {
      id: "pirogue-cheese",
      category: "pirogues",
      name: "Pirogue de Batata c/ Queijo",
      subtitle: "Pré-cozido • Bandeja 500g (16 unidades)",
      description: "A mesma massa artesanal macia com recheio cremoso de batata e queijo derretido. Combinação suave, caseira e cheia de aroma, uma opção irresistível para agradar toda a família.",
      price: 15.0,
      unit: "bandeja 500g",
      badge: "Artesanal",
      image: "assets/img/pirogue-bacon.jpg"
    },
    {
      id: "nhoque-cozido",
      category: "massas",
      name: "Nhoque Cozido",
      subtitle: "Bandeja 500g",
      description: "Nhoque de batata artesanal, macio e leve, já cozido e pronto para receber o seu molho favorito e ir à mesa em poucos minutos.",
      price: 10.0,
      unit: "bandeja 500g",
      badge: "Artesanal",
      image: "assets/img/nhoque.jpg"
    },
    {
      id: "fettuccine-pre-cozido",
      category: "massas",
      name: "Macarrão Fettuccine",
      subtitle: "Pré-cozido • Bandeja 500g",
      description: "Massa artesanal pré-cozida em tiras largas e delicadas, feita com o cuidado de cozinha de família. Prática para o almoço ou jantar.",
      price: 10.0,
      unit: "bandeja 500g",
      badge: "Prático",
      image: "assets/img/fettuccine.jpg"
    }
  ]
};
