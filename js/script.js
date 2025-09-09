document.addEventListener('DOMContentLoaded', () => {
    const fallingElements = document.querySelectorAll('.falling-elements .element');
    const formingSite = document.querySelector('.forming-site');

    function startFalling() {
        fallingElements.forEach((element, index) => {
            setTimeout(() => {
                element.style.animationDelay = `${index * 0.5}s`; // Intervalos entre as quedas
                element.classList.add('animate'); // Adiciona uma classe para ativar a animação CSS
            }, index * 500); // Delay para cada elemento cair
        });

        // Exemplo de modificar o site sendo formado
        setTimeout(() => {
            formingSite.style.backgroundColor = '#007bff';
            formingSite.style.borderRadius = '5px';
        }, fallingElements.length * 500 + 1000); // Após todos caírem
    }

    // Opcional: Iniciar a animação quando a seção estiver visível
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startFalling();
                observer.unobserve(entry.target); // Para de observar após a primeira vez
            }
        });
    });

    const servicesSection = document.getElementById('servicos');
    observer.observe(servicesSection);

    // Se quiser iniciar imediatamente após um delay:
    // setTimeout(startFalling, 1000);
});
const portfolioItems = document.querySelectorAll('.portfolio-item');
const portfolioIframe = document.getElementById('portfolioIframe');
const portfolioModalLabel = document.getElementById('portfolioModalLabel');
const portfolioModal = new bootstrap.Modal(document.getElementById('portfolioModal'));

portfolioItems.forEach(item => {
    item.addEventListener('click', function () {
        const siteUrl = this.dataset.siteUrl;
        const siteTitle = this.querySelector('.card-title').textContent;
        portfolioIframe.src = siteUrl;
        portfolioModalLabel.textContent = siteTitle;
        portfolioModal.show();
    });
});
document.addEventListener('DOMContentLoaded', function () {
    const removerCardBotao = document.querySelector('.painel-card .remover-card-individual');
    const destaqueSection = document.querySelector('.destaque');
    const cardsContainer = destaqueSection ? destaqueSection.querySelector('.row') : null;
    let cardsRemoviveisContainers = document.querySelectorAll('.removivel-card-container');
    const flipCards = document.querySelectorAll('.flip-card');
    const readicionarCardsBotao = document.getElementById('readicionar-cards');
    const body = document.querySelector('body');
    const animatedBackgroundClass = 'bg-animado-tech';

    // Aplica a classe diretamente no início para garantir que o estilo seja aplicado
    body.classList.add(animatedBackgroundClass);
    //body.style.backgroundSize = '400% 400%';
    //body.style.animation = `gradTech 6s ease-in-out infinite`;

    function applyBodyAnimation(color) {
        const animationClass = `bg-animado-${color.replace('#', '')}`;
        body.classList.remove(animatedBackgroundClass);
        body.classList.forEach(className => {
            if (className.startsWith('bg-animado-')) {
                body.classList.remove(className);
            }
        });
        body.classList.add(animationClass);
        body.style.backgroundColor = color; // Mantém a cor de fundo para transições suaves
        body.style.backgroundSize = '400% 400%'; // Garante que o tamanho do background está definido
        body.style.animation = `gradColor 6s ease-in-out infinite`; // Garante que a animação está definida
    }
function ativarBotaoTema() {
    const toggleButton = document.getElementById('toggle-theme');
    if (toggleButton) {
        toggleButton.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');

            if (document.body.classList.contains('dark-mode')) {
                localStorage.setItem('theme', 'dark');
            } else {
                localStorage.setItem('theme', 'light');
            }
        });
    }
}

    let modoRemoverAtivo = false;
    let cardsRemovidos = [];

    // Oculta o botão de readicionar inicialmente
    if (readicionarCardsBotao) {
        readicionarCardsBotao.style.display = 'none';
    }

    if (removerCardBotao) {
        removerCardBotao.addEventListener('click', function () {
            modoRemoverAtivo = true;
            alert('Clique no card que você deseja remover.');
            cardsRemoviveisContainers.forEach(container => {
                container.classList.add('remover-ativo');
                container.style.cursor = 'pointer';
           ativarBotaoTema(); // <-- Reativa o botão de tema
        
            });
        });
    }

    function handleCardRemoval(event) {
        if (modoRemoverAtivo) {
            const cardToRemove = event.currentTarget;
            const cardContainer = cardToRemove.closest('.removivel-card-container');
            if (cardContainer) {
                cardsRemovidos.push(cardContainer.cloneNode(true));
                cardContainer.remove();
            }
            modoRemoverAtivo = false;
            cardsRemoviveisContainers.forEach(container => {
                container.classList.remove('remover-ativo');
                container.style.cursor = 'default';
            });

            // Exibe o botão de readicionar se algum card foi removido
            if (cardsRemovidos.length > 0 && readicionarCardsBotao) {
                readicionarCardsBotao.style.display = 'block';
            }
        }
    }

    cardsRemoviveisContainers.forEach(container => {
        container.addEventListener('click', handleCardRemoval);
    });

    if (readicionarCardsBotao && cardsContainer) {
        readicionarCardsBotao.addEventListener('click', function () {
            cardsRemovidos.forEach(cardContainerClone => {
                cardContainerClone.classList.remove('remover-ativo');
                cardsContainer.appendChild(cardContainerClone);

                const flipCardElement = cardContainerClone.querySelector('.flip-card');
                if (flipCardElement) {
                    flipCardElement.addEventListener('mouseenter', function () {
                        this.querySelector('.flip-card-inner').style.transform = 'rotateY(180deg)';
                    });
                    flipCardElement.addEventListener('mouseleave', function () {
                        this.querySelector('.flip-card-inner').style.transform = 'rotateY(0deg)';
                    });
                }

                const colorButtons = cardContainerClone.querySelectorAll('.identidade-card .flip-card-back button[data-bg-color]');
                colorButtons.forEach(button => {
                    button.addEventListener('click', function () {
                        const bgColor = this.getAttribute('data-bg-color');
                        const animationClass = `bg-animado-${bgColor.replace('#', '')}`;

                        body.classList.remove(animatedBackgroundClass);
                        body.classList.forEach(className => {
                            if (className.startsWith('bg-animado-')) {
                                body.classList.remove(className);
                            }
                        });

                        body.classList.add(animationClass);
                        body.style.backgroundColor = bgColor;
                        body.style.backgroundSize = '400% 400%';
                        body.style.animation = `gradColor 6s ease-in-out infinite`;
                    });
                });

                cardContainerClone.addEventListener('click', handleCardRemoval);
            });
            cardsRemovidos = [];
            readicionarCardsBotao.style.display = 'none';
            cardsRemoviveisContainers = document.querySelectorAll('.removivel-card-container');
        });
    }

    flipCards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.querySelector('.flip-card-inner').style.transform = 'rotateY(180deg)';
        });
        card.addEventListener('mouseleave', function () {
            this.querySelector('.flip-card-inner').style.transform = 'rotateY(0deg)';
        });
    });

    // Aplica a animação de cor de fundo ao body
    // const corInicial = '#f1f5f9';
    // applyBodyAnimation(corInicial);

    // Seleciona os botões de mudança de cor
    const botoesMudaCor = document.querySelectorAll('[data-bg-color]');
    botoesMudaCor.forEach(botao => {
        botao.addEventListener('click', function () {
            const corSelecionada = this.getAttribute('data-bg-color');
            applyBodyAnimation(corSelecionada);
        });
    });
});

