# Programação Fácil: Aprenda do Zero ao Primeiro Projeto

## Subtítulo
Um guia simples, humano e passo a passo para quem quer aprender programação do zero usando Python.

## Autora
Clara Mendes

## Sugestão de Design da Capa
Use um fundo em degradê azul-claro com branco, um notebook ilustrado no centro e pequenos ícones ao redor, como `</>`, engrenagens, lâmpada e blocos de código. O título pode ficar em destaque com letras grandes e amigáveis. O subtítulo pode aparecer logo abaixo em fonte menor. A ideia da capa é transmitir leveza, confiança e sensação de começo.

---

## Sumário

1. Introdução
2. Capítulo 1: Lógica de Programação
3. Capítulo 2: Primeiros Passos
4. Capítulo 3: Variáveis e Tipos
5. Capítulo 4: Operadores
6. Capítulo 5: Condicionais
7. Capítulo 6: Repetição
8. Capítulo 7: Funções
9. Capítulo 8: Projetos Práticos
10. Capítulo 9: Evolução
11. Conclusão
12. Respostas dos Exercícios

---

# Introdução

Programação é a arte de dar instruções para o computador. Quando você programa, está ensinando a máquina a seguir passos para resolver um problema, fazer uma conta, mostrar uma mensagem, organizar dados ou até criar jogos e aplicativos.

Se você nunca viu programação antes, isso é completamente normal. Muita gente imagina que programar é algo muito difícil ou reservado para gênios da tecnologia. Mas, na prática, aprender programação é parecido com aprender uma nova língua: no começo tudo parece estranho, depois você reconhece padrões, pratica um pouco por dia e, quando percebe, já consegue construir coisas úteis.

Aprender programação pode trazer muitos benefícios:

- Desenvolver o raciocínio lógico.
- Resolver problemas com mais clareza.
- Criar projetos próprios.
- Aumentar oportunidades de trabalho.
- Entender melhor o mundo digital.

Mesmo que você não queira trabalhar com tecnologia agora, aprender programação ajuda a pensar de forma mais organizada. Você passa a dividir problemas grandes em partes menores e encontra soluções com mais calma.

O mais importante é lembrar: você não precisa saber tudo de uma vez. Ninguém começa dominando tudo. O caminho é passo a passo. Neste livro, vamos caminhar juntos desde os conceitos mais simples até a criação dos seus primeiros projetos em Python.

> Se alguma parte parecer difícil no começo, respire fundo e continue. Aprender programação não é sobre ser rápido. É sobre continuar.

---

# Capítulo 1: Lógica de Programação

## O que é lógica de programação

Lógica de programação é a maneira de organizar pensamentos e instruções para chegar a um resultado.

Antes de escrever código, você precisa pensar no caminho que o computador vai seguir. O computador não adivinha o que você quer. Ele faz exatamente o que você manda. Por isso, precisamos aprender a explicar as tarefas com clareza.

Pense em uma receita de bolo. Para o bolo dar certo, existe uma ordem:

1. Separar os ingredientes.
2. Misturar os ingredientes.
3. Colocar na forma.
4. Levar ao forno.
5. Esperar assar.

Se você inverter tudo e colocar a forma no forno antes de misturar os ingredientes, não vai funcionar. Com programação é a mesma coisa: a ordem importa.

## Exemplos do dia a dia

### Exemplo 1: Fazer café

Uma sequência lógica para fazer café pode ser:

1. Pegar a água.
2. Colocar a água para esquentar.
3. Separar o pó de café.
4. Colocar o pó no filtro.
5. Despejar a água quente.
6. Esperar o café passar.
7. Servir.

### Exemplo 2: Atravessar a rua

1. Parar na calçada.
2. Olhar para os dois lados.
3. Verificar se há carros.
4. Esperar se estiver perigoso.
5. Atravessar com segurança.

Perceba que esses exemplos não usam computador, mas já mostram lógica. Programar começa antes do código. Começa no pensamento.

## O que é algoritmo

Algoritmo é uma sequência de passos para resolver um problema ou realizar uma tarefa.

Toda vez que você organiza instruções em ordem, você está criando um algoritmo.

### Exemplo de algoritmo: escovar os dentes

1. Pegar a escova.
2. Colocar pasta de dente.
3. Escovar os dentes de cima.
4. Escovar os dentes de baixo.
5. Escovar a língua.
6. Enxaguar a boca.
7. Guardar a escova.

Esse é um algoritmo simples, claro e objetivo.

## Por que isso é importante

Quem aprende lógica de programação ganha uma base forte. Quando a base é boa, aprender código fica muito mais fácil. Sem lógica, a pessoa tenta decorar comandos. Com lógica, a pessoa entende o que está fazendo.

## Exercícios do Capítulo 1

