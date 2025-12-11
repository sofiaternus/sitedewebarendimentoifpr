// 1. CLICAR NO PROFESSOR
function escolherProfessor(nome) {
    document.getElementById('professor').value = nome;
}

// 2. AGENDAR
function agendar() {
    var professor = document.getElementById('professor').value;
    var aluno = document.getElementById('aluno').value;
    var horario = document.getElementById('horario').value;
    var assunto = document.getElementById('assunto').value;
    
    if (!professor) {
        alert('Escolha um professor!');
        return;
    }
    
    alert('Agendado com sucesso!');
    document.getElementById('form-agendamento').reset();
}

// 3. ENVIAR DÚVIDA
function enviarDuvida() {
    var duvida = document.getElementById('duvida-rapida').value;
    
    if (!duvida) {
        alert('Escreva algo!');
        return;
    }
    
    alert('Dúvida enviada!');
    document.getElementById('duvida-rapida').value = '';
}