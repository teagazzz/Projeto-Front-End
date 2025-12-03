        document.addEventListener('DOMContentLoaded', function() {
            const form = document.querySelector("form");
            const nome = document.getElementById("nome");
            const email = document.getElementById("email");
            const senha = document.getElementById("senha");
            const confirma = document.getElementById("confirma");
            const erro = document.getElementById("erro");

            confirma.addEventListener('input', function() {
                if (senha.value !== confirma.value && confirma.value.length > 0) {
                    confirma.style.borderColor = '#e74c3c';
                } else {
                    confirma.style.borderColor = '#2ecc71';
                }
            });

            form.addEventListener("submit", (e) => {
                e.preventDefault();
                erro.classList.remove("mostrar");
                
                let mensagensErro = [];

                if (!nome.value.trim()) {
                    nome.style.borderColor = '#e74c3c';
                    mensagensErro.push("O nome é obrigatório");
                } else {
                    nome.style.borderColor = '#2ecc71';
                }

                if (!email.value.trim()) {
                    email.style.borderColor = '#e74c3c';
                    mensagensErro.push("O e-mail é obrigatório");
                } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
                    email.style.borderColor = '#e74c3c';
                    mensagensErro.push("E-mail inválido");
                } else {
                    email.style.borderColor = '#2ecc71';
                }

                if (senha.value.length < 6) {
                    senha.style.borderColor = '#e74c3c';
                    mensagensErro.push("A senha precisa ter pelo menos 6 caracteres");
                } else {
                    senha.style.borderColor = '#2ecc71';
                }

                if (senha.value !== confirma.value) {
                    confirma.style.borderColor = '#e74c3c';
                    mensagensErro.push("As senhas não coincidem");
                } else if (confirma.value.length > 0) {
                    confirma.style.borderColor = '#2ecc71';
                }

                if (mensagensErro.length > 0) {
                    erro.textContent = mensagensErro.join(". ");
                    erro.classList.add("mostrar");
                    window.scrollTo({
                        top: 0,
                        behavior: 'smooth'
                    });
                } else {
                    form.style.opacity = '0.7';
                    form.querySelector('button').textContent = 'Entrando...';
                    
                    setTimeout(() => {
                        alert('Login realizado com sucesso! (Simulação)');
                        form.reset();
                        form.style.opacity = '1';
                        form.querySelector('button').textContent = 'Acessar Conta';
                        [nome, email, senha, confirma].forEach(input => {
                            input.style.borderColor = '#ddd';
                        });
                    }, 1500);
                }
            });

            [nome, email, senha, confirma].forEach(input => {
                input.addEventListener('input', function() {
                    if (this.style.borderColor === 'rgb(231, 76, 60)') {
                        this.style.borderColor = '#ddd';
                    }
                });
            });
        });