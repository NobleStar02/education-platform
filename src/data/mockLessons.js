import { DIFFICULTY_LEVELS } from '../utils/constants';

export const mockLessons = [
  // HTML LESSONS
  {
    id: 1,
    title: "HTML'e Giriş",
    description: "Web sayfalarının iskeleti olan HTML'in temellerini öğrenin.",
    difficulty: DIFFICULTY_LEVELS.BEGINNER,
    duration: "15 dk",
    category: "html",
    topics: ["Tags", "Elements", "Attributes"],
    content: [
      {
        title: "HTML Nedir?",
        explanation: "HTML (HyperText Markup Language), web sayfalarını oluşturmak için kullanılan standart işaretleme dilidir. Bir web sayfasının iskeletini oluşturur.",
        code: `<!DOCTYPE html> <!-- HTML5 döküman tipi bildirimi -->
<html> <!-- HTML dökümanının başlangıcı -->
<head> <!-- Sayfa meta bilgilerinin bulunduğu bölüm -->
  <title>Sayfa Başlığı</title> <!-- Tarayıcı sekmesinde görünen başlık -->
</head>
<body> <!-- Görünen içeriğin bulunduğu bölüm -->
  <h1>Merhaba Dünya!</h1> <!-- Büyük başlık etiketi (h1) -->
  <p>Bu bir paragraftır.</p> <!-- Paragraf etiketi -->
</body>
</html>`,
        language: 'markup',
        output: `<div style="font-family: Arial, sans-serif;">
  <h1 style="font-size: 2em; font-weight: bold;">Merhaba Dünya!</h1>
  <p>Bu bir paragraftır.</p>
</div>`
      },
      {
        title: "Temel Etiketler",
        explanation: "HTML'de en çok kullanılan etiketler başlıklar (h1-h6) ve paragraflardır (p).",
        code: `<h1>Ana Başlık</h1> <!-- En büyük başlık (Heading 1) -->
<h2>Alt Başlık</h2> <!-- İkinci seviye başlık (Heading 2) -->
<p>Bu bir paragraf metnidir.</p> <!-- Normal metin paragrafı -->
<a href="https://google.com">Bu bir linktir</a> <!-- Tıklanabilir link (anchor tag) -->`,
        language: 'markup',
        output: `<div style="font-family: Arial, sans-serif;">
  <h1 style="font-size: 2em; font-weight: bold; margin: 0.67em 0;">Ana Başlık</h1>
  <h2 style="font-size: 1.5em; font-weight: bold; margin: 0.75em 0;">Alt Başlık</h2>
  <p style="margin: 1em 0;">Bu bir paragraf metnidir.</p>
  <a href="https://google.com" style="color: blue; text-decoration: underline;">Bu bir linktir</a>
</div>`
      },
      {
        title: "Liste Oluşturma",
        explanation: "Sıralı (ol) ve sırasız (ul) listeler ile maddeler oluşturabilirsiniz.",
        code: `<ul> <!-- Sırasız liste başlangıcı (unordered list) -->
  <li>Elma</li> <!-- Liste öğesi (list item) -->
  <li>Armut</li>
  <li>Muz</li>
</ul>

<ol> <!-- Sıralı liste başlangıcı (ordered list) -->
  <li>Birinci adım</li> <!-- Numaralı liste öğesi -->
  <li>İkinci adım</li>
</ol>`,
        language: 'markup',
        output: `<div style="font-family: Arial, sans-serif;">
  <ul style="list-style-type: disc; padding-left: 40px;">
    <li>Elma</li>
    <li>Armut</li>
    <li>Muz</li>
  </ul>
  <ol style="list-style-type: decimal; padding-left: 40px;">
    <li>Birinci adım</li>
    <li>İkinci adım</li>
  </ol>
</div>`
      }
    ]
  },
  // CSS LESSONS
  {
    id: 2,
    title: "CSS Temelleri",
    description: "Web sayfalarınızı renklendirin ve şekillendirin.",
    difficulty: DIFFICULTY_LEVELS.BEGINNER,
    duration: "20 dk",
    category: "css",
    topics: ["Selectors", "Colors", "Box Model"],
    content: [
      {
        title: "CSS Nedir?",
        explanation: "CSS (Cascading Style Sheets), HTML elementlerinin nasıl görüneceğini belirler.",
        code: `body {
  background-color: #f0f0f0;
  font-family: Arial, sans-serif;
}

h1 {
  color: blue;
  text-align: center;
}`,
        language: 'css'
      },
      {
        title: "Class ve ID Seçiciler",
        explanation: "Elementleri seçmek için class (.) ve id (#) kullanırız.",
        code: `.kutu {
  background: white;
  padding: 20px;
  border-radius: 8px;
}

#ozel-buton {
  background-color: red;
  color: white;
}`,
        language: 'css'
      }
    ]
  },
  // JAVASCRIPT LESSONS
  {
    id: 3,
    title: "JavaScript Değişkenler",
    description: "Verileri saklamayı ve manipüle etmeyi öğrenin.",
    difficulty: DIFFICULTY_LEVELS.BEGINNER,
    duration: "20 dk",
    category: "javascript",
    topics: ["Variables", "Data Types", "Operators"],
    content: [
      {
        title: "Değişken Nedir?",
        explanation: "Değişkenler, verileri saklamak için kullanılan kaplardır. Modern JavaScript'te 'let' ve 'const' kullanılır.",
        code: `// Değişken tanımlama
let isim = "Ahmet"; // let ile değiştirilebilir değişken tanımlama
const yas = 25; // const ile sabit (değiştirilemez) değişken

// Değeri değiştirme
isim = "Mehmet"; // let ile tanımlanan değişken değiştirilebilir
// yas = 26; // Hata! const değişkeni değiştirilemez`,
        language: 'javascript',
        output: `// Konsol çıktısı:
isim değişkeni: "Mehmet"
yas değişkeni: 25`
      },
      {
        title: "Veri Tipleri",
        explanation: "JavaScript'te String, Number, Boolean gibi temel veri tipleri vardır.",
        code: `let metin = "Merhaba"; // String (metin) veri tipi - tırnak içinde
let sayi = 42;         // Number (sayı) veri tipi - tam sayı veya ondalık
let dogruMu = true;    // Boolean veri tipi - true veya false
let liste = [1, 2, 3]; // Array (dizi) - köşeli parantez içinde liste
let obje = { x: 1 };   // Object (nesne) - süslü parantez içinde anahtar-değer çiftleri`,
        language: 'javascript',
        output: `// Değişken tipleri:
typeof metin → "string"
typeof sayi → "number"
typeof dogruMu → "boolean"
typeof liste → "object"
typeof obje → "object"`
      }
    ]
  },
  {
    id: 4,
    title: "Döngüler ve Koşullar",
    description: "Program akışını kontrol etmeyi öğrenin.",
    difficulty: DIFFICULTY_LEVELS.INTERMEDIATE,
    duration: "25 dk",
    category: "javascript",
    topics: ["If/Else", "For Loop", "While Loop"],
    content: [
      {
        title: "If - Else Yapısı",
        explanation: "Belirli koşullara göre farklı kod bloklarını çalıştırmak için kullanılır.",
        code: `let not = 75; // not değişkenine 75 değeri atanıyor

if (not >= 50) { // Eğer not 50'den büyük veya eşitse
  console.log("Geçti"); // Konsola 'Geçti' yazdır
} else { // Değilse (else)
  console.log("Kaldı"); // Konsola 'Kaldı' yazdır
}`,
        language: 'javascript',
        output: `// Konsol çıktısı:
Geçti`
      },
      {
        title: "For Döngüsü",
        explanation: "Bir işlemi belirli sayıda tekrar etmek için kullanılır.",
        code: `// i=0'dan başla, i<5 olduğu sürece, her adımda i'yi 1 artır
for (let i = 0; i < 5; i++) {
  console.log("Sayı: " + i); // Her döngüde i değerini konsola yazdır
}`,
        language: 'javascript',
        output: `// Konsol çıktısı:
Sayı: 0
Sayı: 1
Sayı: 2
Sayı: 3
Sayı: 4`
      }
    ]
  },
  {
    id: 5,
    title: "Fonksiyonlar",
    description: "Yeniden kullanılabilir kod blokları oluşturun.",
    difficulty: DIFFICULTY_LEVELS.INTERMEDIATE,
    duration: "30 dk",
    category: "javascript",
    topics: ["Functions", "Arrow Functions", "Return"],
    content: [
      {
        title: "Fonksiyon Tanımlama",
        explanation: "Fonksiyonlar, belirli bir görevi yapan kod bloklarıdır.",
        code: `function topla(a, b) {
  return a + b;
}

let sonuc = topla(5, 3); // 8`,
        language: 'javascript'
      },
      {
        title: "Arrow Functions",
        explanation: "Modern JavaScript'te daha kısa fonksiyon yazımı.",
        code: `const carp = (x, y) => {
  return x * y;
};

// Tek satırsa return gerekmez
const kareAl = x => x * x;`,
        language: 'javascript'
      }
    ]
  },
  {
    id: 6,
    title: "DOM Manipülasyonu",
    description: "JavaScript ile HTML elementlerini yönetin.",
    difficulty: DIFFICULTY_LEVELS.ADVANCED,
    duration: "35 dk",
    category: "javascript",
    topics: ["DOM", "Events", "Selectors"],
    content: [
      {
        title: "Element Seçme",
        explanation: "Sayfadaki elementlere erişmek için querySelector kullanılır.",
        code: `const baslik = document.querySelector('h1');
const buton = document.getElementById('btn');

baslik.style.color = 'red';`,
        language: 'javascript'
      },
      {
        title: "Event Listeners",
        explanation: "Kullanıcı etkileşimlerini (tıklama, yazma vb.) dinlemek.",
        code: `const buton = document.querySelector('button');

buton.addEventListener('click', () => {
  alert("Butona tıklandı!");
});`,
        language: 'javascript'
      }
    ]
  }
];

export const getLessonById = (id) => {
  return mockLessons.find(lesson => lesson.id === parseInt(id));
};

export const getLessonsByDifficulty = (difficulty) => {
  return mockLessons.filter(lesson => lesson.difficulty === difficulty);
};
