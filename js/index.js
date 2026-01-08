// index.js

// Menu Hambúrguer Responsivo
document.addEventListener('DOMContentLoaded', function() {
    const hamburgerIcon = document.getElementById('hamburgerIcon');
    const mainNav = document.getElementById('mainNav');
    
    if (hamburgerIcon && mainNav) {
        hamburgerIcon.addEventListener('click', function() {
            mainNav.classList.toggle('responsive');
        });
    }
    
    // Fechar menu ao clicar em um link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (mainNav && mainNav.classList.contains('responsive')) {
                mainNav.classList.remove('responsive');
            }
        });
    });
    
    // Validação de CPF
    function validarCPF(cpf) {
        cpf = cpf.replace(/[^\d]+/g, '');
        
        if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) {
            return false;
        }
        
        let soma = 0;
        for (let i = 0; i < 9; i++) {
            soma += parseInt(cpf.charAt(i)) * (10 - i);
        }
        
        let resto = soma % 11;
        let digitoVerificador1 = resto < 2 ? 0 : 11 - resto;
        
        if (digitoVerificador1 !== parseInt(cpf.charAt(9))) {
            return false;
        }
        
        soma = 0;
        for (let i = 0; i < 10; i++) {
            soma += parseInt(cpf.charAt(i)) * (11 - i);
        }
        
        resto = soma % 11;
        let digitoVerificador2 = resto < 2 ? 0 : 11 - resto;
        
        return digitoVerificador2 === parseInt(cpf.charAt(10));
    }
    
    // Validação de Telefone Brasileiro
    function validarTelefone(telefone) {
        telefone = telefone.replace(/[^\d]+/g, '');
        
        // Verifica se tem entre 10 e 11 dígitos (com DDD)
        if (telefone.length < 10 || telefone.length > 11) {
            return false;
        }
        
        // Verifica se o DDD é válido (11, 12, 13, etc.)
        const ddd = parseInt(telefone.substring(0, 2));
        if (ddd < 11 || ddd > 99) {
            return false;
        }
        
        return true;
    }
    
    // Formatação de CPF
    function formatarCPF(cpf) {
        cpf = cpf.replace(/\D/g, '');
        cpf = cpf.replace(/(\d{3})(\d)/, '$1.$2');
        cpf = cpf.replace(/(\d{3})(\d)/, '$1.$2');
        cpf = cpf.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
        return cpf;
    }
    
    // Formatação de Telefone
    function formatarTelefone(telefone) {
        telefone = telefone.replace(/\D/g, '');
        
        if (telefone.length === 11) {
            telefone = telefone.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
        } else if (telefone.length === 10) {
            telefone = telefone.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
        }
        
        return telefone;
    }
    
    // Aplicar validação ao formulário de recrutamento
    const formularioRecrutamento = document.getElementById('formRecrutamento');
    
    if (formularioRecrutamento) {
        // Formatação automática do CPF
        const cpfInput = document.getElementById('cpf');
        if (cpfInput) {
            cpfInput.addEventListener('input', function() {
                this.value = formatarCPF(this.value);
            });
        }
        
        // Formatação automática do Telefone
        const telefoneInput = document.getElementById('telefone');
        if (telefoneInput) {
            telefoneInput.addEventListener('input', function() {
                this.value = formatarTelefone(this.value);
            });
        }
        
        // Validação no envio do formulário
        formularioRecrutamento.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let formularioValido = true;
            
            // Validar CPF
            const cpf = cpfInput.value.replace(/\D/g, '');
            const erroCpf = document.getElementById('erro-cpf');
            
            if (!validarCPF(cpf)) {
                cpfInput.classList.add('erro');
                erroCpf.style.display = 'block';
                formularioValido = false;
            } else {
                cpfInput.classList.remove('erro');
                erroCpf.style.display = 'none';
            }
            
            // Validar Telefone
            const telefone = telefoneInput.value.replace(/\D/g, '');
            const erroTelefone = document.getElementById('erro-telefone');
            
            if (!validarTelefone(telefone)) {
                telefoneInput.classList.add('erro');
                erroTelefone.style.display = 'block';
                formularioValido = false;
            } else {
                telefoneInput.classList.remove('erro');
                erroTelefone.style.display = 'none';
            }
            
            if (formularioValido) {
                alert('TRANSMISSÃO CONCLUÍDA!\nSuas credenciais foram recebidas pelo Comando Central.\nAguarde contato para próximas instruções.');
                this.reset();
            }
        });
    }
    
    // FUNCIONALIDADE 1: Modo Noturno/Dia
    const toggleModo = document.createElement('button');
    toggleModo.textContent = '∆ MODO DIA';
    toggleModo.className = 'botao-comando secundario';
    toggleModo.style.marginLeft = '10px';
    toggleModo.style.marginBottom = '10px';
    
    toggleModo.addEventListener('click', function() {
        document.body.classList.toggle('modo-dia');
        
        if (document.body.classList.contains('modo-dia')) {
            this.textContent = '◊ MODO NOTURNO';
            // Cores do modo dia
            document.documentElement.style.setProperty('--cor-primaria', '#e0e0e0');
            document.documentElement.style.setProperty('--cor-secundaria', '#a0a0a0');
            document.documentElement.style.setProperty('--cor-destaque', '#0066cc');
            document.documentElement.style.setProperty('--cor-texto', '#333333');
            document.documentElement.style.setProperty('--cor-fundo', '#f5f5f5');
            document.documentElement.style.setProperty('--cor-borda', '#cccccc');
        } else {
            this.textContent = '∆ MODO DIA';
            // Cores do modo noturno (padrão)
            document.documentElement.style.setProperty('--cor-primaria', '#0a1128');
            document.documentElement.style.setProperty('--cor-secundaria', '#1c3879');
            document.documentElement.style.setProperty('--cor-destaque', '#00f3ff');
            document.documentElement.style.setProperty('--cor-texto', '#e0e0e0');
            document.documentElement.style.setProperty('--cor-fundo', '#0d1b2a');
            document.documentElement.style.setProperty('--cor-borda', '#1e3a5f');
        }
    });
    
    // Adicionar botão de toggle ao header
    const headerContainer = document.querySelector('.header-comando .container');
    if (headerContainer) {
        headerContainer.appendChild(toggleModo);
    }
    
    // FUNCIONALIDADE 2: Contador de Visitantes
    const contadorVisitantes = document.createElement('div');
    contadorVisitantes.className = 'contador-visitantes';
    
    let visitas = localStorage.getItem('visitasExploradorX') || 0;
    visitas = parseInt(visitas) + 1;
    localStorage.setItem('visitasExploradorX', visitas);
    
    contadorVisitantes.textContent = `VISITAS: ${visitas}`;
    document.body.appendChild(contadorVisitantes);
    
    // FUNCIONALIDADE 3: Efeito de Digitação
    const elementosParaDigitar = document.querySelectorAll('.paragrafo-destaque');
    
    elementosParaDigitar.forEach(elemento => {
        const textoOriginal = elemento.textContent;
        elemento.textContent = '';
        elemento.style.minHeight = '80px';
        
        let i = 0;
        const velocidade = 30; // ms por caractere
        
        function digitar() {
            if (i < textoOriginal.length) {
                elemento.textContent += textoOriginal.charAt(i);
                i++;
                setTimeout(digitar, velocidade);
            }
        }
        
        // Iniciar digitação quando o elemento estiver visível
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(digitar, 500);
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(elemento);
    });
    
    // Efeito de brilho nos botões
    const botoesGlow = document.querySelectorAll('.glow-button');
    botoesGlow.forEach(botao => {
        botao.addEventListener('mouseenter', function() {
            this.style.animation = 'glow 0.5s infinite alternate';
        });
        
        botao.addEventListener('mouseleave', function() {
            this.style.animation = 'glow 2s infinite alternate';
        });
    });
});