### Exercício 1.1
Escreva, em ordem, os passos para fazer um sanduíche.

### Exercício 1.2
Organize a sequência abaixo:

1. Colocar o tênis.
2. Calçar a meia.
3. Amarrar o cadarço.

### Exercício 1.3
Leia a tarefa abaixo e diga qual passo está faltando:

1. Pegar um copo.
2. Colocar achocolatado.
3. Misturar.
4. Beber.

---

# Capítulo 2: Primeiros Passos

## O que é uma linguagem de programação

Uma linguagem de programação é uma forma de conversar com o computador.

Assim como pessoas usam idiomas como português, inglês ou espanhol, os computadores usam linguagens específicas para entender instruções. Algumas linguagens são mais simples para iniciantes. Outras são mais usadas em áreas específicas.

## Por que vamos usar Python

Python é uma ótima linguagem para começar porque:

- Tem sintaxe simples.
- Usa comandos fáceis de ler.
- É muito usada no mercado.
- Serve para sites, automação, análise de dados, inteligência artificial e muito mais.

## Como rodar código Python

Você precisa de duas coisas:

1. Ter o Python instalado no computador.
2. Escrever o código em um arquivo com final `.py`.

Um caminho simples é:

1. Instalar o Python.
2. Abrir um editor de texto.
3. Criar um arquivo chamado `ola.py`.
4. Escrever o código.
5. Salvar.
6. Rodar com o comando `python ola.py`.

Se o seu computador usar outro atalho para Python, o comando pode ser `py ola.py`. O mais importante é entender que você cria um arquivo e depois pede para o Python executar esse arquivo.

## Seu primeiro programa

```python
# Este programa mostra uma mensagem simples na tela
print("Olá, mundo!")  # Exibe a frase Olá, mundo!
```

## Explicando linha por linha

1. A linha que começa com `#` é um comentário. Comentários servem para explicar o código.
2. `print` é um comando usado para mostrar algo na tela.
3. O texto `"Olá, mundo!"` está entre aspas porque é uma mensagem.

## O que acontece quando rodamos esse código

O Python lê a instrução `print("Olá, mundo!")` e mostra a mensagem no terminal ou no console.

Saída esperada:

```text
Olá, mundo!
```

## Um segundo exemplo

```python
# Este programa mostra duas mensagens na tela
print("Meu nome é Ana.")  # Exibe a primeira frase
print("Estou aprendendo programação.")  # Exibe a segunda frase
```

## Exercícios do Capítulo 2

### Exercício 2.1
O que o código abaixo faz?

```python
# Este programa mostra uma saudação
print("Bom dia!")  # Exibe a frase Bom dia!
```

### Exercício 2.2
Escreva um programa que mostre seu nome na tela.

### Exercício 2.3
Qual é o erro no código abaixo?

```python
# Este programa tenta mostrar uma mensagem
print(Olá, mundo!)  # Esta linha está com problema
```

---

# Capítulo 3: Variáveis e Tipos

## O que são variáveis

Variáveis são como caixas com etiquetas.

Imagine que você tem quatro caixas:

- Uma caixa com a etiqueta `nome`
- Uma caixa com a etiqueta `idade`
- Uma caixa com a etiqueta `altura`
- Uma caixa com a etiqueta `estuda_programacao`

Dentro de cada caixa, você guarda uma informação.

Em programação, a variável é o nome que usamos para guardar um valor.

## Exemplo prático

```python
# Guarda o nome da pessoa em uma variável de texto
nome = "Ana"  # Armazena o texto Ana
# Guarda a idade em uma variável inteira
idade = 25  # Armazena o número inteiro 25
# Guarda a altura em uma variável decimal
altura = 1.68  # Armazena o número decimal 1.68
# Guarda uma resposta verdadeira ou falsa
estuda_programacao = True  # Armazena o valor lógico verdadeiro
# Mostra os valores na tela
print(nome)  # Exibe o nome
print(idade)  # Exibe a idade
print(altura)  # Exibe a altura
print(estuda_programacao)  # Exibe o valor lógico
```

## Tipos de dados

Os dados podem ter tipos diferentes. Os principais para iniciantes são:

- `str`: texto.
- `int`: número inteiro.
- `float`: número com casas decimais.
- `bool`: verdadeiro ou falso.

### Exemplos

- `"Maria"` é `str`
- `10` é `int`
- `7.5` é `float`
- `True` é `bool`

## Por que o tipo importa

O computador trata cada tipo de uma maneira. Texto serve para palavras e frases. Números servem para contas. Valores lógicos servem para decisões.

## Regras simples para nomes de variáveis

- Use nomes claros.
- Não comece com número.
- Não use espaços.
- Prefira nomes que façam sentido.

Exemplos bons:

- `nome`
- `idade`
- `media_final`

