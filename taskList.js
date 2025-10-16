/*   
    IIFE

    (() => {
        ** conteúdo do JS **
    }) ()

    Usamos a estrutura acima para remover todo o nosso desenvolvimento
    do escopo Global. Se todo nosso desenvolvimento estiver em escopo
    global, podemos ver toda regra de negócio sendo executada dentro
    do INSPECIONAR, mas não queremos expor nossas regras de negócio,

*/

(() => {

// Quando vamos chamar um data atribute usamos sempre o colchetes [] e não ponto
const newTask = document.querySelector('[data-form-button]');

// Variável que contém a função de manipulação do DOM.
const createTask = (event) => {
    
    //Usado para forçar o formulário a não recarregar a página.
    event.preventDefault(); 

    const list = document.querySelector('[data-list]'); // <ul>
    const input = document.querySelector('[data-form-input]'); // <input>
    const valueInput = input.value;

    // Cria um elemento <li> dentro da constante task.
    const task = document.createElement('li'); 
    const content = `<p class="content">${valueInput}</p>`;

    // Estilizando com a class CSS .task nosso elemento <li>
    task.classList.add('task');

    // A task <li> recebe o content <p> com o valor do input
    task.innerHTML = content;
    
    task.appendChild(FinishButton());
    task.appendChild(DeleteButton());

    // Declara que <ul> é pai (contém) <li> - usamos para aninhar tags na hierarquia DOM
    list.appendChild(task);
    
    // Limpando o input
    input.value = " ";
};

// Captura o evento de click e executa função.
newTask.addEventListener('click', createTask);

// Função para adicionar um botão de Finalizar a Tarefa (Finish Task)
const FinishButton = () => {

    // Criando um elemento botão Finish Task
    const finishButton = document.createElement('button');

    // Atribuindo estilização     
    finishButton.classList.add('check-button');

    // Inserindo texto 
    finishButton.innerText = 'Concluir'

    // Capturando evendo de click no botão Finish Task e executando uma função
    finishButton.addEventListener('click', finishTask);

    return finishButton
};

// Função a ser executada no botão Finish Task
const finishTask = (event) => {
    
    // Informa o elemento em que ocorreu interação, ou seja, o que disparou o evento
    const finishButton = event.target;

    // Sobe um nó e pega o elemento pai
    const completeTask = finishButton.parentElement;

    // Adiciona / remove a estilização 
    completeTask.classList.toggle('done');
};

const DeleteButton = () => {
    
    const deleteButton = document.createElement('button');

    deleteButton.classList.add('delete-button');

    deleteButton.innerText = 'Excluir';

    deleteButton.addEventListener('click', deleteTask);

    return deleteButton;
};

const deleteTask = (event) => {
    const deleteButton = event.target;
    
    const deleteTask = deleteButton.parentElement;

    // Remove o elemento selecionado
    deleteTask.remove();

    return deleteButton;
};

}) ();

