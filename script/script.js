let numeriRimanenti = [];
let ultimoPremioVinto = 0; // 2=ambo, 3=terna, 4=quaterna, 5=cinquina, 6=tombola

function avvia() {
    const tastoInizio = document.getElementById('inizio');
    if (tastoInizio) {
        tastoInizio.style.display = 'none';
    }
    
    numeri();
    genera();
}

// Generazione dei 90 numeri
function numeri() {
    let numeriMisti = [];
    while(numeriMisti.length < 90) {
        // Genera numero casuale tra 1 e 90
        let n = Math.floor(Math.random() * 90) + 1;
        if(!numeriMisti.includes(n)) {
            numeriMisti.push(n);
        }
    }

    // Sacchetto estrazioni (1-90)
    numeriRimanenti = [];
    for (let i = 1; i <= 90; i++) {
        numeriRimanenti.push(i);
    }
    
    window.cartelleDati = numeriMisti; 
}

function genera() {
    const contenitore = document.getElementById('tabellone');
    const estrai = document.createElement('button');
    estrai.textContent = "Estrai Numero";
    estrai.onclick = estraiNumero;
    estrai.id = "botton";
    contenitore.appendChild(estrai);

    const display = document.createElement('h2');
    display.id = "numero";
    display.textContent = "Inizia la partita!";
    contenitore.appendChild(display);

    const dis = document.createElement('div');
    dis.className = "grid-tabelle";
    
    let indiceDati = 0;

    for (let i = 0; i < 6; i++) {
        const table = document.createElement('table');
        let numeriCartella = [];
        
        // Popoliamo la cartella con 15 numeri
        for (let j = 0; j < 15; j++) {
            numeriCartella.push(window.cartelleDati[indiceDati + j]);
        }
        indiceDati += 15;

        for (let r = 0; r < 3; r++) {
            const tr = document.createElement('tr');
            tr.className = "riga";
            for (let c = 0; c < 5; c++) {
                const td = document.createElement('td');
                // Accesso al numero
                let posizione = Math.floor(r * 5) + c;
                td.textContent = numeriCartella[posizione];
                td.id = "cella-" + numeriCartella[posizione];
                tr.appendChild(td);
            }
            table.appendChild(tr);
        }
        dis.appendChild(table);
    }
    contenitore.appendChild(dis);
}

function estraiNumero() {
    if (numeriRimanenti.length === 0) {
        alert("Gioco terminato!");
        return;
    }

    // Estrazione casuale dal sacchetto
    const indiceCasuale = Math.floor(Math.random() * numeriRimanenti.length);
    const estratto = numeriRimanenti.splice(indiceCasuale, 1)[0];

    document.getElementById('numero').textContent = "Estratto: " + estratto;

    const cella = document.getElementById("cella-" + estratto);
    if (cella) {
        cella.textContent = "X";
        cella.classList.add('beccato');
        punteggi();
    }
}

// Logiche per i punti
function ambo() {
    const righe = document.querySelectorAll('.riga');
    for (let r of righe) {
        if (r.querySelectorAll('.beccato').length >= 2) return true;
    }
    return false;
}

function terna() {
    const righe = document.querySelectorAll('.riga');
    for (let r of righe) {
        if (r.querySelectorAll('.beccato').length >= 3) return true;
    }
    return false;
}

function quaterna() {
    const righe = document.querySelectorAll('.riga');
    for (let r of righe) {
        if (r.querySelectorAll('.beccato').length >= 4) return true;
    }
    return false;
}

function cinquina() {
    const righe = document.querySelectorAll('.riga');
    for (let r of righe) {
        if (r.querySelectorAll('.beccato').length >= 5) return true;
    }
    return false;
}

function tombola() {
    const tabelle = document.querySelectorAll('table');
    for (let t of tabelle) {
        if (t.querySelectorAll('.beccato').length === 15) return true;
    }
    return false;
}

function punteggi() {
    const pArea = document.getElementById('premi');

    if (ultimoPremioVinto < 2 && ambo()) {
        ultimoPremioVinto = 2;
        pArea.innerHTML += "<strong>AMBO</strong><br>";
    } 
    else if (ultimoPremioVinto === 2 && terna()) {
        ultimoPremioVinto = 3;
        pArea.innerHTML += "<strong>TERNA</strong><br>";
    } 
    else if (ultimoPremioVinto === 3 && quaterna()) {
        ultimoPremioVinto = 4;
        pArea.innerHTML += "<strong>QUATERNA</strong><br>";
    } 
    else if (ultimoPremioVinto === 4 && cinquina()) {
        ultimoPremioVinto = 5;
        pArea.innerHTML += "<strong>CINQUINA</strong><br>";
    } 
    else if (ultimoPremioVinto === 5 && tombola()) {
        ultimoPremioVinto = 6;
        pArea.innerHTML += "<strong>TOMBOLA</strong>";
    }
}