// Animação ao passar o mouse (mouseover)
document.addEventListener('mouseover', function (event) {
    const seoCard = event.target.closest('.seo-card');
    if (seoCard) {
        const posicaoElement = seoCard.querySelector('.posicao-site');
        if (!posicaoElement) return;

        // Impede rodar múltiplas vezes se já estiver animando
        if (seoCard.classList.contains('animando')) return;

        seoCard.classList.add('animando');

        let posicao = 20;
        const intervalo = setInterval(() => {
            posicao--;
            posicaoElement.textContent = `Posição: ${posicao}`;
            if (posicao <= 1) {
                clearInterval(intervalo);
                posicaoElement.classList.add('posicao-top');
            }
        }, 300);

        // Salvar o intervalo no próprio card para poder limpar depois
        seoCard.dataset.intervaloId = intervalo;
    }
});

// Resetar ao sair do mouse (mouseout)
document.addEventListener('mouseout', function (event) {
    const seoCard = event.target.closest('.seo-card');
    if (seoCard) {
        const posicaoElement = seoCard.querySelector('.posicao-site');
        if (!posicaoElement) return;

        seoCard.classList.remove('animando');
        posicaoElement.textContent = 'Posição: 20';
        posicaoElement.classList.remove('posicao-top');

        // Limpa o intervalo caso o mouse saia antes de chegar no topo
        const intervaloId = seoCard.dataset.intervaloId;
        if (intervaloId) {
            clearInterval(intervaloId);
            delete seoCard.dataset.intervaloId;
        }
    }
});


const compatibilidadeCard = document.querySelector('.compatibilidade-card');
const dispositivosContainer = compatibilidadeCard.querySelector('.dispositivos-container');
let estado = 'desktop';

