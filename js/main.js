// =============================================
// spinner
let spinnercontainer = document.querySelector(".spinnercontainer");
let spinnercontainers = document.querySelector(".spinnercontainers");
function showSpinner() {
  spinnercontainer.classList.remove("d-none");
}

function hideSpinner() {
  spinnercontainer.classList.add("d-none");
}
// ==============================================================
let name = document.getElementById("name");
let email = document.getElementById("email");
let phone = document.getElementById("phone");
let age = document.getElementById("age");
let password = document.getElementById("password");
let rpassword = document.getElementById("rpassword");
let sbtnc = document.querySelector(".sbtnc");

function validationcontact(element) {
  var val = element.value;
  var id = element.id;

  let regex = {
    name: /^[a-zA-Z ]+$/,
    email:
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
    phone: /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/,
    age: /^(0?[1-9]|[1-9][0-9]|1[1-9][0-9]|200)$/,
    password: /^(?=.*\d)(?=.*[a-z])[0-9a-zA-Z]{8,}$/,
  };

  let isValid;

  if (id === "rpassword") {
    isValid = val === password.value;
  } else {
    isValid = regex[id].test(val);
  }

  if (isValid) {
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
    element.nextElementSibling.classList.replace("d-block", "d-none");
  } else {
    element.classList.remove("is-valid");
    element.classList.add("is-invalid");
    element.nextElementSibling.classList.replace("d-none", "d-block");
  }

  if (
    regex.name.test(name.value) &&
    regex.email.test(email.value) &&
    regex.phone.test(phone.value) &&
    regex.age.test(age.value) &&
    regex.password.test(password.value) &&
    rpassword.value === password.value
  ) {
    sbtnc.removeAttribute("disabled");
  } else {
    sbtnc.setAttribute("disabled", true);
  }

  return isValid;
}
// ===========================================================================
// nav
let toggelbtn = document.querySelector(".open-close-icon");
let slider = document.querySelector(".slider");
let links = document.querySelectorAll(".links");
toggelbtn.addEventListener("click", function () {
  slider.classList.toggle("active");
  for (let i = 0; i < links.length; i++) {
    setTimeout(() => {
      links[i].classList.toggle("active");
    },200+ i*100);
  }
  toggelbtn.classList.toggle("fa-align-justify");
  toggelbtn.classList.toggle("fa-x");
});

// ============================================================
// mainapi
async function firsrappearance() {
  let api = await fetch(
    "https://www.themealdb.com/api/json/v1/1/search.php?f=a"
  );
  let resp = await api.json();
  return resp.meals;
}

async function displayfirstpage() {
  let category = localStorage.getItem("mealCategory"); 
  let area =localStorage.getItem("mealarea")
  let ingrdiants = localStorage.getItem("mealingrediants");
  let elements;

  if (category) {
    elements = await catageorymain(category);
     } 
 else if (area) {
   elements = await areamain(area);
 } else if (ingrdiants) {
   elements = await ingrediantsmain(ingrdiants);
 } else {
   elements = await firsrappearance();
 }
  let cartona = "";
  for (let i = 0; i < elements.length; i++) {
    cartona += `
      <div class="col-md-3 col-sm-6 mb-3 melimg mealid"  data-id="${elements[i].idMeal}">
        <div class="card w-100">
          <img src="${elements[i].strMealThumb}" class="card-img-top w-100" alt="${elements[i].strMeal}" />
          <div class="layer d-flex justify-content-center align-items-center">
            <h1>${elements[i].strMeal}</h1>
          </div>
        </div>
      </div>
    `;
  }
  document.querySelector(".fpage").innerHTML = cartona;
  hideSpinner();
  theiddisplay();
}
let fpage = document.querySelector(".fpage");
if (fpage) {
  displayfirstpage();
}

// ============================================================
// search
let thefletter = document.querySelector("#thefletter");
let thename = document.querySelector("#thename");

if (thename) {
  thename.addEventListener("input", async function (e) {
    displaybyname(e.target.value);
  });
}

