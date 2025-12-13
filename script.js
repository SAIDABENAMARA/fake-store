

fetch('https://fakestoreapi.com/products')
  .then(response => response.json())
  .then(data => { 
    console.log(data)
// data n'éxiste que la
// appeler afficherproduits
afficherproduits(data)

});

  

  //role: fonction affiche dans la page web les cartes des produits 
  //para: des produits -> tableau d'objet
  //return rien
function afficherproduits(tableaudeproduits){
    //affiche tous les titers des produits 
  //prendre des produites un par un ->foreeach
  //

  tableaudeproduits.forEach(produit => {
    let titre = produit.title
    let prix = produit.price
    let image = produit.image
    let category = produit.category
    let btn = produit.btn
    console.log(produit.title)
    console.log(produit.price)
    console.log(produit.image)
    
    
    document.getElementById("section2").innerHTML +=


    
    ` <div class="carte  flex space-between">
        
        <img src="${image}" class="image ">
        <div>
        <h2 class="font-size"> ${titre}</h2>
        <p class="flex"> ${prix} </p>
        <p>${produit.category}</p>
        
        
     </div>
    `
    
    
    
    
  });

  








  }

  