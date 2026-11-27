// 1. Seleciona todos os botões e painéis de conteúdo
const botoesAbas = document.querySelectorAll('.tab-btn');
const paineisAbas = document.querySelectorAll('.tab-pane');

// Função para ativar uma aba específica
function ativarAba(botao) {
    const alvoId = botao.getAttribute('data-target');
    const painelAlvo = document.getElementById(alvoId);

    // Desativa todas as abas e painéis
    botoesAbas.forEach((btn) => {
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
    });

    paineisAbas.forEach((pane) => {
        pane.classList.remove('active');
        pane.setAttribute('aria-hidden', 'true');
    });

    // Ativa o botão selecionado
    botao.classList.add('active');
    botao.setAttribute('aria-selected', 'true');

    // Ativa o painel de conteúdo correspondente
    if (painelAlvo) {
        painelAlvo.classList.add('active');
        painelAlvo.setAttribute('aria-hidden', 'false');
    }

    // Garante que a aba ativada fique visível confortavelmente
    botao.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest'
    });
}

// ==========================================
// 2. SCROLLSPY (MARCADOR ATIVO NO HEADER)
// ==========================================
const secoes = document.querySelectorAll('section[id], footer[id]');
const linksMenu = document.querySelectorAll('header ul a');

const observadorSecoes = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            const idAtual = entrada.target.getAttribute('id');

            // Remove o marcador amarelo de todos os links
            linksMenu.forEach((link) => link.classList.remove('active'));

            // Se a seção atual tiver um link correspondente no menu (ex: #sobre), ativa ele
            const linkCorrespondente = document.querySelector(`header ul a[href="#${idAtual}"]`);
            if (linkCorrespondente) {
                linkCorrespondente.classList.add('active');
            }
        }
    });
}, {
    // Define a "zona de leitura" no meio da tela para trocar o marcador no momento certo
    rootMargin: '-35% 0px -55% 0px'
});

// Inicia a observação em cada seção e no rodapé
secoes.forEach((secao) => observadorSecoes.observe(secao));

// 3. Adiciona o evento de clique a cada botão
botoesAbas.forEach((botao, index) => {
    botao.addEventListener('click', () => {
        ativarAba(botao);
    });

    // Suporte à navegação por teclado (Setas esquerda/direita)
    botao.addEventListener('keydown', (e) => {
        let novoIndex = index;
        if (e.key === 'ArrowRight') {
            novoIndex = (index + 1) % botoesAbas.length;
            botoesAbas[novoIndex].focus();
            ativarAba(botoesAbas[novoIndex]);
        } else if (e.key === 'ArrowLeft') {
            novoIndex = (index - 1 + botoesAbas.length) % botoesAbas.length;
            botoesAbas[novoIndex].focus();
            ativarAba(botoesAbas[novoIndex]);
        }
    });
});

// 3. Botão de Copiar E-mail com Feedback Visual (Toast)
const btnCopiar = document.getElementById('btn-copiar');
const toastCopiado = document.getElementById('toast-copiado');
const emailTexto = 'saraalexina33@gmail.com';
let timerToast = null;

if (btnCopiar && toastCopiado) {
    btnCopiar.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(emailTexto);
        } catch (err) {
            // Fallback para navegadores com restrição na Clipboard API
            const tempInput = document.createElement('textarea');
            tempInput.value = emailTexto;
            tempInput.style.position = 'fixed';
            tempInput.style.opacity = '0';
            document.body.appendChild(tempInput);
            tempInput.select();
            document.execCommand('copy');
            document.body.removeChild(tempInput);
        }

        toastCopiado.classList.add('show');
        if (timerToast) clearTimeout(timerToast);
        timerToast = setTimeout(() => {
            toastCopiado.classList.remove('show');
        }, 2500);
    });
}

// ==========================================
// 4. NAVEGAÇÃO SUAVE E CENTRALIZADA DO MENU
// ==========================================
const linksNavegacao = document.querySelectorAll('header nav a[href^="#"]');

linksNavegacao.forEach((link) => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (!href || href === '#') return;

        const alvo = document.querySelector(href);
        if (!alvo) return;

        e.preventDefault();

        const cabecalho = document.querySelector('header');
        const alturaCabecalho = cabecalho ? cabecalho.offsetHeight : 70;
        const alturaJanela = window.innerHeight;
        const rectAlvo = alvo.getBoundingClientRect();
        const alturaAlvo = alvo.offsetHeight;
        const espacoDisponivel = alturaJanela - alturaCabecalho;

        let posicaoFinal;

        // Se a seção couber confortavelmente na tela visível, centraliza perfeitamente
        if (alturaAlvo < espacoDisponivel) {
            const espacoSobra = (espacoDisponivel - alturaAlvo) / 2;
            posicaoFinal = window.scrollY + rectAlvo.top - alturaCabecalho - espacoSobra;
        } else {
            // Se for mais alta que a viewport, alinha com margem confortável abaixo do header
            posicaoFinal = window.scrollY + rectAlvo.top - alturaCabecalho - 15;
        }

        // Limita a rolagem para os limites válidos da página
        const maxScroll = document.documentElement.scrollHeight - alturaJanela;
        posicaoFinal = Math.max(0, Math.min(posicaoFinal, maxScroll));

        window.scrollTo({
            top: posicaoFinal,
            behavior: 'smooth'
        });

        // Atualiza a URL sem causar salto
        history.pushState(null, '', href);
    });
});


