self.addEventListener("install", () => {
    console.log("Service worker instalado");
});

self.addEventListener("activate", () => {
    console.log("El service worker esta activo");
});

self.addEventListener("message", async e => {
    let clientes = await self.clients.matchAll();
    let emisor = e.source.id;
    console.log(e);
    await clientes.forEach(cliente => {
        if (cliente.id != emisor) {
            cliente.postMessage(e.data);
        }
    });
});