Exemplos ruins:

- `x`
- `a1`
- `coisa`

## Outro exemplo prático

```python
# Guarda informações de um aluno
aluno = "Carlos"  # Armazena o nome do aluno
nota = 8.5  # Armazena a nota do aluno
aprovado = True  # Informa se o aluno foi aprovado
# Mostra as informações
print("Aluno:", aluno)  # Exibe o nome
print("Nota:", nota)  # Exibe a nota
print("Aprovado:", aprovado)  # Exibe a situação
```

## Exercícios do Capítulo 3

### Exercício 3.1
Explique com suas palavras o que é uma variável.

### Exercício 3.2
Diga o tipo de cada valor abaixo:

1. `"Brasil"`
2. `42`
3. `3.14`
4. `False`

### Exercício 3.3
Crie três nomes de variáveis que façam sentido para guardar:

1. O nome de uma pessoa
2. A idade de uma pessoa
3. A nota de uma prova

---

# Capítulo 4: Operadores

## O que são operadores

Operadores são símbolos usados para fazer contas ou comparações.

Os operadores matemáticos mais usados no começo são:

- `+` para somar
- `-` para subtrair
- `*` para multiplicar
- `/` para dividir
- `//` para divisão inteira
- `%` para resto da divisão
- `**` para potência

## Exemplo simples

```python
# Guarda dois números em variáveis
numero1 = 10  # Armazena o primeiro número
numero2 = 3  # Armazena o segundo número
# Faz operações matemáticas
print(numero1 + numero2)  # Mostra a soma
print(numero1 - numero2)  # Mostra a subtração
print(numero1 * numero2)  # Mostra a multiplicação
print(numero1 / numero2)  # Mostra a divisão
print(numero1 // numero2)  # Mostra a divisão inteira
print(numero1 % numero2)  # Mostra o resto da divisão
print(numero1 ** numero2)  # Mostra a potência
```

## Entrada de dados com input

Até agora, colocamos os valores direto no código. Mas um programa pode pedir dados para a pessoa que está usando.

Para isso, usamos `input()`.

```python
# Pede o nome do usuário
nome = input("Digite seu nome: ")  # Guarda o texto digitado
# Mostra uma saudação personalizada
print("Olá,", nome)  # Exibe o nome informado
```

## Importante: input devolve texto

Quando usamos `input()`, o valor recebido chega como texto. Se a pessoa digitar um número e você quiser fazer conta com ele, precisa converter.

## Convertendo para número

```python
# Pede dois números ao usuário
numero1 = int(input("Digite o primeiro número: "))  # Lê e converte o primeiro valor
numero2 = int(input("Digite o segundo número: "))  # Lê e converte o segundo valor
# Soma os dois números
soma = numero1 + numero2  # Calcula a soma
# Mostra o resultado
print("A soma é:", soma)  # Exibe o resultado final
```

## Exemplo interativo completo

```python
# Pede o nome do usuário
nome = input("Digite seu nome: ")  # Guarda o nome digitado
# Pede dois números e converte os valores
numero1 = int(input("Digite o primeiro número: "))  # Lê o primeiro número
numero2 = int(input("Digite o segundo número: "))  # Lê o segundo número
# Faz a soma dos valores
resultado = numero1 + numero2  # Calcula a soma
# Mostra mensagens na tela
print("Olá,", nome)  # Exibe o nome da pessoa
print("O resultado da soma é:", resultado)  # Exibe o valor somado
```

## Exercícios do Capítulo 4

### Exercício 4.1
Qual operador você usaria para:

1. Somar dois números
2. Multiplicar dois números
3. Descobrir o resto de uma divisão

### Exercício 4.2
Por que às vezes precisamos usar `int()` junto com `input()`?

### Exercício 4.3
Imagine que uma pessoa digitou `7` e depois `5`. Qual será o resultado de `7 + 5`?

---

# Capítulo 5: Condicionais

## O que são condicionais

Condicionais servem para o programa tomar decisões.

Na vida real, fazemos isso o tempo todo:

- Se estiver chovendo, eu levo guarda-chuva.
- Se eu estiver com fome, eu como.
- Se o sinal estiver vermelho, eu paro.

Na programação, usamos estruturas como `if`, `elif` e `else`.

## Como funciona

- `if` significa `se`
- `elif` significa `senão se`
- `else` significa `senão`

## Exemplo do cotidiano

Se a temperatura estiver alta, ligamos o ventilador. Caso contrário, deixamos desligado.

## Exemplo em Python

