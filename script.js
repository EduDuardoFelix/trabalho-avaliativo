/* ===== Mensagem de boas-vindas ===== */
window.addEventListener("load", () => {
    // Espera meio segundo e mostra uma mensagem ao entrar na página
    setTimeout(() => {
        alert("🏁 Bem-vindo ao mundo da Fórmula 1! Prepare-se para sentir a velocidade!");
    }, 500);
});

/* ===== Curiosidades da Fórmula 1 ===== */
// Lista de frases com curiosidades
const curiosidades = [
    "Um carro de F1 pode ir de 0 a 200 km/h e voltar a 0 em menos de 5 segundos!",
    "Os pneus de F1 atingem temperaturas de até 120°C durante uma corrida.",
    "O volante de um carro de F1 pode custar mais de 100 mil dólares.",
    "Lewis Hamilton é um dos pilotos mais vitoriosos da história, com mais de 100 vitórias.",
    "O recorde de pit stop mais rápido é de apenas 1,82 segundos, feito pela Red Bull."
];

// Pega os elementos do HTML
const btn = document.getElementById("btnCuriosidade");
const texto = document.getElementById("curiosidade");

/* ===== Evento de clique no botão ===== */
btn.addEventListener("click", () => {
    // Gera um número aleatório para escolher uma curiosidade
    const aleatorio = Math.floor(Math.random() * curiosidades.length);

    // Exibe a curiosidade escolhida
    texto.textContent = curiosidades[aleatorio];
});
