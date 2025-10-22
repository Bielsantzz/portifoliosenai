document.querySelectorAll("button").forEach((button) => {
  button.addEventListener("click", () => {
    const exercicio = button.getAttribute("data-exercicio");
    const parentDiv = button.closest(".retangulo");
    const inputs = parentDiv.querySelectorAll(`input[data-exercicio="${exercicio}"]`);
    const valores = [...inputs].map(input => input.value);

    switch (parseInt(exercicio)) { 
      case 1:
        alert(`Olá, ${valores[0]}!`);
        break;

      case 2:
        alert(`Matéria favorita: ${valores[0]}`);
        break;

      case 3:
        alert(`Data: ${valores[0]}`);
        break;

      case 4:
        alert(`Resposta: ${valores[0]}`);
        break;

      case 5:
        const n5_1 = parseFloat(valores[0]);
        const n5_2 = parseFloat(valores[1]);
        const operacao = valores[2];
        let resultado5;
        switch (operacao) {
          case "+": resultado5 = n5_1 + n5_2; break;
          case "-": resultado5 = n5_1 - n5_2; break;
          case "*": resultado5 = n5_1 * n5_2; break;
          case "/": resultado5 = n5_2 !== 0 ? n5_1 / n5_2 : "Divisão por zero"; break;
          default: resultado5 = "Operação inválida";
        }
        alert(`Resultado: ${resultado5}`);
        break;

      case 6:
        const nota = valores.map(Number);
        const media = nota.reduce((a, b) => a + b) / nota.length;
        alert(`Média: ${media.toFixed(2)}`);
        break;

      case 7:
        const largura = parseFloat(valores[0]);
        const altura = parseFloat(valores[1]);
        const area = largura * altura;
        const litros = area / 2;
        alert(`Área: ${area}m² | Tinta necessária: ${litros.toFixed(2)}L`);
        break;

      case 8:
        alert(`Diferença: ${Math.abs(valores[0] - valores[1])}`);
        break;

      case 9:
        const n9_1 = parseInt(valores[0]);
        const n9_2 = parseInt(valores[1]);
        alert(n9_1 % n9_2 === 0 ? "É múltiplo" : "Não é múltiplo");
        break;

      case 10:
        const celsius = parseFloat(valores[0]);
        const fahrenheit = (celsius * 9 / 5) + 32;
        alert(`${celsius}°C = ${fahrenheit.toFixed(2)}°F`);
        break;

      case 11:
        const base = parseFloat(valores[0]);
        const alt = parseFloat(valores[1]);
        alert(`Área do triângulo: ${(base * alt / 2).toFixed(2)}`);
        break;

      case 12:
        const idade = parseInt(valores[0]);
        alert(idade >= 18 ? "Maior de idade" : "Menor de idade");
        break;

      case 13:
        const num13 = parseInt(valores[0]);
        alert(num13 % 2 === 0 ? "Par" : "Ímpar");
        break;

      case 14:
        const [n14a, n14b] = valores.map(Number);
        if (n14a > n14b) alert(`${n14a} é maior`);
        else if (n14b > n14a) alert(`${n14b} é maior`);
        else alert("São iguais");
        break;

      case 15:
        alert(valores[0] === "1234" ? "Acesso Permitido" : "Acesso Negado");
        break;

      case 16:
        const temp = parseFloat(valores[0]);
        if (temp < 18) alert("Frio");
        else if (temp <= 28) alert("Agradável");
        else alert("Quente");
        break;

      case 17:
        const [n17a, n17b] = valores.map(Number);
        const media17 = (n17a + n17b) / 2;
        const par17 = n17a % 2 === 0 || n17b % 2 === 0;
        alert(`Média: ${media17} | ${par17 ? "Tem número par" : "Nenhum é par"}`);
        break;

      case 18:
        const altura18 = parseFloat(valores[0]);
        const peso18 = parseFloat(valores[1]);
        const imc = peso18 / (altura18 * altura18);
        alert(`IMC: ${imc.toFixed(2)}`);
        break;

      case 19:
        const ano = parseInt(valores[0]);
        const bissexto = (ano % 4 === 0 && ano % 100 !== 0) || ano % 400 === 0;
        alert(bissexto ? "Ano bissexto" : "Ano comum");
        break;

      case 20:
        const cotacao = parseFloat(valores[0]);
        const quantia = parseFloat(valores[1]);
        alert(`Convertido: R$ ${(cotacao * quantia).toFixed(2)}`);
        break;

      case 21:
        const tab = parseInt(valores[0]);
        if (tab >= 1 && tab <= 9) {
          let res = "";
          for (let i = 1; i <= 10; i++) {
            res += `${tab} x ${i} = ${tab * i}\n`;
          }
          alert(res);
        } else {
          alert("Número fora do intervalo (1 a 9)");
        }
        break;

      case 22:
        const escolha = valores[0].toLowerCase();
        const pc = "pedra";
        let resultado22 = "Empate";
        if (escolha === "papel") resultado22 = "Você venceu!";
        else if (escolha === "tesoura") resultado22 = "Você perdeu!";
        else if (escolha !== "pedra") resultado22 = "Escolha inválida";
        alert(`PC escolheu: ${pc} | Resultado: ${resultado22}`);
        break;

      case 23:
        let num = parseInt(valores[0]);
        let fat = 1;
        for (let i = 2; i <= num; i++) {
          fat *= i;
        }
        alert(`Fatorial de ${num} = ${fat}`);
        break;

      case 24:
        const [n24a, n24b, op] = valores;
        const calc = {
          "+": (a, b) => a + b,
          "-": (a, b) => a - b,
          "*": (a, b) => a * b,
          "/": (a, b) => b !== 0 ? a / b : "Erro: divisão por zero"
        };
        alert(`Resultado: ${calc[op]?.(parseFloat(n24a), parseFloat(n24b)) ?? "Operação inválida"}`);
        break;

      case 25:
        const idade25 = parseInt(valores[0]);
        alert(idade25 >= 18 ? "Pode tirar CNH" : "Não pode tirar CNH");
        break;

      case 26:
        const ordenados = valores.map(Number).sort((a, b) => a - b);
        alert(`Ordem crescente: ${ordenados.join(", ")}`);
        break;

      case 27:
        const horas = parseInt(valores[0]);
        alert(`${horas} horas = ${horas * 60} minutos`);
        break;

      case 28:
        let valor = parseInt(valores[0]);
        const notas = [100, 50, 20, 10, 5, 2];
        let resultado28 = "";
        notas.forEach(nota => {
          const qtd = Math.floor(valor / nota);
          if (qtd > 0) {
            resultado28 += `${qtd} nota(s) de R$${nota}\n`;
            valor -= qtd * nota;
          }
        });
        alert(resultado28 || "Valor muito baixo");
        break;

      case 29:
        const raiz = Math.sqrt(parseFloat(valores[0]));
        alert(`Raiz quadrada: ${raiz.toFixed(2)}`);
        break;

      case 30:
        const [nome, endereco, genero, tel, cel, email] = valores;
        alert(`Nome: ${nome}\nEndereço: ${endereco}\nGênero: ${genero}\nTelefone: ${tel}\nCelular: ${cel}\nEmail: ${email}`);
        break;

      case 31:
        const salario31 = parseFloat(valores[0]);
        let imposto = 0;

        if (salario31 <= 1903.98) {
          imposto = 0;
        } else if (salario31 <= 2826.65) {
          imposto = (salario31 - 1903.98) * 0.075;
        } else if (salario31 <= 3751.05) {
          imposto = (2826.65 - 1903.98) * 0.075 + (salario31 - 2826.65) * 0.15;
        } else if (salario31 <= 4664.68) {
          imposto = (2826.65 - 1903.98) * 0.075 + (3751.05 - 2826.65) * 0.15 + (salario31 - 3751.05) * 0.225;
        } else {
          imposto = (2826.65 - 1903.98) * 0.075 + (3751.05 - 2826.65) * 0.15 + (4664.68 - 3751.05) * 0.225 + (salario31 - 4664.68) * 0.275;
        }

        alert(`Imposto devido: R$ ${imposto.toFixed(2)}`);
        break;

      case 32:
        const idade32 = parseInt(valores[0]);
        if (idade32 <= 12) alert("Criança");
        else if (idade32 <= 17) alert("Adolescente");
        else if (idade32 <= 59) alert("Adulto");
        else alert("Idoso");
        break;

      case 33:
        const nome33 = valores[0];
        const nascimento = parseInt(valores[1]);
        const anoAtual = new Date().getFullYear();
        const idade33 = anoAtual - nascimento;
        alert(`${nome33} tem ${idade33} anos.`);
        break;

      case 34:
        const numero34 = parseInt(valores[0]);
        alert(numero34 > 0 ? "Positivo" : numero34 < 0 ? "Negativo" : "Zero");
        break;

      case 35:
        case 35:
          const nums = valores.map(v => parseInt(v)).filter(v => !isNaN(v));
          
          if (nums.length !== 10) {
            alert("Por favor, digite 10 números válidos.");
            break;
          }

          const pares = nums.filter(n => n % 2 === 0);
          const impares = nums.filter(n => n % 2 !== 0);

          let mensagem = "";

          if (pares.length === nums.length) {
            mensagem = "Todos os números são pares.";
          } else if (impares.length === nums.length) {
            mensagem = "Todos os números são ímpares.";
          } else {
            mensagem = `Números pares: ${pares.join(", ")}\nNúmeros ímpares: ${impares.join(", ")}`;
          }

          alert(mensagem);
          break;

      
    }
  });
});