```python
# Pede a idade da pessoa
idade = int(input("Digite sua idade: "))  # Lê a idade digitada
# Verifica se a pessoa é menor de idade
if idade < 18:  # Testa se a idade é menor que 18
    print("Você é menor de idade.")  # Mostra a mensagem correspondente
# Verifica se a pessoa tem exatamente 18 anos
elif idade == 18:  # Testa se a idade é igual a 18
    print("Você acabou de atingir a maioridade.")  # Mostra uma mensagem específica
# Executa quando nenhuma condição anterior for verdadeira
else:  # Executa se a idade for maior que 18
    print("Você é maior de idade.")  # Mostra a mensagem final
```

## Explicação simples

O programa faz perguntas:

1. A idade é menor que 18?
2. Se não for, a idade é igual a 18?
3. Se não for nenhuma das duas, então a pessoa é maior de idade.

## Comparações comuns

- `==` igual
- `!=` diferente
- `>` maior que
- `<` menor que
- `>=` maior ou igual
- `<=` menor ou igual

## Atenção à indentação

No Python, o recuo do código é muito importante. Quando você escreve um bloco de `if`, as linhas que pertencem a ele precisam ficar um pouco para a direita.

## Outro exemplo prático

```python
# Pede uma nota ao usuário
nota = float(input("Digite a nota do aluno: "))  # Lê a nota digitada
# Verifica se a nota é suficiente para aprovação
if nota >= 7:  # Testa se a nota é maior ou igual a 7
    print("Aluno aprovado.")  # Mostra que o aluno passou
# Verifica se a nota está na faixa de recuperação
elif nota >= 5:  # Testa se a nota é maior ou igual a 5
    print("Aluno em recuperação.")  # Mostra que o aluno ainda pode melhorar
# Executa quando a nota é menor que 5
else:  # Executa se a nota não atingiu recuperação
    print("Aluno reprovado.")  # Mostra que o aluno não passou
```

## Exercícios com resposta do Capítulo 5

### Exercício 5.1
Se uma pessoa tiver idade `16`, qual mensagem o programa da idade vai mostrar?

Resposta: Vai mostrar `Você é menor de idade.`

### Exercício 5.2
Se um aluno tirar nota `8.0`, qual mensagem será exibida no programa da nota?

Resposta: Vai mostrar `Aluno aprovado.`

### Exercício 5.3
Escreva com suas palavras o papel do `else`.

Resposta: O `else` executa quando nenhuma condição anterior foi verdadeira.

> As respostas desse capítulo também aparecem no gabarito final para facilitar a revisão.

---

# Capítulo 6: Repetição

## O que é repetição

Repetição é quando o programa executa algo várias vezes.

Isso é útil quando queremos:

- Contar números
- Repetir mensagens
- Pedir tentativas até acertar
- Percorrer listas de dados

As estruturas mais usadas são `for` e `while`.

## O laço for

O `for` é usado quando sabemos quantas vezes queremos repetir.

### Exemplo

```python
# Repete uma mensagem cinco vezes
for numero in range(1, 6):  # Vai do 1 até o 5
    print("Repetição número", numero)  # Mostra o número atual
```

## O que é range

`range(1, 6)` gera os números `1, 2, 3, 4, 5`.

O último número não entra. Por isso, para chegar até `5`, usamos `6`.

## O laço while

O `while` é usado quando queremos repetir enquanto uma condição for verdadeira.

### Exemplo

```python
# Cria uma variável para começar a contagem
contador = 1  # Começa no número 1
# Repete enquanto o contador for menor ou igual a 5
while contador <= 5:  # Continua enquanto a condição for verdadeira
    print("Contando:", contador)  # Mostra o valor atual
    contador = contador + 1  # Aumenta o contador em 1
```

## Explicação simples

Nesse exemplo, o programa:

1. Começa com `contador = 1`
2. Verifica se `contador <= 5`
3. Mostra o valor
4. Soma `1` ao contador
5. Repete até chegar em `6`

## Cuidado com loop infinito

Se a condição do `while` nunca deixar de ser verdadeira, o programa pode ficar preso em um loop infinito.

Exemplo de erro comum:

```python
# Cria um contador
contador = 1  # Começa no número 1
# Repete enquanto o contador for menor ou igual a 5
while contador <= 5:  # Esta condição começa verdadeira
    print(contador)  # Mostra o valor atual
```

Esse código nunca aumenta o contador. Então ele ficaria repetindo para sempre.

## Exercícios do Capítulo 6

### Exercício 6.1
O que o `for` faz no exemplo com `range(1, 6)`?

### Exercício 6.2
Qual é a diferença básica entre `for` e `while`?

### Exercício 6.3
Por que o código com `while contador <= 5` pode entrar em loop infinito quando não atualizamos o contador?

---

# Capítulo 7: Funções

## O que são funções

Funções são blocos de código criados para realizar uma tarefa específica.

Pense em uma função como uma pequena máquina. Você chama essa máquina quando precisa e ela faz um trabalho para você.

As funções ajudam a:

