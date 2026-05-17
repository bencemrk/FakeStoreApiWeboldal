let termekek = [];
let aktívKategória = "mind";
 
fetch('https://fakestoreapi.com/products')
    .then(response => response.json())
    .then(data => {
        termekek = data;
        kategoriaKeszit(termekek);
        megjelenit(termekek);
    });
 
function kategoriaKeszit(termekek) {
    const kategoriak = ["mind", ...new Set(termekek.map(t => t.category))];
    const div = document.getElementById("kategoriak");

    kategoriak.forEach(kat => {
        const btn = document.createElement("button");
        btn.textContent = kat === "mind" ? "Mind" : kat;
        btn.className = "kat-btn";
        btn.addEventListener("click", () => {
            aktívKategória = kat;
            szur();
        });
        div.appendChild(btn);
    });
}
 
function szur() {
    document.querySelectorAll(".kat-btn").forEach(b => {
        b.classList.toggle("aktiv", b.textContent.toLowerCase() === aktívKategória);
    });
    const beirt = document.getElementById("search").value.toLowerCase();
    const szurt = termekek.filter(elem => {
        const kategoriaPassz = aktívKategória === "mind" || elem.category === aktívKategória;
        const searchPassz = elem.title.toLowerCase().includes(beirt);
        return kategoriaPassz && searchPassz;
    });
    megjelenit(szurt);
}
 
function megjelenit(lista) {
    document.getElementById("container").innerHTML = "";
    lista.forEach(element => {
        const div = document.createElement("div");
        div.className = "card";
        div.innerHTML = `
        <img src="${element.image}" alt="${element.title}">
        <p>${element.title}</p>
        <h5>${element.price}$</h5>
        <button>Kosárba</button>
        `;
        document.getElementById("container").appendChild(div);
    });
}
 
document.getElementById("search").addEventListener("input", szur);