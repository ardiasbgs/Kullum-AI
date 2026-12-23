import { templates } from '../data/templates.js';

const tones = {
  santai: {
    hooks: ['Pernah kepikiran cara yang lebih gampang untuk', 'Kalau selama ini kamu masih bingung dengan', 'Coba bayangkan kalau'],
    cta: 'Simpan ide ini untuk dicoba lain waktu.'
  },
  profesional: {
    hooks: ['Tiga hal yang perlu dipahami sebelum', 'Pendekatan yang lebih rapi untuk', 'Mengapa hasil yang konsisten dimulai dari'],
    cta: 'Ikuti pembahasan berikutnya.'
  },
  edukatif: {
    hooks: ['Kalau kamu masih keliru tentang', 'Berikut cara memahami', 'Dalam hitungan detik, ini yang perlu kamu tahu tentang'],
    cta: 'Simpan panduan singkat ini.'
  },
  penjualan: {
    hooks: ['Masih ragu memilih untuk', 'Yang sering terlewat saat', 'Lihat kenapa detail kecil pada'],
    cta: 'Lihat detailnya melalui tautan di bio.'
  }
};

const sceneBlueprints = [
  (context) => ({ title: 'Hook', text: `${pick(tones[context.tone].hooks, context.topic.length)} ${context.topic}.` }),
  (context) => ({ title: 'Konteks', text: `Banyak orang melewatkan inti dari ${context.topic} karena langkahnya terasa rumit.` }),
  (context) => ({ title: 'Inti', text: `${context.topic} jadi lebih mudah ketika dipahami lewat satu tujuan yang jelas.` }),
  (context) => ({ title: 'Langkah', text: `Mulai dari ${context.audience}: pahami kebutuhan, sederhanakan proses, lalu evaluasi hasilnya.` }),
  (context) => ({ title: 'Contoh', text: `Lihat perbedaannya pada ${context.topic}. Perubahan kecil pada eksekusi bisa memberi hasil yang lebih konsisten.` }),
  (context) => ({ title: 'Ajakan', text: tones[context.tone].cta })
];

const sceneIndexes = {
  15: [0, 2, 5],
  30: [0, 1, 3, 5],
  45: [0, 1, 2, 3, 5],
  60: [0, 1, 2, 3, 4, 5]
};

const pick = (items, seed) => items[seed % items.length];

export const slugify = (value) => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'konten';

export const formatTime = (seconds) => `00:${String(Math.round(seconds)).padStart(2, '0')}`;

const buildCalendar = (concept) => {
  const days = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
  const formats = ['Hook singkat', 'Penjelasan inti', 'Contoh praktis', 'Kesalahan umum', 'Tips lanjutan', 'Behind the scene', 'Rekap dan ajakan'];
  return days.map((day, index) => ({
    day,
    title: `${formats[index]}: ${index === 0 ? concept.topic : concept.template.name}${index === 0 ? '' : ` — ${concept.scenes[index % concept.scenes.length].title}`}`
  }));
};

export const buildConcept = ({ templateId, topic, tone = 'edukatif', duration = 30, format = '9:16', audience = '' }) => {
  const template = templates.find((item) => item.id === templateId) || templates[0];
  const cleanTopic = topic.trim();
  const cleanAudience = audience.trim() || 'kreator pemula';
  const context = { topic: cleanTopic, tone, audience: cleanAudience, template };
  const indexes = sceneIndexes[duration] || sceneIndexes[30];
  const scenes = indexes.map((blueprintIndex, index) => {
    const blueprint = sceneBlueprints[blueprintIndex](context);
    const start = duration / indexes.length * index;
    const end = duration / indexes.length * (index + 1);
    return { ...blueprint, start, end };
  });
  const hook = scenes[0].text;
  const cta = tones[tone].cta;
  const caption = `${hook}\n\n${cleanTopic.charAt(0).toUpperCase()}${cleanTopic.slice(1)} perlu dipahami dengan langkah yang sederhana dan konsisten. ${cta}`;
  const hashtags = ['#KullumAI', ...template.tags.map((tag) => `#${slugify(tag).replaceAll('-', '')}`), `#${slugify(cleanTopic).replaceAll('-', '')}`];
  const concept = {
    topic: cleanTopic,
    tone,
    duration,
    format,
    audience: cleanAudience,
    template,
    scenes,
    caption,
    hashtags: hashtags.join(' ')
  };
  concept.calendar = buildCalendar(concept);
  return concept;
};

export const plainText = (concept) => [
  `KULLUM AI — ${concept.topic}`,
  `Gaya: ${concept.template.name} | Durasi: ${concept.duration} detik | Format: ${concept.format}`,
  '',
  ...concept.scenes.flatMap((scene) => [`[${formatTime(scene.start)}–${formatTime(scene.end)}] ${scene.title}`, scene.text, '']),
  'CAPTION',
  concept.caption,
  '',
  concept.hashtags
].join('\n');