- Organizar melhor o código
- Evitar repetição
- Facilitar manutenção
- Tornar o programa mais claro

## Criando uma função simples

```python
# Cria uma função chamada mostrar_boas_vindas
def mostrar_boas_vindas():  # Define a função sem parâmetros
    print("Seja bem-vindo ao mundo da programação!")  # Mostra uma mensagem
# Chama a função criada
mostrar_boas_vindas()  # Executa a função
```

## Explicando

1. `def` é a palavra usada para criar funções.
2. `mostrar_boas_vindas` é o nome da função.
3. Os parênteses aparecem mesmo quando não passamos nada.
4. O código recuado abaixo da função pertence a ela.
5. A função só executa quando é chamada.

## Função com parâmetro

Parâmetro é uma informação que a função recebe.

```python
# Cria uma função que recebe um nome
def cumprimentar(nome):  # Define uma função com um parâmetro
    print("Olá,", nome)  # Mostra uma saudação personalizada
# Chama a função passando um valor
cumprimentar("Marina")  # Executa a função com o nome Marina
```

## Função que devolve resultado

Às vezes, a função não apenas mostra algo. Ela também devolve um valor usando `return`.

```python
# Cria uma função para somar dois números
def somar(numero1, numero2):  # Define a função com dois parâmetros
    resultado = numero1 + numero2  # Faz a soma dos valores
    return resultado  # Devolve o resultado da soma
# Chama a função e guarda o valor devolvido
total = somar(4, 6)  # Recebe o resultado da função
# Mostra o valor final
print("Total:", total)  # Exibe a soma calculada
```

## Exercícios do Capítulo 7

### Exercício 7.1
Explique com suas palavras o que é uma função.

### Exercício 7.2
No exemplo `cumprimentar("Marina")`, qual é o parâmetro da função?

### Exercício 7.3
Para que serve o `return`?

---

# Capítulo 8: Projetos Práticos

Agora vamos juntar o que aprendemos. Este capítulo é muito importante, porque é aqui que a programação começa a ganhar vida.

Não tenha pressa. Leia a lógica, observe o código e depois tente digitar você mesmo.

## Projeto 1: Calculadora Simples

### Objetivo

Criar um programa que:

1. Peça dois números
2. Peça uma operação
3. Mostre o resultado

### Lógica do projeto

O programa vai:

1. Receber dois valores do usuário
2. Perguntar qual operação ele quer fazer
3. Verificar a operação escolhida
4. Calcular o resultado
5. Mostrar a resposta na tela

### Código completo

```python
# Mostra o título do programa
print("Calculadora simples")  # Exibe o nome do projeto
# Pede o primeiro número ao usuário
numero1 = float(input("Digite o primeiro número: "))  # Lê o primeiro valor
# Pede o segundo número ao usuário
numero2 = float(input("Digite o segundo número: "))  # Lê o segundo valor
# Pede a operação desejada
operacao = input("Digite a operação (+, -, *, /): ")  # Lê a operação escolhida
# Verifica se a operação é soma
if operacao == "+":  # Testa se o usuário escolheu soma
    resultado = numero1 + numero2  # Calcula a soma
# Verifica se a operação é subtração
elif operacao == "-":  # Testa se o usuário escolheu subtração
    resultado = numero1 - numero2  # Calcula a subtração
# Verifica se a operação é multiplicação
elif operacao == "*":  # Testa se o usuário escolheu multiplicação
    resultado = numero1 * numero2  # Calcula a multiplicação
# Verifica se a operação é divisão
elif operacao == "/":  # Testa se o usuário escolheu divisão
    if numero2 != 0:  # Evita divisão por zero
        resultado = numero1 / numero2  # Calcula a divisão
    else:  # Executa quando o segundo número é zero
        resultado = "Erro: divisão por zero."  # Guarda uma mensagem de erro
# Executa quando a operação é inválida
else:  # Entra aqui se a operação não for reconhecida
    resultado = "Operação inválida."  # Guarda uma mensagem de erro
# Mostra o resultado na tela
print("Resultado:", resultado)  # Exibe a resposta final
```

### Explicação linha por linha

1. `print("Calculadora simples")` mostra o nome do programa.
2. `numero1 = float(input(...))` pede o primeiro número e transforma em decimal.
3. `numero2 = float(input(...))` pede o segundo número.
4. `operacao = input(...)` pergunta qual conta o usuário quer fazer.
5. `if operacao == "+":` verifica se a operação escolhida foi soma.
6. `resultado = numero1 + numero2` faz a soma.
7. `elif operacao == "-":` verifica se a operação foi subtração.
8. `resultado = numero1 - numero2` faz a subtração.
9. `elif operacao == "*":` verifica se a operação foi multiplicação.
10. `resultado = numero1 * numero2` faz a multiplicação.
11. `elif operacao == "/":` verifica se a operação foi divisão.
12. `if numero2 != 0:` impede o erro de dividir por zero.
13. `resultado = numero1 / numero2` faz a divisão quando permitido.
14. `else:` no bloco interno trata o caso de divisão por zero.
15. `resultado = "Erro: divisão por zero."` guarda uma mensagem em vez de um número.
16. `else:` no bloco principal trata operações inválidas.
17. `resultado = "Operação inválida."` guarda outra mensagem de erro.
18. `print("Resultado:", resultado)` mostra o valor final.

