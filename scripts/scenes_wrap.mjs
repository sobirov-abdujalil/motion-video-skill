// Intro (video 0–10 s) va Outro (video 565.34–605.34 s) mikro-sahnalari.
// Maydonlar: [id, start, end, layout, text_uz, animation, image]
export const INTRO_SCENES = [
  ["S01", 0.00, 3.40, "kinetic", "Iste'molga va jamg'arishga moyillik", "blur-reveal, scale 1.35→1, word stagger, glow rings, particle", null],
  ["S02", 3.40, 6.80, "chart", "Multiplikator samarasi", "bars 100→80→64→51,2→41, counter 0→5x, legend pop, shimmer", null],
  ["S03", 6.80, 10.00, "flow", "Bir qaror — butun iqtisodiyotga ta'sir", "stroke-dashoffset, icon nodes stagger, coin flow, pulse-glow", null]
];

export const OUTRO_SCENES = [
  ["S101", 565.34, 569.20, "kinetic", "Nazorat savollari — 3 ta savol", "counter 0→3, blur-reveal, scale-pop, particle", null],
  ["S102", 569.20, 577.20, "comparison", "1-savol: Nega MPC + MPS doimo 1 ga teng? Javob: har bir so'm yo iste'molga, yo jamg'armaga ketadi.", "stagger-cards, formula pop, answer reveal, pulse-glow", null],
  ["S103", 577.20, 585.00, "chart", "2-savol: 20% jamg'arish, 80% sarflash. Javob: K = 1 ÷ 0,2 = 5; 100 mlrd × 5 = 500 mlrd.", "bars 1→5, counter 0→500 mlrd, answer reveal, shimmer", null],
  ["S104", 585.00, 592.00, "flow", "3-savol: import ko'paysa nima bo'ladi? Javob: import ↑ → sizib chiqish ↑ → multiplikator ↓", "stroke-dashoffset, coral leak path, answer reveal, node stagger", null],
  ["S105", 592.00, 598.50, "comparison", "Manbalar: makroiqtisodiyot darsligi, J. M. Keyns nazariyasi, O'zbekiston statistika ma'lumotlari", "stagger-cards, source list reveal, icon pop", null],
  ["S106", 598.50, 605.34, "kinetic", "E'tiboringiz uchun rahmat! Iste'molga va jamg'arishga moyillik. Multiplikator samarasi", "blur-reveal, scale-pop, glow rings, particle, fade-out", null]
];
