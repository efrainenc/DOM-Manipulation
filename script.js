// Hide both forms on load
window.addEventListener("DOMContentLoaded", () => {
    document.getElementById("newContent").style.display = "none";
    document.getElementById("filterContent").style.display = "none";
});


/* TOGGLE FILTER MENU */
function showFilter() {

    const filterForm = document.getElementById("filterContent");
    const newForm = document.getElementById("newContent");

    // Always hide add form when opening filter
    newForm.style.display = "none";

    // Toggle filter visibility
    if (filterForm.style.display === "none") {
        filterForm.style.display = "block";
    } else {
        filterForm.style.display = "none";
    }
}


/* TOGGLE ADD NEW ARTICLE FORM */
function showAddNew() {

    const newForm = document.getElementById("newContent");
    const filterForm = document.getElementById("filterContent");

    // Always hide filter when opening add form
    filterForm.style.display = "none";

    // Toggle add form visibility
    if (newForm.style.display === "none") {
        newForm.style.display = "flex";
    } else {
        newForm.style.display = "none";
    }
}


/* FILTER ARTICLES */
function filterArticles() {

    const showOpinion = document.getElementById("opinionCheckbox").checked;
    const showRecipe = document.getElementById("recipeCheckbox").checked;
    const showUpdate = document.getElementById("updateCheckbox").checked;

    const allArticles = document.querySelectorAll("#articleList article");

    allArticles.forEach(article => {

        if (article.classList.contains("opinion")) {
            article.style.display = showOpinion ? "block" : "none";
        }

        if (article.classList.contains("recipe")) {
            article.style.display = showRecipe ? "block" : "none";
        }

        if (article.classList.contains("update")) {
            article.style.display = showUpdate ? "block" : "none";
        }

    });
}


/* ADD NEW ARTICLE */
function addNewArticle() {

    const titleInput = document.getElementById("inputHeader");
    const textInput = document.getElementById("inputArticle");

    const opinionRadio = document.getElementById("opinionRadio");
    const recipeRadio = document.getElementById("recipeRadio");
    const lifeRadio = document.getElementById("lifeRadio");

    const title = titleInput.value.trim();
    const text = textInput.value.trim();

    // Validate input
    if (title === "" || text === "") {
        alert("Please fill out all fields.");
        return;
    }

    let articleClass = "";
    let markerText = "";

    if (opinionRadio.checked) {
        articleClass = "opinion";
        markerText = "Opinion";
    } 
    else if (recipeRadio.checked) {
        articleClass = "recipe";
        markerText = "Recipe";
    } 
    else if (lifeRadio.checked) {
        articleClass = "update";
        markerText = "Update";
    } 
    else {
        alert("Please select an article type.");
        return;
    }

    // Create article element
    const article = document.createElement("article");
    article.classList.add(articleClass);

    // Marker
    const marker = document.createElement("span");
    marker.classList.add("marker");
    marker.textContent = markerText;

    // Title
    const h2 = document.createElement("h2");
    h2.textContent = title;

    // Text paragraph
    const p = document.createElement("p");
    p.textContent = text;

    // Read more link
    const linkP = document.createElement("p");
    const link = document.createElement("a");
    link.href = "moreDetails.html";
    link.textContent = "Read more...";
    linkP.appendChild(link);

    // Assemble article
    article.appendChild(marker);
    article.appendChild(h2);
    article.appendChild(p);
    article.appendChild(linkP);

    // Add to page
    document.getElementById("articleList").appendChild(article);

    // Clear form
    titleInput.value = "";
    textInput.value = "";
    opinionRadio.checked = false;
    recipeRadio.checked = false;
    lifeRadio.checked = false;

    // Hide form after submission
    document.getElementById("newContent").style.display = "none";

    // Reapply filtering so new article obeys current filter settings
    filterArticles();
}