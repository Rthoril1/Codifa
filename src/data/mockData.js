// src/data/mockData.js

export const meyisNames = [
  "Baba Ejiogbe", "Oyeku Meyi", "Iwori Meyi", "Odi Meyi", 
  "Irosun Meyi", "Owanrin Meyi", "Obara Meyi", "Okanran Meyi", 
  "Ogunda Meyi", "Osa Meyi", "Ika Meyi", "Oturupon Meyi", 
  "Otura Meyi", "Irete Meyi", "Ose Meyi", "Ofun Meyi"
];

const childPrefixes = [
  "Ogbe", "Yeku", "Iwori", "Odi",
  "Irosun", "Owanrin", "Obara", "Okanran",
  "Ogunda", "Osa", "Ika", "Oturupon",
  "Otura", "Irete", "Ose", "Ofun"
];

export const meyis = meyisNames.map((name, index) => ({
  id: `meyi-${index + 1}`,
  title: name,
  slug: name.toLowerCase().replace(/\s+/g, '-'),
  short_description: `El sagrado signo de ${name}, trayendo sabiduría y guía espiritual.`,
  long_description: `Este es el texto introductorio profundo para ${name}. Aquí se exploran los principios filosóficos y espirituales fundamentales de este signo mayor, su significado histórico y las lecciones clave para el devoto.`,
  icon: `icon-placeholder-${index + 1}`,
  order_index: index + 1
}));

export const childSigns = [];
let childIdCounter = 1;

meyisNames.forEach((mainName, mIndex) => {
  meyisNames.forEach((_, sIndex) => {
    const prefix = childPrefixes[mIndex];
    const suffix = childPrefixes[sIndex];
    const title = (mIndex === sIndex) ? mainName : `${prefix} ${suffix}`;
    
    childSigns.push({
      id: `child-${childIdCounter}`,
      parent_main_sign_id: `meyi-${mIndex + 1}`,
      title: title,
      slug: title.toLowerCase().replace(/\s+/g, '-'),
      summary: `Resumen de las enseñanzas, advertencias y bendiciones de ${title}.`,
      full_text: `[Aquí irá el texto sagrado extenso de ${title}]\n\nEste odun habla sobre la importancia de la paciencia, el respeto a los ancestros y la alineación con el destino personal. Se recomienda realizar ofrendas de agradecimiento y mantener la cabeza fresca ante las adversidades.\n\nHistorias o Patakíes relacionados:\n1. El nacimiento de la sabiduría.\n2. La victoria sobre los enemigos ocultos.\n\nConsejo: Mantenga la humildad y escuche a sus mayores.`,
      tags: ["Sabiduría", "Ancestros", "Destino", title.split(' ')[0]],
      order_index: childIdCounter
    });
    childIdCounter++;
  });
});

export const mockUser = {
  id: "user-1",
  fullName: "Usuario de Prueba",
  email: "usuario@ejemplo.com",
  profilePhoto: "https://i.pravatar.cc/150?u=user",
  membershipStatus: "free", // "premium" for full access
  savedSigns: ["child-1", "child-5"],
  readingHistory: ["child-1", "child-2", "meyi-1"]
};
