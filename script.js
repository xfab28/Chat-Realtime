const crearMensaje = (clase, msg) => {
    let div = document.createElement("div");
    div.classList.add(clase);
    div.textContent = msg;

    document.querySelector(".mensajes").appendChild(div);
    document.getElementById("input-msg").value = "";
};

const enviarMensaje = msg => {
    navigator.serviceWorker.ready.then(res => res.active.postMessage(msg));
    crearMensaje("mensaje-enviado", msg);
};

document.getElementById("btn-msg").addEventListener("click", () => enviarMensaje(document.getElementById("input-msg").value));

navigator.serviceWorker.addEventListener("message", e => {
    crearMensaje("mensaje-recibido", e.data);
});

console.log(navigator.serviceWorker)