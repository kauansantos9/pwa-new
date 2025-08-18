self.addEventListener("install", (event) => {
    caches.open("todo-mara").then((cache) =>{
    console.log("cache aberto!")
    cache.add(indexedDB.html)
 });
});