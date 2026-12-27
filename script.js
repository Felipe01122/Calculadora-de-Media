function calcularMedia(){
    const n1 = document.getElementById("nota1").value;
    const n2 = document.getElementById("nota2").value;
    const n3 = document.getElementById("nota3").value;
    const n4 = document.getElementById("nota4").value;
    const mensagem = document.getElementById("resposta");

    if(n1 === "" || n2 === "" || n3 === "" || n4 === ""){
        mensagem.textContent = "Alguma nota ficou vazia!!"
        return
    }

    const notas = [n1, n2, n3, n4]
    let soma = 0;
    for(let i = 0; i < notas.length; i++){
        soma  = soma + Number(notas[i])
    }
    const media = Number((soma / notas.length).toFixed(2));


   if(media >= 6){
    mensagem.textContent = `Aprovado com a média: ${media.toFixed(2)}`
   }else if(media >= 5){
    mensagem.textContent = `Você ficou de recuperação sua média foi: ${media.toFixed(2)}`
   }else{
    mensagem.textContent = `Você foi reprovado, sua média foi de: ${media.toFixed(2)}` 
   }
   
}