compatibilidadeCard.addEventListener('mouseenter', () => {
    if (estado === 'desktop') {
        estado = 'tablet';
        // Animação para tablet
        const tabletElement = dispositivosContainer.querySelector('.tablet');
        tabletElement.style.opacity = 1;
        tabletElement.style.top = '0px';
        tabletElement.style.left = '25%';

        const desktopElement = dispositivosContainer.querySelector('.desktop');
        desktopElement.style.width = '80%';
        desktopElement.style.height = '80%';
        desktopElement.style.left = '0%';

    } else if (estado === 'tablet') {
        estado = 'smartphone';
        // Animação para smartphone
        const smartphoneElement = dispositivosContainer.querySelector('.smartphone');
        smartphoneElement.style.opacity = 1;
        smartphoneElement.style.top = '20px';
        smartphoneElement.style.left = '50%';

        const tabletElement = dispositivosContainer.querySelector('.tablet');
        tabletElement.style.width = '50%';
        tabletElement.style.height = '70%';
        tabletElement.style.left = '0%';

    } else {
        estado = 'desktop'
        const desktopElement = dispositivosContainer.querySelector('.desktop');
        desktopElement.style.width = '100%';
        desktopElement.style.height = '100%';
        desktopElement.style.left = '0%';

        const smartphoneElement = dispositivosContainer.querySelector('.smartphone');
        smartphoneElement.style.opacity = 0;
        smartphoneElement.style.top = '80px';
        smartphoneElement.style.left = '80%';
    }
});
document.addEventListener('DOMContentLoaded', function () {
    // ... (Seu código JavaScript existente aqui) ...

    // Lógica para a animação da linha do tempo
    const timelineItems = document.querySelectorAll('.timeline-item');

    function checkTimelineAnimation() {
        timelineItems.forEach(item => {
            const itemTop = item.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            // Se o item estiver visível na tela
            if (itemTop < windowHeight - 100) { // 100px de offset para começar a animar antes de chegar no topo
                item.classList.add('animate');
            } else {
                item.classList.remove('animate'); // Remove a classe se sair da tela (opcional, para re-animar ao rolar para cima/baixo)
            }
        });
    }

    // Adiciona o listener de scroll
    window.addEventListener('scroll', checkTimelineAnimation);

    // Chama a função uma vez no carregamento para animar os itens visíveis inicialmente
    checkTimelineAnimation();

    // Certifique-se de que a lógica para o card "Experiência Única" (hover)
    // ainda esteja presente e funcionando, se desejar manter.
    // O código abaixo é apenas um exemplo de como seria a parte dos botões de cor
    // se você ainda os tivesse no card Identidade Visual.
    // Se você removeu os botões de cor do card Identidade Visual,
    // pode remover essa parte do código.

    // Seleciona os botões de mudança de cor (se ainda existirem no HTML)
    const botoesMudaCor = document.querySelectorAll('[data-bg-color]');
    botoesMudaCor.forEach(botao => {
        botao.addEventListener('click', function () {
            const corSelecionada = this.getAttribute('data-bg-color');
            // Certifique-se de que 'applyBodyAnimation' esteja definida no escopo principal
            // ou adaptada para este novo contexto, se necessário.
            // applyBodyAnimation(corSelecionada);
        });
    });
});
document.addEventListener('DOMContentLoaded', function () {
    const changingSlogan = document.getElementById('changing-slogan');
    const slogans = [
        "CRIATIVIDADE",
        "INOVAÇÃO",
        "FUNCIONALIDADE",
        "DESIGN",
        "RESULTADOS"
    ];
    let sloganIndex = 0;

    function updateSlogan() {
        if (!changingSlogan) return; // Garante que o elemento existe

        // Esconde o texto atual
        changingSlogan.classList.remove('is-visible');

        // Espera a transição de saída e então atualiza o texto e o mostra
        setTimeout(() => {
            sloganIndex = (sloganIndex + 1) % slogans.length;
            changingSlogan.textContent = slogans[sloganIndex];
            changingSlogan.classList.add('is-visible');
        }, 800); // Tempo da transição CSS (0.5s)
    }

    // Exibe o slogan inicial
    if (changingSlogan) {
        changingSlogan.textContent = slogans[sloganIndex];
        changingSlogan.classList.add('is-visible');
    }

    // Inicia a troca de slogans a cada 3 segundos
    setInterval(updateSlogan, 2200); // Troca a cada 3 segundos (3000ms)
});
const body = document.body;

// Verifica se tem tema salvo
if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
}

// Delegação de evento
document.addEventListener('click', function (event) {
    if (event.target && event.target.id === 'toggle-theme') {
        body.classList.toggle('dark-mode');

        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
    }
});

