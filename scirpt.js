if ("serviceworker" in navigtor) {
    navigator.servicerworker.register("sw.js").then((registration)=>) {
        console.log("sercice worker registrado com sucesso!", registration);
    
})
.cath((error) => {
    console.log("falha ao tentar registrar o Service worker",error);
});