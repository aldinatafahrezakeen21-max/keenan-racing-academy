/* ==============================================================
   DATA KONTEN — Edit file ini untuk menambah angka/kata/pertanyaan
   ============================================================== */

const numberWords = {
    1: { en: "One", id: "Satu" },
    2: { en: "Two", id: "Dua" },
    3: { en: "Three", id: "Tiga" },
    4: { en: "Four", id: "Empat" },
    5: { en: "Five", id: "Lima" },
    6: { en: "Six", id: "Enam" },
    7: { en: "Seven", id: "Tujuh" },
    8: { en: "Eight", id: "Delapan" },
    9: { en: "Nine", id: "Sembilan" },
    10: { en: "Ten", id: "Sepuluh" }
};

const speakPrompts = [
    {
        emoji: "👋",
        q: "Hello! What is your name?",
        qId: "(Halo! Siapa namamu?)",
        a: "My name is Keenan!"
    },
    {
        emoji: "😄",
        q: "How are you today?",
        qId: "(Apa kabarmu hari ini?)",
        a: "I am great, thank you!"
    },
    {
        emoji: "🎂",
        q: "How old are you?",
        qId: "(Berapa umurmu?)",
        a: "I am five years old!"
    },
    {
        emoji: "🤝",
        q: "Nice to meet you, Keenan!",
        qId: "(Senang bertemu denganmu, Keenan!)",
        a: "Nice to meet you too!"
    }
];

const garageCategories = [
    {
        id: 'daily',
        label: '💬 Kata Sehari-hari',
        activeClass: 'bg-emerald-500 text-white border-emerald-700',
        items: [
            { emoji: "🌅", en: "Good morning", id: "Selamat pagi", bg: "bg-amber-50", border: "border-amber-300" },
            { emoji: "🙏", en: "Please", id: "Tolong", bg: "bg-sky-50", border: "border-sky-300" },
            { emoji: "🥰", en: "Thank you", id: "Terima kasih", bg: "bg-emerald-50", border: "border-emerald-300" },
            { emoji: "🥺", en: "Sorry", id: "Maaf", bg: "bg-indigo-50", border: "border-indigo-300" },
            { emoji: "💧", en: "Drink water", id: "Minum air", bg: "bg-cyan-50", border: "border-cyan-300" },
            { emoji: "🧼", en: "Wash hands", id: "Cuci tangan", bg: "bg-teal-50", border: "border-teal-300" },
            { emoji: "🍽️", en: "Let's eat", id: "Ayo makan", bg: "bg-orange-50", border: "border-orange-300" },
            { emoji: "😴", en: "Time to sleep", id: "Waktunya tidur", bg: "bg-purple-50", border: "border-purple-300" },
            { emoji: "❤️", en: "I love you", id: "Aku sayang kamu", bg: "bg-rose-50", border: "border-rose-300" },
            { emoji: "👍", en: "Good job", id: "Kerja bagus", bg: "bg-lime-50", border: "border-lime-300" }
        ]
    },
    {
        id: 'racing',
        label: '🏎️ Balap & Kendaraan',
        activeClass: 'bg-red-500 text-white border-red-700',
        items: [
            { emoji: "🏎️", en: "Car", id: "Mobil", bg: "bg-red-50", border: "border-red-300" },
            { emoji: "🏍️", en: "Motorcycle", id: "Motor", bg: "bg-orange-50", border: "border-orange-300" },
            { emoji: "🛞", en: "Wheel", id: "Roda / Ban", bg: "bg-slate-100", border: "border-slate-300" },
            { emoji: "⛑️", en: "Helmet", id: "Helm", bg: "bg-amber-50", border: "border-amber-300" },
            { emoji: "💨", en: "Fast", id: "Cepat", bg: "bg-sky-50", border: "border-sky-300" }
        ]
    },
    {
        id: 'colors',
        label: '🎨 Warna',
        activeClass: 'bg-amber-500 text-white border-amber-700',
        items: [
            { emoji: "🔴", en: "Red", id: "Merah", bg: "bg-red-50", border: "border-red-300" },
            { emoji: "🔵", en: "Blue", id: "Biru", bg: "bg-sky-50", border: "border-sky-300" },
            { emoji: "🟡", en: "Yellow", id: "Kuning", bg: "bg-yellow-50", border: "border-yellow-300" },
            { emoji: "🟢", en: "Green", id: "Hijau", bg: "bg-emerald-50", border: "border-emerald-300" },
            { emoji: "⚫", en: "Black", id: "Hitam", bg: "bg-slate-200", border: "border-slate-400" }
        ]
    },
    {
        id: 'animals',
        label: '🦁 Hewan',
        activeClass: 'bg-orange-500 text-white border-orange-700',
        items: [
            { emoji: "🐱", en: "Cat", id: "Kucing", bg: "bg-orange-50", border: "border-orange-300" },
            { emoji: "🐶", en: "Dog", id: "Anjing", bg: "bg-yellow-50", border: "border-yellow-300" },
            { emoji: "🦁", en: "Lion", id: "Singa", bg: "bg-amber-50", border: "border-amber-300" },
            { emoji: "🐦", en: "Bird", id: "Burung", bg: "bg-sky-50", border: "border-sky-300" }
        ]
    },
    {
        id: 'school',
        label: '🎒 Alat Sekolah',
        activeClass: 'bg-indigo-500 text-white border-indigo-700',
        items: [
            { emoji: "📚", en: "Book", id: "Buku", bg: "bg-indigo-50", border: "border-indigo-300" },
            { emoji: "✏️", en: "Pencil", id: "Pensil", bg: "bg-amber-50", border: "border-amber-300" },
            { emoji: "🎒", en: "Bag", id: "Tas", bg: "bg-purple-50", border: "border-purple-300" },
            { emoji: "🪑", en: "Chair", id: "Kursi", bg: "bg-slate-100", border: "border-slate-300" }
        ]
    }
];