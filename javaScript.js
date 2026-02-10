function Calcular(tipo, valor) { //pode ser um valor ou uma acão
 if(tipo === "acao") {

    if(valor === "c"){
        //limpar o visor
        document.getElementById("display").value = ''

    } 

    if (valor === "+" || valor === '-' || valor === '/' || valor === "." || valor === "*") { //Operador OU- Basta um ser verdadeiro para tudo se tornar verdadeiro
        document.getElementById("display").value += valor
    }

    if(valor === '=') {
        var valor_campo = eval(document.getElementById("display").value)
        document.getElementById("display").value = valor_campo
    }

 } else if (tipo === "valor") {

    
    document.getElementById("display").value += valor

 }



};