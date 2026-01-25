export const PRODUCTS = [
  // Maltas
  {
    id: "p1",
    categoryId: "c1",
    title: "Malta Pale Ale (1 kg)",
    price: 4500,
    image:
      "https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=800&q=60",
    description:
      "Base clásica para ales. Aporta cuerpo y perfil maltoso suave. Ideal para Pale Ale, IPA y Blonde Ale.",
    stock: 30,
  },
  {
    id: "p2",
    categoryId: "c1",
    title: "Malta Munich (1 kg)",
    price: 5200,
    image:
      "https://images.unsplash.com/photo-1604908554027-1f3bdc6f2a2c?auto=format&fit=crop&w=800&q=60",
    description:
      "Aporta notas a pan tostado y color ámbar. Excelente para lagers ámbar, bocks y ales maltosas.",
    stock: 18,
  },
  {
    id: "p3",
    categoryId: "c1",
    title: "Malta Caramelo 60L (1 kg)",
    price: 5800,
    image:
      "https://images.unsplash.com/photo-1528823872057-9c018a7a7553?auto=format&fit=crop&w=800&q=60",
    description:
      "Incrementa dulzor, cuerpo y color. Ideal para Red Ale, Amber Ale, Stout y Brown Ale.",
    stock: 12,
  },

  // Lúpulos
  {
    id: "p4",
    categoryId: "c2",
    title: "Lúpulo Cascade (50 g)",
    price: 3800,
    image:
      "https://images.unsplash.com/photo-1604908176997-1253f1fef9ce?auto=format&fit=crop&w=800&q=60",
    description:
      "Cítrico y floral. Perfecto para APA e IPA. Ideal para dry hopping.",
    stock: 25,
  },
  {
    id: "p5",
    categoryId: "c2",
    title: "Lúpulo Citra (50 g)",
    price: 4200,
    image:
      "https://images.unsplash.com/photo-1563371351-e53ebb744a59?auto=format&fit=crop&w=800&q=60",
    description:
      "Tropical y cítrico intenso. Excelente para IPA modernas y NEIPA.",
    stock: 20,
  },
  {
    id: "p6",
    categoryId: "c2",
    title: "Lúpulo Saaz (50 g)",
    price: 3600,
    image:
      "https://images.unsplash.com/photo-1513442542250-854d436a73f2?auto=format&fit=crop&w=800&q=60",
    description:
      "Especiado y herbal. Clásico para Pilsner y lagers checas.",
    stock: 22,
  },

  // Levaduras
  {
    id: "p7",
    categoryId: "c3",
    title: "Levadura US-05 (Ale)",
    price: 3500,
    image:
      "https://images.unsplash.com/photo-1585238342028-4a6f6d4a84d1?auto=format&fit=crop&w=800&q=60",
    description:
      "Fermentación limpia y atenuación media-alta. Ideal para APA, IPA, Stout y Porter.",
    stock: 40,
  },
  {
    id: "p8",
    categoryId: "c3",
    title: "Levadura S-04 (English Ale)",
    price: 3400,
    image:
      "https://images.unsplash.com/photo-1607346256330-dee7f7ca2b93?auto=format&fit=crop&w=800&q=60",
    description:
      "Perfil inglés con floculación alta. Ideal para Bitter, Porter, Stout y Brown Ale.",
    stock: 35,
  },
  {
    id: "p9",
    categoryId: "c3",
    title: "Levadura WB-06 (Trigo)",
    price: 3900,
    image:
      "https://images.unsplash.com/photo-1532635241-17e820acc59f?auto=format&fit=crop&w=800&q=60",
    description:
      "Aporta fenoles y ésteres típicos de cervezas de trigo. Ideal para Weissbier.",
    stock: 15,
  },

  // Adjuntos
  {
    id: "p10",
    categoryId: "c4",
    title: "Dextrosa (1 kg)",
    price: 3200,
    image:
      "https://images.unsplash.com/photo-1604908553865-8c49a5e9b55c?auto=format&fit=crop&w=800&q=60",
    description:
      "Azúcar fermentable para aumentar alcohol sin aportar mucho cuerpo. Útil para priming y recetas belgas.",
    stock: 28,
  },
  {
    id: "p11",
    categoryId: "c4",
    title: "Cáscara de Naranja (50 g)",
    price: 2400,
    image:
      "https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=800&q=60",
    description:
      "Adjunto aromático para Witbier y recetas especiadas. Aporta notas cítricas.",
    stock: 16,
  },

  // Accesorios
  {
    id: "p12",
    categoryId: "c5",
    title: "Airlock + Tapón",
    price: 2800,
    image:
      "https://images.unsplash.com/photo-1589656966895-2f33e7653819?auto=format&fit=crop&w=800&q=60",
    description:
      "Válvula de fermentación para liberar CO₂ y evitar ingreso de oxígeno.",
    stock: 50,
  },
  {
    id: "p13",
    categoryId: "c5",
    title: "Densímetro (Hidrómetro)",
    price: 7900,
    image:
      "https://images.unsplash.com/photo-1582719478185-2fffe41cfcba?auto=format&fit=crop&w=800&q=60",
    description:
      "Medí densidad inicial/final para calcular ABV y seguimiento de fermentación.",
    stock: 10,
  },
  {
    id: "p14",
    categoryId: "c5",
    title: "Termómetro Inox (0-110°C)",
    price: 6900,
    image:
      "https://images.unsplash.com/photo-1589927986089-35812388d1b5?auto=format&fit=crop&w=800&q=60",
    description:
      "Clave para macerado y control de temperaturas en hervor y enfriado.",
    stock: 14,
  },

  // Equipamiento
  {
    id: "p15",
    categoryId: "c6",
    title: "Fermentador 30 L con Canilla",
    price: 45900,
    image:
      "https://images.unsplash.com/photo-1541976844346-f18aeac57b06?auto=format&fit=crop&w=800&q=60",
    description:
      "Fermentador plástico grado alimenticio con canilla. Ideal para tandas de 20 L.",
    stock: 6,
  },
  {
    id: "p16",
    categoryId: "c6",
    title: "Olla Inox 35 L",
    price: 89900,
    image:
      "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&w=800&q=60",
    description:
      "Olla amplia para macerado y hervor. Ideal para cocción todo grano.",
    stock: 3,
  },

  // Kits
  {
    id: "p17",
    categoryId: "c7",
    title: "Kit IPA (20 L)",
    price: 39900,
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=60",
    description:
      "Kit completo para elaborar 20 L de IPA: maltas seleccionadas, lúpulos y levadura.",
    stock: 8,
  },
  {
    id: "p18",
    categoryId: "c7",
    title: "Kit Stout (20 L)",
    price: 38900,
    image:
      "https://images.unsplash.com/photo-1518098268026-4e89f1a2cd8e?auto=format&fit=crop&w=800&q=60",
    description:
      "Kit completo para elaborar 20 L de Stout: base maltosa, tostadas y levadura ale.",
    stock: 7,
  },
];
