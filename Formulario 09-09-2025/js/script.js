formulario=document.getElementById("formulario")

formulario.addEventListener("submit", function(event){
    event.preventDefault();
    const datos=new FormData(formulario)
    const n1=Number(datos.get("n1"))
    const n2=Number(datos.get("n2"))
    const result=n1*n2
    const mostrar = document.getElementById("resultado")
    console.log(result)
    mostrar.innerText=result
})