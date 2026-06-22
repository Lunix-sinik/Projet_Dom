// Sélection des éléments
const plusBtns = document.querySelectorAll(".fa-plus-circle");
const minusBtns = document.querySelectorAll(".fa-minus-circle");
const deleteBtns = document.querySelectorAll(".fa-trash-alt");
const heartBtns = document.querySelectorAll(".fa-heart");

// Fonction de calcul du prix total
function updateTotal() {
  let total = 0;

  // Parcourir toutes les cartes produits encore présentes
  document.querySelectorAll(".card").forEach((card) => {
    // Récupérer le prix unitaire (ex: "100 $")
    const unitPrice = parseInt(
      card.querySelector(".unit-price").textContent
    );

    // Récupérer la quantité
    const quantity = parseInt(
      card.querySelector(".quantity").textContent
    );

    // Ajouter au total
    total += unitPrice * quantity;
  });

  // Mettre à jour l'affichage du total
  document.querySelector(".total").textContent = `${total} $`;
}

// --------------------
// Boutons +
// --------------------
plusBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const quantitySpan = btn.nextElementSibling;

    quantitySpan.textContent =
      parseInt(quantitySpan.textContent) + 1;

    updateTotal();
  });
});

// --------------------
// Boutons -
// --------------------
minusBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const quantitySpan = btn.previousElementSibling;

    let quantity = parseInt(quantitySpan.textContent);

    if (quantity > 0) {
      quantitySpan.textContent = quantity - 1;
      updateTotal();
    }
  });
});

// --------------------
// Suppression d'un produit
// --------------------
deleteBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Supprime tout le bloc produit
    btn.closest(".card-body").remove();

    updateTotal();
  });
});

// --------------------
// Gestion des favoris ❤️
// --------------------
heartBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.style.color === "red") {
      btn.style.color = "black";
    } else {
      btn.style.color = "red";
    }
  });
});

// Initialisation du total
updateTotal();