const numeroSecreto = Math.floor(Math.random() * 100) + 1; // número aleatório de 1 a 100
let tentativas = 0; 


const botao = document.querySelector("button[data-exercicio='1']");
const input = document.querySelector("input[data-exercicio='1']");

botao.onclick = () => {
  const chute = Number(input.value); 
  tentativas++;

  if (chute === numeroSecreto) {
    alert(`Parabéns! Você acertou, o número secreto era ${numeroSecreto}`);
    botao.disabled = true; 
  } 
  else if (chute > numeroSecreto) {
    alert("Foi muito alto!");
  } 
  else if (chute < numeroSecreto) {
    alert("Foi muito baixo!");
  } 
  else {
    alert("Digite um valor válido!");
    tentativas--; 
  }

  if (tentativas === 10 && chute !== numeroSecreto) {
    alert(`Suas tentativas acabaram! O número secreto era ${numeroSecreto}`);
    botao.disabled = true;
  }

  input.value = ""; 
  input.focus(); 
};