document.addEventListener('mouseover', function (event) {
    const experienciaCard = event.target.closest('.experiencia-card');
    if (experienciaCard) {
        const etapaElement = experienciaCard.querySelector('.etapa-site');
        if (!etapaElement) return;

        if (experienciaCard.classList.contains('animando')) return;
        experienciaCard.classList.add('animando');

        const etapas = [
            '⌛ Iniciando projeto...',
            '✔️ Definindo layout...',
            '✔️ Inserindo imagens...',
            '✔️ Criando páginas...',
            '✔️ Otimizando para SEO...',
            '🚀 Seu site está pronto!'
        ];

        let index = 0;
        etapaElement.textContent = etapas[index] + '\n';

        const intervalo = setInterval(() => {
            index++;
            if (index < etapas.length) {
                etapaElement.textContent += etapas[index] + '\n';
            } else {
                clearInterval(intervalo);
            }
        }, 800); // Tempo entre as linhas

        experienciaCard.dataset.intervaloId = intervalo;
    }
});
document.addEventListener('mouseout', function (event) {
    const experienciaCard = event.target.closest('.experiencia-card');
    if (experienciaCard) {
        const etapaElement = experienciaCard.querySelector('.etapa-site');
        if (!etapaElement) return;

        experienciaCard.classList.remove('animando');
        etapaElement.textContent = 'Passe o mouse para iniciar...\n';

        const intervaloId = experienciaCard.dataset.intervaloId;
        if (intervaloId) {
            clearInterval(intervaloId);
            delete experienciaCard.dataset.intervaloId;
        }
    }
});
const textoBlog = "Crie conteúdos incríveis, atraia visitantes e fidelize clientes com nosso blog integrado.";


document.addEventListener('mouseleave', function(event) {
  const blogCard = event.target.closest('.blog-card');
  if (blogCard) {
    const typedText = blogCard.querySelector('#typed-text');
    if (!typedText) return;

    blogCard.classList.remove('typing');
    typedText.textContent = '';

    const intervalId = blogCard.dataset.intervalId;
    if (intervalId) {
      clearInterval(intervalId);
      delete blogCard.dataset.intervalId;
    }
  }
});document.querySelectorAll('.quiz-card .quiz-opcoes button').forEach(botao => {
  botao.addEventListener('click', function() {
    const resposta = this.dataset.resposta;
    const cardBack = this.closest('.flip-card-back');
    const respostaEl = cardBack.querySelector('.quiz-resposta');
    const reiniciarBtn = cardBack.querySelector('#quiz-reiniciar');
    const opcoes = cardBack.querySelector('.quiz-opcoes');

    let textoResposta = '';

    switch (resposta) {
      case 'iniciante':
        textoResposta = 'Ótimo começo! Podemos criar um site simples e funcional para você.';
        break;
      case 'intermediario':
        textoResposta = 'Legal! Vamos otimizar seu site para engajamento e conversão.';
        break;
      case 'avancado':
        textoResposta = 'Excelente! Podemos adicionar funcionalidades avançadas e personalizadas.';
        break;
    }

    respostaEl.textContent = textoResposta;
    opcoes.style.display = 'none';
    reiniciarBtn.classList.remove('d-none');
  });
});

document.querySelectorAll('.quiz-card #quiz-reiniciar').forEach(btn => {
  btn.addEventListener('click', function() {
    const cardBack = this.closest('.flip-card-back');
    const respostaEl = cardBack.querySelector('.quiz-resposta');
    const opcoes = cardBack.querySelector('.quiz-opcoes');

    respostaEl.textContent = '';
    opcoes.style.display = 'flex';
    this.classList.add('d-none');
  });
});
const swiper = new Swiper(".metodologia-swiper", {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true, // Loop infinito
    autoplay: {
        delay: 2500, // Tempo entre os slides (em ms)
        disableOnInteraction: false, // Continua após interação
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    breakpoints: {
        576: {
            slidesPerView: 1.2,
        },
        768: {
            slidesPerView: 2,
        },
        992: {
            slidesPerView: 3,
        },
        1200: {
            slidesPerView: 3.5,
        },
    },
});


window.addEventListener("load", () => {
    const loader = document.querySelector(".loader");
    loader.style.opacity = "0";
    loader.style.visibility = "hidden";
});
const links = document.querySelectorAll('a');


const targets = document.querySelectorAll('[data-animar]');

function animarScroll() {
    const windowTop = window.scrollY + (window.innerHeight * 0.85);
    targets.forEach(element => {
        if (windowTop > element.offsetTop) {
            element.classList.add('animado');
        } else {
            element.classList.remove('animado');
        }
    });
}

window.addEventListener('scroll', animarScroll);
