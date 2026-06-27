const weatherApiKey = "5aef0daa45939f66ef623fcef6c7627c"
const weatherAPIURL = `https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={API key}&units=metric`
const galleryImages = [
    {
        src:"./assets/gallery/image1.jpg",
        alt:"Thumbnail Image 1"
    },
    {
        src:"./assets/gallery/image2.jpg",
        alt:"Thumbnail Image 2"
    },
    {
        src:"./assets/gallery/image3.jpg",
        alt:"Thumbnail Image 3"
    }
]

let products = [
    {src:"./assets/products/img6.png", alt:"AstroFiction", title:"AstroFiction",author:"John Doe",price:"49.90"},
    {src:"./assets/products/img1.png", alt:"Space Odissey", title:"Space Odissey",author:"Marie Anne",price:"35.00"},
    {src:"./assets/products/img2.png", alt:"Doomed City", title:"Doomed City",author:"Jason Cobert",price:"0"},
    {src:"./assets/products/img3.png", alt:"Dog Painting", title:"Dog Painting",author:"Tulasi Sree",price:"0"},
    {src:"./assets/products/img4.png", alt:"Our thoughts", title:"Our thoughts",author:"Mallika",price:"49.43"},
    {src:"./assets/products/img5.png", alt:"Cyborg", title:"Cyborg",author:"Pavan",price:"89.43"}
]

// Menu Section
function menuHandler(){
    document.querySelector('#open-nav-menu').addEventListener("click",function(){
        document.querySelector("header nav .wrapper").classList.add("nav-open");
    })
    
    document.querySelector("#close-nav-menu").addEventListener("click",function(){
        document.querySelector("header nav .wrapper").classList.remove("nav-open");
    })
}

//greeting
function greetingHandler(){
    let currentHour = new Date().getHours()
    let greetingText
    if(currentHour < 12){
        greetingText = "Good Morning"
    }else if ( currentHour < 19 ){
        greetingText = "Good Afternoon"
    }else if ( currentHour < 24 ){
        greetingText = "Good Evening"
    }else{
        greetingText = "Welcome!"
    }
    document.querySelector('#greeting').innerHTML = greetingText
}

//weather handler
function weatherHandler(){
    navigator.geolocation.getCurrentPosition(position => {
        var lat = position.coords.latitude;
        var lon = position.coords.longitude;
        let url = weatherAPIURL.replace("{lat}",lat).replace("{lon}",lon).replace("{API key}",weatherApiKey)
        fetch(url)
        .then((resp)=>resp.json())
        .then( (data) => {
            const weatherCondition = data.weather[0].description
            const userLocation = data.name
            let temperature = data.main.temp
            //try {
                let celsiusText = `The weather is ${weatherCondition} in ${userLocation} and it’s ${temperature.toFixed(1)}°C outside.`
                let fahrText = `The weather is ${weatherCondition} in ${userLocation} and it’s ${celsiusToFahr(temperature).toFixed(1)}°F outside.`
            
                document.querySelector('#weather').innerHTML = celsiusText
            
                document.querySelector('.weather-group').addEventListener("click", function(event){
                    if(event.target.id == 'fahr'){
                        document.querySelector('#weather').innerHTML = fahrText
                    }else if(event.target.id == 'celsius'){
                        document.querySelector('#weather').innerHTML = celsiusText
                    }
                })
            //}catch(err){
                //console.log("Error: ",err)
                //document.querySelector('#weather').innerHTML = "Error getting the weather temperature.Please refresh to try again"
            //}
        }).catch(err => {
                document.querySelector('#weather').innerHTML = "Error getting the weather temperature.Please refresh to try again"
        })
    })
}

function celsiusToFahr(temperature){
    return (temperature * 9/5) + 32
}

//Clock
function clockHandler(){
    setInterval(function(){
        let date = new Date()
        document.querySelector("span[data-time=hours]").textContent = date.getHours().toString().padStart(2,'0')
        document.querySelector("span[data-time=minutes]").textContent = date.getMinutes().toString().padStart(2,'0')
        document.querySelector("span[data-time=seconds]").textContent = date.getSeconds().toString().padStart(2,'0')
    },1000)
}

//gallery / thumbnail
function galleryHandler(){
    let mainImage = document.querySelector("#gallery > img")
    mainImage.src = galleryImages[0].src
    mainImage.alt = galleryImages[0].alt

    //creating thumbnails
    let thumbnails = document.querySelector("#gallery .thumbnails")
    galleryImages.forEach(function(image,index){
        let thumb = document.createElement("img")
        thumb.src = image.src
        thumb.alt = image.alt
        thumb.dataset.arrayIndex = index
        thumb.dataset.selected = index === 0? true:false
        thumb.addEventListener("click",function(event){
            mainImage.src = galleryImages[event.target.dataset.arrayIndex].src
            mainImage.alt = galleryImages[event.target.dataset.arrayIndex].alt

            thumbnails.querySelectorAll("img").forEach(function(img){
                img.dataset.selected = false
            })
            event.target.dataset.selected = true
        })
        thumbnails.appendChild(thumb)
    })
}

// products
function productsHandler(filteredProducts){
    let productsSection = document.querySelector(".products-area")
    productsSection.replaceChildren()
    filteredProducts.forEach(function(product,index){
        let productItem = document.createElement("div")
        productItem.classList.add("product-item")

        let image = document.createElement("img")
        image.src = product.src
        image.alt = product.alt
        productItem.appendChild(image)

        let productDetails = document.createElement("div")
        productDetails.classList.add("product-details")
            let heading = document.createElement("h3")
            heading.className = "product-title"
            heading.textContent = product.title
            let p1 = document.createElement("p")
            p1.className = "product-author"
            p1.textContent = product.author
            let p2 = document.createElement("p")
            p2.className = "price-title"
            p2.textContent = "Price"
            let p3 = document.createElement("p")
            p3.className = "product-price"
            p3.textContent = product.price > 0? "$"+product.price : "free"
        productDetails.append(heading,p1,p2,p3)
        productItem.appendChild(productDetails)
        productsSection.appendChild(productItem)
    })
}

function filterHandler(){
    let freeProducts = products.filter(product => product.price=="0" || product.price=="")
    let paidProducts = products.filter(product => product.price!="0")
    productsHandler(products)
    document.querySelector(".products-filter").addEventListener("click",function(event){
        if(event.target.id == "all"){
            productsHandler(products)
        }else if(event.target.id == "paid"){
            productsHandler(paidProducts)
        }else if(event.target.id == "free"){
            productsHandler(freeProducts)
        } 
    })
    document.querySelector('label[for="all"] .product-amount').textContent =
    products.length;
    document.querySelector('label[for="paid"] .product-amount').textContent =
    paidProducts.length;
    document.querySelector('label[for="free"] .product-amount').textContent =
    freeProducts.length;
}

function footerHandler(){
    let currentYear = new Date().getFullYear()
    document.querySelector("footer").textContent = `${currentYear}-All rights reserved`
}




// Page Load
menuHandler();
greetingHandler()
weatherHandler()
clockHandler()
galleryHandler()
// productsHandler(products)
filterHandler()
footerHandler()
