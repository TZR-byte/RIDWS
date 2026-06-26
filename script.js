document.addEventListener("DOMContentLoaded", function () {
    const renaultVozila = [
        {
            id: 1,
            model: "Clio",
            verzija: "E-Tech full hybrid 145",
            cijena: 22400,
            godina: 2023,
            slika: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Renault_Clio_III_Phase_I_Dreit%C3%BCrer_1_1.2_16V.JPG/1280px-Renault_Clio_III_Phase_I_Dreit%C3%BCrer_1_1.2_16V.JPG",
            akcija: true,
            spec: { motor: "1.6 Hybrid", snaga: "145 KS", mjenjac: "Automatski", potrosnja: "4.2 l/100km" }
        },
        {
            id: 2,
            model: "Captur",
            verzija: "Techno TCe 90",
            cijena: 20900,
            godina: 2022,
            slika: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/2024_Renault_Captur_II_Automesse_Ludwigsburg_2024_IMG_1506.jpg/1920px-2024_Renault_Captur_II_Automesse_Ludwigsburg_2024_IMG_1506.jpg",
            akcija: false,
            spec: { motor: "1.0 Turbo", snaga: "90 KS", mjenjac: "Ručni (6 stupnjeva)", potrosnja: "5.8 l/100km" }
        },
        {
            id: 3,
            model: "Megane",
            verzija: "E-Tech Electric EV60",
            cijena: 38500,
            godina: 2024,
            slika: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/2017_Renault_Megane_Dynamique_S_NAV_DC_1.5_Front.jpg/1920px-2017_Renault_Megane_Dynamique_S_NAV_DC_1.5_Front.jpg",
            akcija: true,
            spec: { motor: "Elektromotor", snaga: "220 KS", mjenjac: "Reduktor", potrosnja: "16 kWh/100km" }
        },
        {
            id: 4,
            model: "Austral",
            verzija: "Iconic Esprit Alpine mild hybrid 160",
            cijena: 34900,
            godina: 2024,
            slika: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Renault_Austral_1X7A6753.jpg/1920px-Renault_Austral_1X7A6753.jpg",
            akcija: false,
            spec: { motor: "1.3 Mild Hybrid", snaga: "160 KS", mjenjac: "CVT Automatik", potrosnja: "6.2 l/100km" }
        },
        {
            id: 5,
            model: "Arkana",
            verzija: "Esprit Alpine E-Tech full hybrid 145",
            cijena: 29800,
            godina: 2023,
            slika: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Renault_Arkana_%28CMF-B%29_Facelift_IMG_9961.jpg/330px-Renault_Arkana_%28CMF-B%29_Facelift_IMG_9961.jpg",
            akcija: false,
            spec: { motor: "1.6 Hybrid", snaga: "145 KS", mjenjac: "Automatski", potrosnja: "4.8 l/100km" }
        },
        {
            id: 6,
            model: "Twingo",
            verzija: "Equilibre E-Tech Electric",
            cijena: 24200,
            godina: 2022,
            slika: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Renault_Twingo_Dynamique_%28III%29_%E2%80%93_Frontansicht%2C_24._Oktober_2015%2C_M%C3%BCnster.jpg/960px-Renault_Twingo_Dynamique_%28III%29_%E2%80%93_Frontansicht%2C_24._Oktober_2015%2C_M%C3%BCnster.jpg",
            akcija: true,
            spec: { motor: "Elektromotor", snaga: "82 KS", mjenjac: "Reduktor", potrosnja: "15.1 kWh/100km" }
        },
        {
            id: 7,
            model: "Espace",
            verzija: "Techno E-Tech full hybrid 200",
            cijena: 42300,
            godina: 2024,
            slika: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/2015-present_Renault_Espace_Front.jpg/960px-2015-present_Renault_Espace_Front.jpg",
            akcija: false,
            spec: { motor: "1.2 Hybrid", snaga: "200 KS", mjenjac: "Automatski", potrosnja: "4.7 l/100km" }
        },
        {
            id: 8,
            model: "Rafale",
            verzija: "Esprit Alpine E-Tech full hybrid 200",
            cijena: 44900,
            godina: 2024,
            slika: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Renault_Rafale_E-Tech_Plug-in_Hybrid_300_4x4_Atelier_Alpine_%E2%80%93_f_30032025.jpg/960px-Renault_Rafale_E-Tech_Plug-in_Hybrid_300_4x4_Atelier_Alpine_%E2%80%93_f_30032025.jpg",
            akcija: true,
            spec: { motor: "1.2 Hybrid", snaga: "200 KS", mjenjac: "Automatski", potrosnja: "4.7 l/100km" }
        },
        {
            id: 9,
            model: "Kangoo",
            verzija: "Authentic TCe 130",
            cijena: 25600,
            godina: 2023,
            slika: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/2024_Renault_Kangoo_in_Mineral_White%2C_front_left%2C_06-12-2025.jpg/960px-2024_Renault_Kangoo_in_Mineral_White%2C_front_left%2C_06-12-2025.jpg",
            akcija: false,
            spec: { motor: "1.3 Benzin", snaga: "130 KS", mjenjac: "Ručni (6 stupnjeva)", potrosnja: "6.4 l/100km" }
        },
        {
            id: 10,
            model: "Kadjar",
            verzija: "Blue dCi 115 Intens",
            cijena: 28900,
            godina: 2022,
            slika: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/2016_Renault_Kadjar_Dynamique_NAV_DCi_1.5_Front.jpg/960px-2016_Renault_Kadjar_Dynamique_NAV_DCi_1.5_Front.jpg",
            akcija: false,
            spec: { motor: "1.5 Dizel", snaga: "115 KS", mjenjac: "Ručni (6 stupnjeva)", potrosnja: "5.2 l/100km" }
        }
    ];

    const catalogGrid = document.getElementById("catalogGrid");
    const filterModel = document.getElementById("filterModel");
    const filterCijena = document.getElementById("filterCijena");
    const filterGodina = document.getElementById("filterGodina");
    const vehicleCount = document.getElementById("vehicleCount");

    if (catalogGrid) {
        function renderKatalog(izabraniAuti) {
            catalogGrid.innerHTML = "";
            vehicleCount.textContent = `Pronađeno: ${izabraniAuti.length}`;
            if (izabraniAuti.length === 0) {
                catalogGrid.innerHTML = `<div class="col-12 text-center my-4"><p class="alert alert-secondary">Niti jedno vozilo ne odgovara postavljenim filtrima.</p></div>`;
                return;
            }
            izabraniAuti.forEach(auto => {
                const col = document.createElement("div");
                col.className = "col-md-6 col-12 vehicle-card-wrapper";
                const akcijaZznacka = auto.akcija ? `<span class="badge-akcija">AKCIJA</span>` : '';
                col.innerHTML = `
                    <div class="card h-100 vehicle-card">
                        ${akcijaZznacka}
                        <img src="${auto.slika}" class="card-img-top" alt="${auto.model}">
                        <div class="card-body d-flex flex-column">
                            <h4 class="fw-bold mb-1">Renault ${auto.model}</h4>
                            <p class="text-muted small flex-grow-1">${auto.verzija}</p>
                            <div class="d-flex justify-content-between align-items-center mt-3">
                                <span class="text-muted small">Godina: <strong>${auto.godina}.</strong></span>
                                <span class="fs-5 fw-bold text-dark">${auto.cijena.toLocaleString('hr-HR')} €</span>
                            </div>
                            <button class="btn btn-warning mt-3 w-100 fw-semibold btn-detalji" data-id="${auto.id}">Detaljnije</button>
                        </div>
                    </div>
                `;
                catalogGrid.appendChild(col);
            });

            document.querySelectorAll(".btn-detalji").forEach(gumb => {
                gumb.addEventListener("click", function () {
                    const autoId = parseInt(this.getAttribute("data-id"));
                    prikaziModal(autoId);
                });
            });
        }

        function filtrirajVozila() {
            const odabraniModel = filterModel.value;
            const odabranaCijena = parseFloat(filterCijena.value) || Infinity;
            const odabranaGodina = filterGodina.value;
            const filtriraniRezultati = renaultVozila.filter(auto => {
                const uvjetModel = (odabraniModel === "svi" || auto.model === odabraniModel);
                const uvjetCijena = auto.cijena <= odabranaCijena;
                const uvjetGodina = (odabranaGodina === "sve" || auto.godina >= parseInt(odabranaGodina));
                return uvjetModel && uvjetCijena && uvjetGodina;
            });
            renderKatalog(filtriraniRezultati);
        }

        filterModel.addEventListener("change", filtrirajVozila);
        filterCijena.addEventListener("input", filtrirajVozila);
        filterGodina.addEventListener("change", filtrirajVozila);
        document.getElementById("btnReset").addEventListener("click", () => {
            setTimeout(renderKatalog, 50, renaultVozila);
        });
        renderKatalog(renaultVozila);
    }

    function prikaziModal(id) {
        const auto = renaultVozila.find(a => a.id === id);
        if (!auto) return;
        document.getElementById("modalTitle").textContent = `Renault ${auto.model} - Tehničke specifikacije`;
        const modalBody = document.getElementById("modalBody");
        modalBody.innerHTML = `
            <div class="text-center mb-3">
                <img src="${auto.slika}" class="img-fluid rounded mb-3 shadow-sm" alt="${auto.model}">
                <h5 class="fw-bold">${auto.verzija}</h5>
            </div>
            <table class="table table-sm table-striped border mt-2">
                <tbody>
                    <tr><td class="fw-semibold px-2">Pogonski agregat:</td><td>${auto.spec.motor}</td></tr>
                    <tr><td class="fw-semibold px-2">Ukupna snaga:</td><td>${auto.spec.snaga}</td></tr>
                    <tr><td class="fw-semibold px-2">Mjenjački sklop:</td><td>${auto.spec.mjenjac}</td></tr>
                    <tr><td class="fw-semibold px-2">Prosječna potrošnja:</td><td>${auto.spec.potrosnja}</td></tr>
                    <tr><td class="fw-semibold px-2">Godina proizvodnje:</td><td>${auto.godina}. godina</td></tr>
                    <tr><td class="fw-semibold px-2">Informativna cijena:</td><td class="fw-bold text-success">${auto.cijena.toLocaleString('hr-HR')} €</td></tr>
                </tbody>
            </table>
            <div class="alert alert-warning small m-0 mt-3 text-center">
                Vozilo je spremno za testnu vožnju. Posjetite nas ili pošaljite upit!
            </div>
        `;

        const myModal = new bootstrap.Modal(document.getElementById('vehicleModal'));
        myModal.show();
    }

    const serviceForm = document.getElementById("serviceForm");
    const serviceAlert = document.getElementById("serviceAlert");

    if (serviceForm) {
        serviceForm.addEventListener("submit", function (e) {
            e.preventDefault();
            
            const ime = document.getElementById("srvName").value.trim();
            const kontakt = document.getElementById("srvContact").value.trim();
            const datum = document.getElementById("srvDate").value;
            const hitnost = document.querySelector('input[name="srvUrgency"]:checked').value;

            serviceAlert.className = "alert d-none";

            if (ime === "" || kontakt === "" || datum === "") {
                serviceAlert.classList.remove("d-none");
                serviceAlert.classList.add("alert-danger");
                serviceAlert.textContent = "❌ Pogreška: Molimo ispunite sva obavezna polja označena sa zvjezdicom (*).";
                return;
            }

            serviceAlert.classList.remove("d-none");
            serviceAlert.classList.add("alert-success");
            serviceAlert.innerHTML = `✔ <strong>Zahtjev uspješno evidentiran!</strong><br>Poštovani ${ime}, Vaš termin za datum <strong>${datum}</strong> (Razina hitnosti: <strong>${hitnost}</strong>) predan je voditelju poslovnice u Renault autokuća HD. Kontaktirat ćemo Vas povratno na: ${kontakt}.`;
            
            serviceForm.reset();
        });
    }
    const contactForm = document.getElementById("contactForm");
    const contactAlert = document.getElementById("contactAlert");

    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const ime = document.getElementById("conName").value.trim();
            const email = document.getElementById("conEmail").value.trim();
            const naslov = document.getElementById("conSubject").value.trim();
            const poruka = document.getElementById("conMessage").value.trim();
            contactAlert.className = "alert d-none";
            if (ime === "" || email === "" || naslov === "" || poruka === "") {
                contactAlert.classList.remove("d-none");
                contactAlert.classList.add("alert-danger");
                contactAlert.textContent = "❌ Pogreška: Sva polja su obavezna za slanje izravnog upita.";
                return;
            }
            contactAlert.classList.remove("d-none");
            contactAlert.classList.add("alert-success");
            contactAlert.innerHTML = `✔ <strong>Poruka poslana!</strong> Hvala Vam, ${ime}. Naš prodajni tim odgovorit će Vam na e-mail adresu u najkraćem roku.`;
            contactForm.reset();
        });
    }
});