### O que você aprendeu neste projeto

- Entrada de dados
- Conversão com `float`
- Uso de `if`, `elif` e `else`
- Tratamento de erro simples

## Projeto 2: Sistema de Média de Notas

### Objetivo

Criar um programa que:

1. Peça três notas
2. Calcule a média
3. Mostre a situação do aluno

### Lógica do projeto

O programa vai:

1. Receber três notas
2. Somar as notas
3. Dividir por `3`
4. Verificar se o aluno foi aprovado, está em recuperação ou foi reprovado

### Código completo

```python
# Mostra o título do programa
print("Sistema de média de notas")  # Exibe o nome do projeto
# Pede a primeira nota
nota1 = float(input("Digite a primeira nota: "))  # Lê a primeira nota
# Pede a segunda nota
nota2 = float(input("Digite a segunda nota: "))  # Lê a segunda nota
# Pede a terceira nota
nota3 = float(input("Digite a terceira nota: "))  # Lê a terceira nota
# Calcula a média das três notas
media = (nota1 + nota2 + nota3) / 3  # Faz o cálculo da média
# Mostra a média calculada
print("Média:", media)  # Exibe o valor da média
# Verifica se o aluno foi aprovado
if media >= 7:  # Testa se a média é maior ou igual a 7
    print("Situação: aprovado")  # Mostra que o aluno passou
# Verifica se o aluno ficou em recuperação
elif media >= 5:  # Testa se a média é maior ou igual a 5
    print("Situação: recuperação")  # Mostra que o aluno ainda pode melhorar
# Executa quando a média é menor que 5
else:  # Entra aqui quando o aluno não atingiu a nota mínima
    print("Situação: reprovado")  # Mostra que o aluno não passou
```

### Explicação linha por linha

1. `print("Sistema de média de notas")` mostra o título do programa.
2. `nota1 = float(input(...))` pede a primeira nota.
3. `nota2 = float(input(...))` pede a segunda nota.
4. `nota3 = float(input(...))` pede a terceira nota.
5. `media = (nota1 + nota2 + nota3) / 3` calcula a média.
6. `print("Média:", media)` mostra o valor da média na tela.
7. `if media >= 7:` verifica se o aluno foi aprovado.
8. `print("Situação: aprovado")` mostra a aprovação.
9. `elif media >= 5:` verifica se o aluno ficou em recuperação.
10. `print("Situação: recuperação")` mostra a recuperação.
11. `else:` trata qualquer caso abaixo de `5`.
12. `print("Situação: reprovado")` mostra a reprovação.

### O que você aprendeu neste projeto

- Cálculo com variáveis
- Média aritmética
- Condições com notas
- Saídas mais úteis para o usuário

## Projeto 3: Jogo de Adivinhação

### Objetivo

Criar um jogo em que o computador sorteia um número e a pessoa tenta adivinhar.

### Lógica do projeto

O programa vai:

1. Sortear um número entre `1` e `10`
2. Pedir palpites ao usuário
3. Dizer se o palpite foi alto ou baixo
4. Repetir até a pessoa acertar
5. Mostrar quantas tentativas foram necessárias

### Código completo

```python
# Importa a biblioteca que permite sortear números
import random  # Traz recursos para gerar números aleatórios
# Sorteia um número de 1 a 10
numero_secreto = random.randint(1, 10)  # Gera o número que deve ser adivinhado
# Cria a variável do palpite inicial
palpite = 0  # Começa com um valor que ainda não é o número secreto
# Cria a variável de tentativas
tentativas = 0  # Começa contando do zero
# Mostra a mensagem inicial do jogo
print("Tente adivinhar o número de 1 a 10.")  # Explica a meta do jogo
# Repete enquanto o jogador não acertar
while palpite != numero_secreto:  # Continua até o palpite ser igual ao número secreto
    palpite = int(input("Digite seu palpite: "))  # Lê o palpite do jogador
    tentativas = tentativas + 1  # Soma uma tentativa
    if palpite < numero_secreto:  # Verifica se o palpite foi menor que o número secreto
        print("Muito baixo. Tente novamente.")  # Dá uma dica ao jogador
    elif palpite > numero_secreto:  # Verifica se o palpite foi maior que o número secreto
        print("Muito alto. Tente novamente.")  # Dá outra dica ao jogador
    else:  # Executa quando o jogador acertar
        print("Parabéns! Você acertou.")  # Mostra a mensagem de vitória
# Mostra o número de tentativas
print("Tentativas:", tentativas)  # Exibe quantas vezes o jogador tentou
```