async function displaybyname(element) {
  spinnercontainers.classList.remove("d-none");
  let api = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${element}`
  );
  let resp = await api.json();
console.log(resp.meals);

  let cartona = "";
  for (let i = 0; i < resp.meals.length; i++) {
    cartona += `
      <div class="col-md-3 col-sm-6 mb-3 melimg mealid" data-id="${resp.meals[i].idMeal}">
        <div class="card w-100">
          <img src="${resp.meals[i].strMealThumb}" class="card-img-top w-100" alt="${resp.meals[i].strMeal}" />
          <div class="layer d-flex justify-content-center align-items-center">
            <h1>${resp.meals[i].strMeal}</h1>
          </div>
        </div>
      </div>
    `;
  }

  document.querySelector(".fspage").innerHTML = cartona;
   theiddisplay();
  spinnercontainers.classList.add("d-none");
}

if (thefletter) {
  thefletter.addEventListener("input", async function (e) {
    displaybyname(e.target.value);
  });
}

async function displayfletter(element) {
  let api;
  if (element != null) {
    api = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?f=${element}`
    );
  } else {
    api = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=a`);
  }

  let resp = await api.json();

  let cartona = "";
  for (let i = 0; i < resp.meals.length; i++) {
    cartona += `
      <div class="col-md-3 col-sm-6 mb-3 melimg mealid " data-id="${resp.meals[i].idMeal}">
        <div class="card w-100">
          <img src="${resp.meals[i].strMealThumb}" class="card-img-top w-100" alt="${resp.meals[i].strMeal}" />
          <div class="layer d-flex justify-content-center align-items-center">
            <h1>${resp.meals[i].strMeal}</h1>
          </div>
        </div>
      </div>
    `;
  }
  document.querySelector(".fspage").innerHTML = cartona;
   theiddisplay();
  hideSpinner();
}
// ====================================================================================
// categories

async function displaycategories() {
  let api = await fetch(
    `https://www.themealdb.com/api/json/v1/1/categories.php`
  );
  let resp = await api.json();
  console.log(resp);
  let cartona = "";
  for (let i = 0; i < resp.categories.length; i++) {
    cartona += `
      <div class="col-md-3 col-sm-6 mb-3 melimg mealcategory  " data-category="${
        resp.categories[i].strCategory
      }">
        <div class="card w-100">
          <img src="${
            resp.categories[i].strCategoryThumb
          }" class="card-img-top w-100" alt="#" />
          <div class="layer d-flex justify-content-center align-items-center flex-column" >
            <h1 >${resp.categories[i].strCategory}</h1>
            <p class="py-2 px-2 text-center">${resp.categories[
              i
            ].strCategoryDescription
              .trim()
              .split(/\s+/)
              .slice(0, 15)
              .join(" ")}</p>
          </div>
        </div>
      </div>
    `;
  }
  document.querySelector(".cpage").innerHTML = cartona;
  hideSpinner();
  thecategorydisplay();
}
let cpage = document.querySelector(".cpage");
if (cpage) {
  displaycategories();
}
// ============================================================================================================
// ingredient
async function displayingredient() {
  let api = await fetch(
    `https://www.themealdb.com/api/json/v1/1/list.php?i=list`
  );
  let resp = await api.json();
  console.log(resp.meals[30]);
  let cartona = "";

  for (let i = 0; i < 20; i++) {
    let description = resp.meals[i].strDescription || "";
    let words = description.trim().split(/\s+/);
    if (words.length > 20) {
      description = words.slice(0, 20).join(" ") + "...";
    }
    cartona += `
      <div class="col-md-3 col-sm-6 mb-3 melimg mealingrediants" data-ingrediants="${resp.meals[i].strIngredient}">
        <div class="text-white text-center w-100">
        <i class="fa-solid fa-drumstick-bite fa-4x"></i>
            <h1 >${resp.meals[i].strIngredient}</h1>
            <p class="py-2 px-2 text-center">${description}</p>
          </div>
        </div>
      </div>
    `;
  }
  document.querySelector(".ingrd").innerHTML = cartona;
  theingrediantsdisplay();
hideSpinner();
}
let ingrd = document.querySelector(".ingrd");
if (ingrd) {
  displayingredient();
}
// =====================================================================================
// area
async function displayarea() {
  let api = await fetch(
    `https://www.themealdb.com/api/json/v1/1/list.php?a=list`
  );
  let resp = await api.json();
  console.log(resp.meals);
  let cartona = "";
  for (let i = 0; i < resp.meals.length; i++) {
    cartona += `
      <div class="col-md-3 col-sm-6 mb-3 melimg mealarea" data-area="${resp.meals[i].strArea}">
        <div class="text-white text-center w-100"> 
        <i class="fa-solid fa-house-laptop fa-4x"></i>
            <h1 >${resp.meals[i].strArea}</h1>
          </div>
        </div>
      </div>
    `;
  }
  document.querySelector(".area").innerHTML = cartona;
  theareadisplay();
  spinnercontainer.classList.add("d-none");
}
let area = document.querySelector(".area");
if (area) {
  displayarea();
}
 
