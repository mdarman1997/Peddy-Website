
// step -1 create category btn
const loadCategories = () => {
  //fetch the data
  fetch("https://openapi.programming-hero.com/api/peddy/categories")
    .then((res) => res.json())
    .then((data) => displayCategories(data.categories)) 
    .catch((error) => console.log(error));
    // now go to displayCategories
};
// 4th step:
const petItems=()=>{

    //fetch the data
    fetch("https://openapi.programming-hero.com/api/peddy/pets")
    .then((res) => res.json())
    .then((data) => displayPets(data.pets)) 
    .catch((error) => console.log(error));

};

//5th step:

const displayPets=(pets)=>{
 
  const petContainer=document.getElementById("pet-items");
  petContainer.innerHTML="";
if(pets.length == 0)
  {
    petContainer.classList.remove("grid");
    petContainer.innerHTML = `
    <div class="min-h-[300px] flex flex-col gap-5 justify-center items-center">
    
      <img src="images/error.webp" /> 
      <h2 class="text-center text-xl font-bold"> No Content Here in this Category </h2> 
    </div>`;
  } 
  else
   {
    petContainer.classList.add("grid");
  
  }

  pets.forEach((pet)=>{
    
    const card=document.createElement("div");
    card.classList="card card-compact "
    card.innerHTML=`
    <figure  class="h-[200px]">
    <img class="h-full w-full object-cover"
      src="${pet.image}"
      alt="Shoes" />
  </figure>
  <div  class="px-0 py-2 flex flex-col gap-2 ">
  <div> <h2 class="font-bold text-xl" >${pet.pet_name}</h2>
  </div>

  <div class=" flex flex-row">
  <img  class="h-[20px]" src="https://img.icons8.com/?size=100&id=2bbPBbZvbi8l&format=png&color=000000"/>
  <p>${pet.breed}</P>
  </div>
<div class=" flex flex-row">
  <img  class="h-[20px]" src="https://img.icons8.com/?size=100&id=JCzSQKQieZZi&format=png&color=000000"/>
  <p>${pet.date_of_birth}</P>
  </div>
<div class=" flex flex-row">
  <img  class="h-[20px]" src="https://img.icons8.com/?size=100&id=JCzSQKQieZZi&format=png&color=000000"/>
  <p>${pet.gender}</P>
  </div>
<div class=" flex flex-row">
  <img  class="h-[20px]" src="https://img.icons8.com/?size=100&id=85782&format=png&color=000000"/>
  <p>${pet.price}</P>
  </div>

  <div class="flex justify-between ">

  <button class="btn btn-outline btn-accent border-gray-300">
   <img  class="h-[40px]" src="https://img.icons8.com/?size=100&id=24816&format=png&color=000000"/>
  </button>

   <button class="btn btn-outline btn-accent border-gray-300 font-bold">Adopt</button>
  <button onclick="displayDetail(${pet.petId}) " class="btn btn-outline btn-accent border-gray-300 font-bold">Details</button>
  
  </div> 
  </div>
</div>
    
    `;
    petContainer.append(card);

  });

};


// 8th step
const  displayDetail=  async (id)=>{

 const uri=`https://openapi.programming-hero.com/api/peddy/pet/${id}`;
 const res= await fetch(uri);
 const data= await res.json();
console.log(data.petData)
loadDetail(data.petData);

};

//9th step
const loadDetail=(detail)=>{

  const detailContainer=document.getElementById("modal-content");
  detailContainer.innerHTML=`
  <img src="${detail.image}" />
  <p>${detail.pet_details} </p>`

  document.getElementById("showModalData").click();

  // document.getElementById("customModal").showModal();
};



//7th :
const removeActiveClass = () => {
  const buttons = document.getElementsByClassName("category-btn");
 
  for (let btn of buttons) {
    btn.classList.remove("active");
  }
};


// 6th step:

const loadPetByCategory=(data)=>{
  
  
fetch(`https://openapi.programming-hero.com/api/peddy/category/${data}`)
    .then((res) => res.json())
    .then((data) => {

      removeActiveClass();
   
      const activeBtn= document.getElementById(`btn-${data.data[0].category}`);
    
      activeBtn.classList.add("active");
     
      displayPets(data.data);
    }) 
    .catch((error) => console.log(error));

}


// 2nd : Create DisplayCategories
const displayCategories = (categories) => {
  const categoryContainer = document.getElementById("categories");

  categories.forEach((item) => {
    
  
    //3rd: create a button
    const buttonContainer = document.createElement("div");

    buttonContainer.innerHTML = `
      <button id="btn-${item.category}" onclick="loadPetByCategory('${item.category}')" class="btn btn-lg border-sky-500 category-btn   rounded-full sm:btn-sm md:btn-md lg:btn-lg"> <img class="h-[40px]" src="${item.category_icon}" />
      <div class="font-bold text-2xl"> 
       ${item.category}</div>
      </button>
    `;
    
  

    //add button to catagory container
    categoryContainer.append(buttonContainer);
  });
};



loadCategories();
petItems();

