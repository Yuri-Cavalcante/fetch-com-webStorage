const pegaEl = (id) => document.getElementById(id);

pegaEl('cep').addEventListener('blur', (evento) => {
    const elemento = evento.target;
    const cepInformado = elemento.value;

    if(!(cepInformado.length === 8))
        return;

    fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
        .then(Response => Response.json())
        .then(data => {
            if(!data.erro){
                pegaEl('estado').value = data.uf;
                pegaEl('cidade').value = data.localidade;
                pegaEl('bairro').value = data.bairro;
                pegaEl('logradouro').value = data.logradouro;
                pegaEl('numero').value = data.complemento;
            }else{
                alert('CEP não encontrado');
            }
        })
        .catch(Error => console.log('Erro ao buscar CEP:', Error));
})

pegaEl('cadastrar').addEventListener('click', () =>{
    const usu = pegaEl('usu').value;
    const senha = pegaEl('senha').value;
    const cep = pegaEl('cep').value;
    const estado = pegaEl('estado').value;
    const cidade = pegaEl('cidade').value;
    const bairro = pegaEl('bairro').value;
    const logradouro = pegaEl('logradouro').value;
    const numero = pegaEl('numero').value;


    console.log(usu);

    if(usu.length === 0 || senha.length === 0  || cep.length !== 8){
        alert('Preencha corretamenta seu nome, senha e CEP');
    }else{
        alert('Cadastro feito com sucesso');

        localStorage.setItem('usuario', usu);
        localStorage.setItem('senha', senha);
        localStorage.setItem('cep', cep);
        localStorage.setItem('estado', estado);
        localStorage.setItem('cidade', cidade);
        localStorage.setItem('bairro', bairro);
        localStorage.setItem('logradouro', logradouro);
        localStorage.setItem('numero', numero);
    }
})

function mudaTema(el){
    if(el.className === 'animaSlideS_E'){
        document.body.style.backgroundColor = 'black';

        document.body.style.color = 'white';

        pegaEl('container').style.backgroundColor = '#525252';

        document.querySelectorAll('input').forEach(input => {
            input.style.backgroundColor = 'gray';
            input.style.color = 'aliceblue';
        })
        
    }else if(el.className === 'animaSlideE_S'){
        document.body.style.backgroundColor = 'white';

        document.body.style.color = 'black';

        pegaEl('container').style.backgroundColor = '#c7c7c7';

        document.querySelectorAll('input').forEach(input => {
            input.style.backgroundColor = 'white';
            input.style.color = 'black';
        })
    }
}

document.addEventListener('DOMContentLoaded', () => {
    pegaEl('usu').value = localStorage.getItem('usuario');
    pegaEl('senha').value = localStorage.getItem('senha');
    pegaEl('cep').value = localStorage.getItem('cep');
    pegaEl('estado').value = localStorage.getItem('estado');
    pegaEl('cidade').value = localStorage.getItem('cidade');
    pegaEl('bairro').value = localStorage.getItem('bairro');
    pegaEl('logradouro').value = localStorage.getItem('logradouro');
    pegaEl('numero').value = localStorage.getItem('numero');

    let slide = pegaEl('slide');
    slide.className = localStorage.getItem('tema');
    mudaTema(slide);
})

pegaEl('btnModoEscuro').addEventListener(('click' || 'DOMContentLoaded'), () => {
    const el = pegaEl('slide');

    if(el.className === '' || el.className == 'animaSlideE_S'){
        el.className = 'animaSlideS_E';
        temaAtual = 'animaSlideS_E';
        localStorage.setItem('tema', temaAtual);
        mudaTema(el);
    }else{
        el.className = 'animaSlideE_S';
        temaAtual = 'animaSlideE_S';
        localStorage.setItem('tema', temaAtual);    
        mudaTema(el);
    }
})

pegaEl('btnLimpar').addEventListener('click', ()=> {
    document.querySelectorAll('input').forEach(input => {
        input.value = '';
        limpraLocal();
    })
})

function limpraLocal(exceto = ['tema']) {
    for (let i = 0; i < localStorage.length; i++){
        const chave = localStorage.key(i)

        if(!exceto.includes(chave)){
            localStorage.setItem(chave, '')
        }
    }
}