// =================================================================
// diplaydetails


async function displaydetails(id) {
  let api = await fetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
  );
  let resp = await api.json();

  let element = resp.meals[0]; 
  
   
  let cartona = `
    <div class="col-md-4">
      <img src="${element.strMealThumb}" alt="#" class="w-100">
      <h1 class="text-white">${element.strMeal}</h1>
    </div>

    <div class="col-md-8 text-white">
      <h1>Instructions</h1>
      <p>${element.strInstructions}</p>
      <h2>Area : <span>${element.strArea}</span></h2> 
      <h2>Category : <span>${element.strCategory}</span></h2> 

      <h2 class="my-3">Recipes:</h2>
      <div class="theingrds"></div>

      <h1>Tags :</h1>

      <button class="btn btn-success">
        <a class="text-decoration-none text-white" href="${element.strSource}">Source</a>
      </button>

      <button class="btn btn-danger">
        <a class="text-decoration-none text-white" href="${element.strYoutube}">Youtube</a>
      </button>
    </div>
  `;
  document.querySelector(".detailscon").innerHTML = cartona;

  let the2carotna = "";

  for (let i = 1; i <= 20; i++) {
    let ingredient = element[`strIngredient${i}`];
    
     console.log(ingredient);

    if (ingredient !== "" && ingredient!=null) {
      the2carotna += `
        <span class="recipe badge  text-black m-1 p-2">
          ${ingredient}
        </span>
      `;
    }
  }

 
  document.querySelector(".theingrds").innerHTML = the2carotna;
hideSpinner(); 
  
}
function theiddisplay(){
  let mealid = document.querySelectorAll(".mealid");
  if (mealid) {
    for (let i = 0; i < mealid.length; i++) {
      mealid[i].addEventListener("click", async function () {
        let themealids = this.getAttribute("data-id");
          localStorage.setItem("mealID", themealids);
        window.location.href = "details.html";
      });
    }
  }

}
window.addEventListener("DOMContentLoaded", () => {
  let detailsContainer = document.querySelector(".detailscon");
  if (detailsContainer) {
    let id = localStorage.getItem("mealID");
  
    
    if (id) {
      displaydetails(id); 
      
    }
  }
});


// ============================================================
// catagory clicker
function thecategorydisplay(){
  let mealcategory = document.querySelectorAll(".mealcategory");
  if (mealcategory) {
    for (let i = 0; i < mealcategory.length; i++) {
      mealcategory[i].addEventListener("click", async function () {
        let mealcategory = this.getAttribute("data-category");
        localStorage.setItem("mealCategory", mealcategory);
        window.location.href = "index.html";
      });
    }
  }
}

async function catageorymain(id){
  let api =await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${id}`)
  let resp=await api.json()
  return resp.meals

}

// ==================================================================
// area clicker
function theareadisplay() {
  let mealarea = document.querySelectorAll(".mealarea");
  if (mealarea) {
    for (let i = 0; i < mealarea.length; i++) {
      mealarea[i].addEventListener("click", async function () {
        let mealarea = this.getAttribute("data-area");
        localStorage.setItem("mealarea", mealarea);
        window.location.href = "index.html";
      });
    }
  }
}

async function areamain(id) {
  let api = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${id}`);
  let resp = await api.json();
  return resp.meals;
}
// ====================================================================
// ingrdiants clicker
function theingrediantsdisplay() {
  let mealingrediants = document.querySelectorAll(".mealingrediants");
  if (mealingrediants) {
    for (let i = 0; i < mealingrediants.length; i++) {
      mealingrediants[i].addEventListener("click", async function () {
        let mealingrediants = this.getAttribute("data-ingrediants");
        localStorage.setItem("mealingrediants", mealingrediants);
        window.location.href = "index.html";
      });
    }
  }
}

async function ingrediantsmain(id) {
  let api = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?i=${id}`
  );
  let resp = await api.json();
  return resp.meals;
}
// ===============================================================
// search clicker
function thesearchdisplay() {
  let mealsearch = document.querySelectorAll(".mealsearch");
  if (mealsearch) {
    for (let i = 0; i < mealsearch.length; i++) {
      mealsearch[i].addEventListener("click", async function () {
        let mealsearch = this.getAttribute("data-search");
        localStorage.setItem("mealsearch", mealsearch);
        window.location.href = "index.html";
      });
    }
  }
}

async function searchmain(id) {
  let api = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?i=${id}`
  );
  let resp = await api.json();
  return resp.meals;
}