const modal = document.getElementById("modal");
const openModal = document.getElementById("openModal");
const closeModal = document.getElementById("closeModal");

const denunciaForm = document.getElementById("denunciaForm");
const successMessage = document.getElementById("successMessage");
const ratingModule = document.getElementById("ratingModule");

const ratingStars = document.querySelectorAll("#ratingStars i");
const submitRatingBtn = document.getElementById("submitRatingBtn");

const otroCheck = document.getElementById("otroCheck");
const otroContainer = document.getElementById("otroContainer");

const contactoCheck = document.getElementById("contactoCheck");
const contactoContainer = document.getElementById("contactoContainer");

let selectedRating = 0;
let savedFormData = null;

otroContainer.style.display = "none";
contactoContainer.style.display = "none";

openModal.addEventListener("click", () => {
    modal.style.display = "flex";
});

closeModal.addEventListener("click", () => {
    modal.style.display = "none";
    resetModal();
});

otroCheck.addEventListener("change", () => {
    otroContainer.style.display = otroCheck.checked ? "block" : "none";
});

contactoCheck.addEventListener("change", () => {
    contactoContainer.style.display = contactoCheck.checked ? "block" : "none";
});

denunciaForm.addEventListener("submit", function(e) {
    e.preventDefault();
    savedFormData = new FormData(denunciaForm);
    denunciaForm.style.display = "none";
    successMessage.style.display = "block";
    ratingModule.style.display = "block";
});

ratingStars.forEach(star => {
    star.addEventListener("click", () => {
        selectedRating = star.getAttribute("data-value");

        ratingStars.forEach(s => {
            s.classList.remove("fas");
            s.classList.add("far");
        });

        for (let i = 0; i < selectedRating; i++) {
            ratingStars[i].classList.remove("far");
            ratingStars[i].classList.add("fas");
        }
    });
});

submitRatingBtn.addEventListener("click", () => {

    if (selectedRating === 0) {
        alert("Selecciona una calificación");
        return;
    }

    savedFormData.append("calificacion", selectedRating);

    fetch(denunciaForm.action, {
        method: "POST",
        body: savedFormData,
        headers: { 'Accept': 'application/json' }
    }).then(response => {
        if (response.ok) {
            alert("Denuncia y calificación enviadas correctamente");
            modal.style.display = "none";
            resetModal();
        }
    });
});

function resetModal() {
    denunciaForm.reset();
    denunciaForm.style.display = "block";
    successMessage.style.display = "none";
    ratingModule.style.display = "none";

    ratingStars.forEach(s => {
        s.classList.remove("fas");
        s.classList.add("far");
    });

    selectedRating = 0;
    savedFormData = null;

    otroContainer.style.display = "none";
    contactoContainer.style.display = "none";

    otroCheck.checked = false;
    contactoCheck.checked = false;
}