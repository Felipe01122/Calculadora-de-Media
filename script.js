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

    const soma = (Number(n1)) + (Number(n2)) + (Number(n3)) + (Number(n4))
    const media = Number((soma / 4).toFixed(2));


   if(media >= 6){
    mensagem.textContent = `Aprovado com a média: ${media.toFixed(2)}`
   }else if(media >= 5){
    mensagem.textContent = `Você ficou de recuperação sua média foi: ${media.toFixed(2)}`
   }else{
    mensagem.textContent = `Você foi reprovado, sua média foi de: ${media.toFixed(2)}` 
   }
   
}