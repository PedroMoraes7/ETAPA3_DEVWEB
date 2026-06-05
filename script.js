const loginScreen = document.getElementById("loginScreen");
const painelSistema = document.getElementById("painelSistema");

const btnConsulta = document.getElementById("btnConsulta");
const btnClientes = document.getElementById("btnClientes");
const btnSair = document.getElementById("btnSair");

const telaConsulta = document.getElementById("consulta");
const telaClientes = document.getElementById("clientes");

const listaClientes = document.getElementById("listaClientes");

let clientes =
JSON.parse(localStorage.getItem("clientes")) || [];

atualizarTabela();

document
.getElementById("formLogin")
.addEventListener("submit", function(e){

    e.preventDefault();

    loginScreen.classList.add("hidden");
    painelSistema.classList.remove("hidden");
});

btnConsulta.addEventListener("click", function(){

    telaConsulta.classList.remove("hidden");
    telaClientes.classList.add("hidden");

});

btnClientes.addEventListener("click", function(){

    telaClientes.classList.remove("hidden");
    telaConsulta.classList.add("hidden");

});

btnSair.addEventListener("click", function(){

    painelSistema.classList.add("hidden");
    loginScreen.classList.remove("hidden");

});

document
.getElementById("formConsulta")
.addEventListener("submit", buscarCEP);

async function buscarCEP(e){

    e.preventDefault();

    const cpf =
    document.getElementById("cpfCliente").value;

    const nome =
    document.getElementById("nomeCliente").value;

    const cep =
    document.getElementById("cep").value.replace("-","");

    const erro =
    document.getElementById("erro");

    erro.innerHTML = "";

    if(cep.length !== 8){

        erro.innerHTML = "CEP inválido";
        return;
    }

    try{

        const resposta =
        await fetch(`https://viacep.com.br/ws/${cep}/json/`);

        const dados =
        await resposta.json();

        if(dados.erro){

            erro.innerHTML = "CEP não encontrado";
            return;
        }

        document.getElementById("logradouro").innerHTML =
        dados.logradouro;

        document.getElementById("bairro").innerHTML =
        dados.bairro;

        document.getElementById("cidade").innerHTML =
        dados.localidade;

        document.getElementById("estado").innerHTML =
        dados.uf;

       const cliente = {

        nome: nome,
        cpf: cpf,
        cep: cep,
        cidade: dados.localidade,
        data: new Date().toLocaleString("pt-BR")

};

        clientes.push(cliente);

        localStorage.setItem(
            "clientes",
            JSON.stringify(clientes)
        );

        atualizarTabela();

    }
    catch(error){

        erro.innerHTML =
        "Erro ao consultar API";

        console.log(error);

    }

}

function atualizarTabela(){

    listaClientes.innerHTML = "";

    clientes.forEach((cliente, index) => {

        listaClientes.innerHTML += `
        <tr>
            <td>${cliente.nome}</td>
            <td>${cliente.cpf}</td>
            <td>${cliente.cep}</td>
            <td>${cliente.cidade}</td>
            <td>${cliente.data}</td>
            <td>
                <button
                    class="remover"
                    onclick="removerCliente(${index})">
                    Remover
                </button>
            </td>
        </tr>
        `;

    });

}

function removerCliente(index){

    clientes.splice(index,1);

    localStorage.setItem(
        "clientes",
        JSON.stringify(clientes)
    );

    atualizarTabela();

    const cliente = {

    nome: nome,
    cpf: cpf,
    cep: cep,
    cidade: dados.localidade,
    data: new Date().toLocaleString("pt-BR")

};

clientes.push(cliente);

localStorage.setItem(
    "clientes",
    JSON.stringify(clientes)
);

atualizarTabela();

}