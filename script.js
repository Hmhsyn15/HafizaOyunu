const gameBoard = document.getElementById('game-board');
const messageElement = document.getElementById('message');
const restartButton = document.getElementById('restart-button');

// 8 çift (toplam 16 kart) için kart değerleri
const cardValues = ['🍎', '🍌', '🍇', '🍉', '🍓', '🍒', '🥝', '🍍'];
// Kartların ikişerli kopyalarını içeren dizi
let cards = [...cardValues, ...cardValues]; 

let flippedCards = []; // Açık olan kartları tutar (maksimum 2)
let matchesFound = 0; // Bulunan eşleşme sayısı
let isBoardLocked = false; // Kullanıcının çok hızlı tıklamasını engeller

// Diziyi karıştıran Fisher-Yates Algoritması (Karıştırma Algoritması)
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Oyun tahtasını oluşturur ve kartları dizer
function createBoard() {
    shuffle(cards); // Kartları karıştır
    gameBoard.innerHTML = ''; // Önceki kartları temizle
    matchesFound = 0;
    messageElement.textContent = '';
    restartButton.style.display = 'none';

    cards.forEach((value, index) => {
        const cardContainer = document.createElement('div');
        cardContainer.classList.add('card');
        cardContainer.dataset.value = value;
        cardContainer.dataset.index = index;

        // Kartın ön yüzü (Değerin göründüğü yer)
        const cardFace = document.createElement('div');
        cardFace.classList.add('card-face');
        cardFace.textContent = value;

        // Kartın arka yüzü (Kapalıyken göründüğü yer)
        const cardBack = document.createElement('div');
        cardBack.classList.add('card-back');
        cardBack.textContent = '?'; // Kapalıyken Soru işareti

        cardContainer.appendChild(cardFace);
        cardContainer.appendChild(cardBack);
        
        // Tıklama olayını ekle
        cardContainer.addEventListener('click', flipCard);
        
        gameBoard.appendChild(cardContainer);
    });
}

// Kart tıklandığında çalışır
function flipCard() {
    // Tahta kilitliyse veya kart zaten açıksa/eşleşmişse bir şey yapma
    if (isBoardLocked || this.classList.contains('flipped') || this.classList.contains('matched')) {
        return;
    }

    this.classList.add('flipped'); // Kartı aç

    // Açılan kartı listeye ekle
    flippedCards.push(this);

    // İki kart açılmışsa kontrol et
    if (flippedCards.length === 2) {
        isBoardLocked = true; // Tahtayı kilitle (kullanıcı beklesin)
        setTimeout(checkForMatch, 1000); // 1 saniye sonra eşleşme kontrolü yap
    }
}

// Açılan iki kartın eşleşip eşleşmediğini kontrol eder
function checkForMatch() {
    const [card1, card2] = flippedCards;
    
    // Değerleri eşit mi?
    if (card1.dataset.value === card2.dataset.value) {
        // Eşleşme bulundu
        card1.classList.add('matched');
        card2.classList.add('matched');
        matchesFound++;
        
        // Tüm kartlar eşleşti mi? (8 çift * 2 = 16 kart / 2 = 8 eşleşme)
        if (matchesFound === cardValues.length) { 
            gameOver();
        }
    } else {
        // Eşleşme yok, kartları geri kapat
        card1.classList.remove('flipped');
        card2.classList.remove('flipped');
    }

    // Listeyi temizle ve tahtanın kilidini aç
    flippedCards = [];
    isBoardLocked = false;
}

// Oyun bittiğinde
function gameOver() {
    messageElement.textContent = '🎉 Tebrikler! Tüm kartları buldunuz! 🎉';
    restartButton.style.display = 'block';
}

// Yeniden başlatma butonu işlevi
restartButton.addEventListener('click', createBoard);

// Oyunu Başlat
createBoard();