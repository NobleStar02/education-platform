export const mockQuizzes = {
    1: {
        lessonId: 1,
        title: 'HTML\'e Giriş - Test',
        questions: [
            {
                id: 'q1-1',
                question: 'HTML neyin kısaltmasıdır?',
                options: [
                    'HyperText Markup Language',
                    'HighText Machine Language',
                    'HyperText Marking Language',
                    'HighText Markup Language'
                ],
                correctAnswer: 0,
                explanation: 'HTML, HyperText Markup Language (Hiper Metin İşaretleme Dili) kısaltmasıdır.'
            },
            {
                id: 'q1-2',
                question: 'En büyük başlık etiketi hangisidir?',
                options: [
                    '<head>',
                    '<h6>',
                    '<h1>',
                    '<header>'
                ],
                correctAnswer: 2,
                explanation: '<h1> en büyük ve en önemli başlığı temsil eder.'
            },
            {
                id: 'q1-3',
                question: 'Bir web sayfasında link oluşturmak için hangi etiket kullanılır?',
                options: [
                    '<link>',
                    '<a>',
                    '<href>',
                    '<url>'
                ],
                correctAnswer: 1,
                explanation: '<a> (anchor) etiketi link oluşturmak için kullanılır.'
            },
            {
                id: 'q1-4',
                question: 'Sırasız liste oluşturmak için hangi etiket kullanılır?',
                options: [
                    '<ol>',
                    '<ul>',
                    '<li>',
                    '<list>'
                ],
                correctAnswer: 1,
                explanation: '<ul> (unordered list) sırasız liste oluşturur.'
            },
            {
                id: 'q1-5',
                question: 'HTML belgesinin kök etiketi nedir?',
                options: [
                    '<body>',
                    '<head>',
                    '<html>',
                    '<!DOCTYPE>'
                ],
                correctAnswer: 2,
                explanation: '<html> etiketi tüm HTML belgesini kapsayan kök etikettir.'
            }
        ]
    },
    2: {
        lessonId: 2,
        title: 'CSS Temelleri - Test',
        questions: [
            {
                id: 'q2-1',
                question: 'CSS ne işe yarar?',
                options: [
                    'Web sayfasına içerik ekler',
                    'Veritabanı bağlantısı sağlar',
                    'Web sayfasını stillendirir',
                    'Sunucu taraflı işlemler yapar'
                ],
                correctAnswer: 2,
                explanation: 'CSS (Cascading Style Sheets), web sayfalarının görünümünü ve düzenini belirler.'
            },
            {
                id: 'q2-2',
                question: 'Bir ID seçicisi CSS\'te nasıl başlar?',
                options: [
                    '.',
                    '#',
                    '*',
                    '@'
                ],
                correctAnswer: 1,
                explanation: 'ID seçicileri # (diyez) işareti ile başlar (örn: #header).'
            },
            {
                id: 'q2-3',
                question: 'Yazı rengini değiştirmek için hangi özellik kullanılır?',
                options: [
                    'font-color',
                    'text-color',
                    'color',
                    'background-color'
                ],
                correctAnswer: 2,
                explanation: 'color özelliği metin rengini belirler.'
            },
            {
                id: 'q2-4',
                question: 'Class seçicisi CSS\'te nasıl başlar?',
                options: [
                    '#',
                    '.',
                    '$',
                    '&'
                ],
                correctAnswer: 1,
                explanation: 'Class seçicileri . (nokta) işareti ile başlar (örn: .btn).'
            },
            {
                id: 'q2-5',
                question: 'Hangi özellik bir elementin arka plan rengini değiştirir?',
                options: [
                    'color',
                    'bg-color',
                    'background-color',
                    'back-color'
                ],
                correctAnswer: 2,
                explanation: 'background-color özelliği arka plan rengini belirler.'
            }
        ]
    },
    3: {
        lessonId: 3,
        title: 'JavaScript Değişkenler - Test',
        questions: [
            {
                id: 'q3-1',
                question: 'Değiştirilemez bir değişken tanımlamak için hangisi kullanılır?',
                options: [
                    'var',
                    'let',
                    'const',
                    'static'
                ],
                correctAnswer: 2,
                explanation: 'const ile tanımlanan değişkenlerin değeri sonradan değiştirilemez.'
            },
            {
                id: 'q3-2',
                question: 'Hangi veri tipi JavaScript\'te yoktur?',
                options: [
                    'String',
                    'Boolean',
                    'Float',
                    'Number'
                ],
                correctAnswer: 2,
                explanation: 'JavaScript\'te Float diye ayrı bir veri tipi yoktur, ondalıklı sayılar da Number tipindedir.'
            },
            {
                id: 'q3-3',
                question: 'let x = "5" + 2; işleminin sonucu nedir?',
                options: [
                    '7',
                    '"52"',
                    'Hata verir',
                    'undefined'
                ],
                correctAnswer: 1,
                explanation: 'String ile sayı toplanırken string birleştirme yapılır: "5" + "2" = "52".'
            },
            {
                id: 'q3-4',
                question: 'Boolean veri tipi hangi değerleri alabilir?',
                options: [
                    'Evet / Hayır',
                    '1 / 0',
                    'true / false',
                    'Hepsi'
                ],
                correctAnswer: 2,
                explanation: 'Boolean veri tipi sadece true (doğru) veya false (yanlış) değerini alır.'
            },
            {
                id: 'q3-5',
                question: 'Modern JavaScript\'te değişken tanımlamak için en çok hangileri tercih edilir?',
                options: [
                    'var',
                    'let ve const',
                    'variable',
                    'int ve string'
                ],
                correctAnswer: 1,
                explanation: 'Modern JavaScript\'te (ES6+) var yerine let ve const kullanımı standarttır.'
            }
        ]
    },
    4: {
        lessonId: 4,
        title: 'Döngüler ve Koşullar - Test',
        questions: [
            {
                id: 'q4-1',
                question: 'if (x === 5) ifadesi neyi kontrol eder?',
                options: [
                    'x\'in 5\'e atanmasını',
                    'x\'in 5\'e eşit olup olmadığını (değer)',
                    'x\'in 5\'e eşit olup olmadığını (değer ve tip)',
                    'x\'in 5\'ten büyük olmasını'
                ],
                correctAnswer: 2,
                explanation: '=== operatörü hem değerin hem de veri tipinin eşitliğini kontrol eder.'
            },
            {
                id: 'q4-2',
                question: 'for döngüsünde i++ ne anlama gelir?',
                options: [
                    'i\'yi 1 azalt',
                    'i\'yi 1 artır',
                    'i\'yi karesini al',
                    'i\'yi sıfırla'
                ],
                correctAnswer: 1,
                explanation: 'i++ ifadesi i = i + 1 işleminin kısaltmasıdır.'
            },
            {
                id: 'q4-3',
                question: 'Hangi döngü koşul doğru olduğu sürece çalışır?',
                options: [
                    'if',
                    'switch',
                    'while',
                    'case'
                ],
                correctAnswer: 2,
                explanation: 'while döngüsü, belirtilen koşul true olduğu sürece çalışmaya devam eder.'
            },
            {
                id: 'q4-4',
                question: 'else bloğu ne zaman çalışır?',
                options: [
                    'Her zaman',
                    'if koşulu doğruysa',
                    'if koşulu yanlışsa',
                    'Hiçbir zaman'
                ],
                correctAnswer: 2,
                explanation: 'else bloğu, if koşulu (ve varsa else if koşulları) sağlanmadığında çalışır.'
            },
            {
                id: 'q4-5',
                question: 'Sonsuz döngü nedir?',
                options: [
                    'Çok uzun süren döngü',
                    'Hiç çalışmayan döngü',
                    'Koşulu asla false olmayan ve durmayan döngü',
                    'En az 1000 kere dönen döngü'
                ],
                correctAnswer: 2,
                explanation: 'Sonsuz döngü, durdurma koşulu gerçekleşmediği için programı kilitleyen döngüdür.'
            }
        ]
    },
    5: {
        lessonId: 5,
        title: 'Fonksiyonlar - Test',
        questions: [
            {
                id: 'q5-1',
                question: 'Fonksiyon tanımlamak için hangi anahtar kelime kullanılır?',
                options: [
                    'func',
                    'def',
                    'function',
                    'method'
                ],
                correctAnswer: 2,
                explanation: 'JavaScript\'te fonksiyon tanımlamak için function anahtar kelimesi kullanılır.'
            },
            {
                id: 'q5-2',
                question: 'Bir fonksiyonun değer döndürmesi için ne kullanılır?',
                options: [
                    'send',
                    'return',
                    'back',
                    'output'
                ],
                correctAnswer: 1,
                explanation: 'return ifadesi, fonksiyonun çalışmasını sonlandırır ve bir değer döndürür.'
            },
            {
                id: 'q5-3',
                question: 'Arrow function (ok fonksiyonu) sembolü hangisidir?',
                options: [
                    '->',
                    '=>',
                    ':>',
                    '==>'
                ],
                correctAnswer: 1,
                explanation: 'Arrow function tanımlarken => sembolü kullanılır.'
            },
            {
                id: 'q5-4',
                question: 'Parametre nedir?',
                options: [
                    'Fonksiyonun adı',
                    'Fonksiyonun döndürdüğü değer',
                    'Fonksiyona dışarıdan gönderilen veri',
                    'Fonksiyonun içindeki değişken'
                ],
                correctAnswer: 2,
                explanation: 'Parametreler, fonksiyon çağrılırken parantez içinde gönderilen değerlerdir.'
            },
            {
                id: 'q5-5',
                question: 'const kare = x => x * x; bu kod ne yapar?',
                options: [
                    'x\'i toplar',
                    'x\'in karesini alan bir fonksiyon tanımlar',
                    'x\'i ekrana yazar',
                    'Hata verir'
                ],
                correctAnswer: 1,
                explanation: 'Bu bir arrow function\'dır ve verilen sayının karesini döndürür.'
            }
        ]
    },
    6: {
        lessonId: 6,
        title: 'DOM Manipülasyonu - Test',
        questions: [
            {
                id: 'q6-1',
                question: 'DOM neyin kısaltmasıdır?',
                options: [
                    'Document Object Model',
                    'Data Object Mode',
                    'Document Oriented Model',
                    'Digital Object Method'
                ],
                correctAnswer: 0,
                explanation: 'DOM, Document Object Model (Belge Nesne Modeli) kısaltmasıdır.'
            },
            {
                id: 'q6-2',
                question: 'document.querySelector("p") ne yapar?',
                options: [
                    'Tüm p etiketlerini siler',
                    'Sayfadaki ilk p etiketini seçer',
                    'Yeni bir p etiketi oluşturur',
                    'p etiketini gizler'
                ],
                correctAnswer: 1,
                explanation: 'querySelector, belirtilen seçiciye uyan ilk elementi seçer.'
            },
            {
                id: 'q6-3',
                question: 'Bir butona tıklanma olayını dinlemek için hangisi kullanılır?',
                options: [
                    'onClick',
                    'addEventListener("click", ...)',
                    'listen("click")',
                    'watch("click")'
                ],
                correctAnswer: 1,
                explanation: 'addEventListener("click", fonksiyon) metodu tıklama olaylarını dinlemek için kullanılır.'
            },
            {
                id: 'q6-4',
                question: 'Elementin içeriğini değiştirmek için hangisi kullanılır?',
                options: [
                    'innerHTML',
                    'content',
                    'value',
                    'text'
                ],
                correctAnswer: 0,
                explanation: 'innerHTML veya textContent özellikleri elementin içeriğini değiştirmek için kullanılır.'
            },
            {
                id: 'q6-5',
                question: 'Stil değiştirmek için hangisi doğrudur?',
                options: [
                    'element.css.color = "red"',
                    'element.style.color = "red"',
                    'element.color = "red"',
                    'element.changeColor("red")'
                ],
                correctAnswer: 1,
                explanation: 'Elementin stiline erişmek için style özelliği kullanılır (örn: element.style.color).'
            }
        ]
    }
};

export const getQuizByLessonId = (lessonId) => {
    return mockQuizzes[lessonId] || null;
};