### Explicação linha por linha

1. `import random` importa uma biblioteca pronta do Python.
2. `numero_secreto = random.randint(1, 10)` sorteia um número entre `1` e `10`.
3. `palpite = 0` cria a variável do palpite inicial.
4. `tentativas = 0` começa a contar quantas vezes a pessoa tentou.
5. `print("Tente adivinhar o número de 1 a 10.")` mostra a instrução do jogo.
6. `while palpite != numero_secreto:` repete o bloco enquanto a pessoa não acertar.
7. `palpite = int(input(...))` pede um número ao jogador.
8. `tentativas = tentativas + 1` aumenta o contador.
9. `if palpite < numero_secreto:` verifica se o palpite foi baixo.
10. `print("Muito baixo. Tente novamente.")` ajuda o jogador.
11. `elif palpite > numero_secreto:` verifica se o palpite foi alto.
12. `print("Muito alto. Tente novamente.")` orienta o jogador.
13. `else:` trata o caso em que a pessoa acertou.
14. `print("Parabéns! Você acertou.")` encerra com sucesso.
15. `print("Tentativas:", tentativas)` mostra quantas tentativas foram usadas.

### O que você aprendeu neste projeto

- Importar biblioteca
- Usar `while`
- Trabalhar com jogo simples
- Juntar entrada, condição e repetição

## Desafios extras do Capítulo 8

### Exercício 8.1
Na calculadora, tente adicionar a operação de potência usando `**`.

### Exercício 8.2
No sistema de notas, tente mostrar também a maior nota digitada.

### Exercício 8.3
No jogo de adivinhação, tente limitar o número de tentativas para `5`.

---

# Capítulo 9: Evolução

## Como estudar programação

Aprender programação é um processo. Você não precisa correr. O ideal é estudar com constância.

Um plano simples pode ser:

1. Estudar de `20` a `40` minutos por dia.
2. Ler um conceito.
3. Digitar os exemplos.
4. Fazer pequenas mudanças no código.
5. Resolver exercícios.
6. Repetir no dia seguinte.

## Uma dica muito importante

Não apenas leia o código. Digite o código. Quando você digita, percebe melhor a estrutura, os detalhes e os erros.

## Erros comuns de quem está começando

### 1. Querer aprender tudo ao mesmo tempo

Isso gera ansiedade. Aprenda uma coisa por vez.

### 2. Copiar código sem entender

Copiar pode ajudar no começo, mas sempre tente explicar para si mesmo o que cada linha faz.

### 3. Ter medo de errar

Erro faz parte da programação. Na verdade, errar e corrigir é uma parte importante do aprendizado.

### 4. Desistir cedo demais

Às vezes, o assunto parece confuso no primeiro contato. Isso não quer dizer que você não consegue. Muitas vezes, quer dizer apenas que você ainda está no começo.

## Como melhorar rápido

- Pratique um pouco todos os dias.
- Refaça exemplos com suas próprias palavras.
- Mude valores e veja o que acontece.
- Crie pequenos projetos.
- Explique o que aprendeu para outra pessoa.

## O melhor tipo de treino

O melhor treino é aquele que faz você pensar e testar.

Exemplos:

- Fazer uma calculadora com mais operações
- Criar um sistema de cadastro simples
- Fazer perguntas ao usuário e responder de acordo com as respostas
- Criar um mini jogo

## Exercícios do Capítulo 9

### Exercício 9.1
Explique por que estudar um pouco por dia pode ser melhor do que estudar tudo de uma vez.

### Exercício 9.2
Cite dois erros comuns de iniciantes.

### Exercício 9.3
Escreva um plano simples de estudos para os próximos `7` dias.

---

# Conclusão

Você chegou a uma etapa muito importante: saiu do zero e já viu como a programação funciona.

Ao longo deste livro, você aprendeu:

- O que é lógica de programação
- O que é algoritmo
- Como criar programas simples em Python
- Como usar variáveis
- Como fazer contas com operadores
- Como tomar decisões com condicionais
- Como repetir tarefas com laços
- Como organizar código com funções
- Como construir projetos práticos

Isso já é uma base real.

Talvez você ainda não se sinta especialista, e tudo bem. O objetivo deste livro não é fazer você saber tudo. O objetivo é mostrar que programação pode ser aprendida por pessoas comuns, com calma, prática e continuidade.

## Próximos passos

Depois deste livro, você pode seguir para:

