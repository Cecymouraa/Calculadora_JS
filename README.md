# Calculadora em JavaScript

Este projeto é uma **calculadora simples**, desenvolvida com **HTML, CSS e JavaScript**, com o objetivo de treinar **lógica de programação**, **funções**, **condições**, **operadores lógicos** e **manipulação do DOM**.

---
##  Lógica da Função `Calcular`

Primeiro, foi criada uma função chamada `Calcular`, que representa um **conjunto de instruções** responsáveis pelo funcionamento da calculadora.

Essa função recebe **dois parâmetros**:

- `tipo`: indica se o botão clicado é uma **ação** ou um **valor**
- `valor`: representa o que foi digitado (número, operador ou ação)

## Primeiro bloco de decisão – Ações
No primeiro bloco de decisão, o código verifica se o parâmetro tipo é igual a "acao".
Isso significa que o botão clicado executa alguma ação especial, definida no HTML.


## Limpar o display
O método document.getElementById("display") recupera o elemento do HTML que possui o ID display, que representa o visor da calculadora.
Ao atribuir uma string vazia (''), o conteúdo do display é apagado.

## Segundo bloco de decisão – Operadores
Neste bloco são tratados os operadores matemáticos:
Aqui são usados os operadores lógicos:
=== → verifica se é exatamente igual
|| → operador OU, basta uma condição ser verdadeira para todo o bloco ser executado
Esse trecho não realiza cálculos, ele apenas escreve os operadores no display, permitindo que a operação seja montada.

## Terceiro bloco – Calcular o resultado
Neste bloco, o código verifica se o botão pressionado foi o "=":
Document.getElementById("display").value recupera a operação completa
Eval() é responsável por interpretar e calcular essa operação

## Último bloco – Valores numéricos
Se o tipo não for uma ação, significa que o botão pressionado é um número.
Nesse caso, o valor é apenas escrito no display, permitindo que o usuário construa a conta passo a passo.
