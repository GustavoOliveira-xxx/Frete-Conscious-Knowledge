function calcularFrete() {
    let valorcompra = Number(document.getElementById('totalcompra').value)
    let distancia = Number(document.getElementById('distancia').value)
    let decisaocliente = document.getElementById('clientePremium').value

    let frete = 0
    let totalapagar = 0
    
    let tipotexto = decisaocliente == 'sim' ? "Cliente Premium" : "Cliente Comum";

    if (decisaocliente == 'sim' || (valorcompra >= 150 && distancia <= 90)) {
        totalapagar = valorcompra 

        document.getElementById("resultado").innerHTML =
        `Valor do Pedido: ${valorcompra}R$<br>
        Distância Total: ${distancia}km<br>
        Tipo de Cliente: ${tipotexto} ou Comum coberto pelas condições do pedido/distância<br>
        Valor do frete: R$${frete}<br>
        Total a pagar: R$ ${totalapagar}<br>`; 
    }

    else if (decisaocliente == 'nao') {
        frete = distancia * 2
        totalapagar = valorcompra + frete 

        document.getElementById("resultado").innerHTML =
        `Valor do Pedido: ${valorcompra}R$<br>
        Distância Total: ${distancia}km<br>
        Tipo de Cliente: ${tipotexto}<br>
        Valor do frete: R$${frete}<br>
        Total a pagar: R$ ${totalapagar}<br>`;
    }

    else {
        alert('Erro, informações não digitadas corretamente.')
    }
}