1. Listas em Python
2. Dicionários
3. Arquivos
4. Projetos maiores
5. Desenvolvimento web
6. Automação
7. Banco de dados

## Mensagem final

Você não precisa ser perfeito para aprender programação. Precisa apenas continuar.

Toda pessoa que hoje programa bem já foi iniciante um dia. A diferença entre quem aprende e quem desiste quase nunca está no talento. Geralmente está na persistência.

Continue praticando. Continue testando. Continue errando e corrigindo. Seu primeiro projeto já começou. Os próximos virão com muito mais confiança.

---

# Respostas dos Exercícios

## Gabarito do Capítulo 1

### Resposta 1.1
Uma resposta possível:

1. Pegar duas fatias de pão.
2. Colocar o recheio.
3. Fechar o sanduíche.
4. Servir ou comer.

### Resposta 1.2
A ordem correta é:

1. Calçar a meia.
2. Colocar o tênis.
3. Amarrar o cadarço.

### Resposta 1.3
Falta colocar o leite antes de misturar.

## Gabarito do Capítulo 2

### Resposta 2.1
O código mostra a frase `Bom dia!` na tela.

### Resposta 2.2
Uma resposta possível:

```python
# Este programa mostra o nome na tela
print("Meu nome é João.")  # Exibe o nome escolhido
```

### Resposta 2.3
O erro é que o texto não está entre aspas. O correto seria:

```python
# Este programa mostra uma mensagem correta
print("Olá, mundo!")  # Exibe a frase corretamente
```

## Gabarito do Capítulo 3

### Resposta 3.1
Variável é um espaço com nome usado para guardar uma informação.

### Resposta 3.2

1. `"Brasil"` é `str`
2. `42` é `int`
3. `3.14` é `float`
4. `False` é `bool`

### Resposta 3.3
Uma resposta possível:

1. `nome`
2. `idade`
3. `nota`

## Gabarito do Capítulo 4

### Resposta 4.1

1. Soma: `+`
2. Multiplicação: `*`
3. Resto da divisão: `%`

### Resposta 4.2
Porque `input()` devolve texto. Se quisermos fazer conta, precisamos converter esse texto para número.

### Resposta 4.3
O resultado será `12`.

## Gabarito do Capítulo 5

### Resposta 5.1
Vai mostrar `Você é menor de idade.`

### Resposta 5.2
Vai mostrar `Aluno aprovado.`

### Resposta 5.3
O `else` serve para executar uma ação quando nenhuma das condições anteriores for verdadeira.

## Gabarito do Capítulo 6

### Resposta 6.1
O `for` repete o bloco de código `5` vezes, usando os números de `1` até `5`.

### Resposta 6.2
O `for` costuma ser usado quando sabemos quantas repetições queremos. O `while` é usado quando a repetição depende de uma condição.

### Resposta 6.3
Porque, sem atualizar o contador, a condição continua verdadeira para sempre.

## Gabarito do Capítulo 7

### Resposta 7.1
Função é um bloco de código criado para realizar uma tarefa específica.

### Resposta 7.2
O parâmetro é `nome`.

### Resposta 7.3
O `return` serve para devolver um valor calculado pela função.

## Gabarito do Capítulo 8

### Resposta 8.1
Uma solução possível é adicionar:

```python
# Verifica se a operação é potência
elif operacao == "**":  # Testa se o usuário escolheu potência
    resultado = numero1 ** numero2  # Calcula a potência
```

### Resposta 8.2
Uma solução possível é usar a função `max`:

```python
# Descobre a maior nota entre as três digitadas
maior_nota = max(nota1, nota2, nota3)  # Guarda a maior nota
# Mostra a maior nota na tela
print("Maior nota:", maior_nota)  # Exibe o maior valor
```

### Resposta 8.3
Uma solução possível seria criar uma condição extra com contador de tentativas. A ideia é permitir apenas `5` palpites antes de encerrar o jogo.

## Gabarito do Capítulo 9

### Resposta 9.1
Porque estudar um pouco por dia ajuda o cérebro a absorver melhor o conteúdo e evita cansaço excessivo.

### Resposta 9.2
Duas respostas possíveis:

1. Querer aprender tudo ao mesmo tempo.
2. Copiar código sem entender.

### Resposta 9.3
Uma resposta possível:

1. Dia 1: revisar lógica de programação.
2. Dia 2: praticar `print` e `input`.
3. Dia 3: estudar variáveis e tipos.
4. Dia 4: fazer contas com operadores.
5. Dia 5: treinar `if`, `elif` e `else`.
6. Dia 6: praticar `for` e `while`.
7. Dia 7: refazer um dos projetos do capítulo 8.

---

## Encerramento

Se quiser, você pode transformar este material em PDF e usar como livro de estudo, apostila, material de aula ou guia de revisão.

Seu aprendizado começou. Continue.
