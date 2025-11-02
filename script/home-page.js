import { products, cart,womaansnaker, oxfordshoosr, formalshoose,checkout} from "./database.js";


 let offscr= document.querySelector('.ham-of')
document.querySelector('.button-left-1')
.addEventListener('click',()=>{
     offscr.classList.toggle('active')
 })
//  let offscr1= document.querySelector('.cro')
document.querySelector('.cro')
.addEventListener('click',()=>{
    offscr.classList.toggle('active')
 })
  let offscr2= document.querySelector('.cart-dropdown')
document.querySelector('.button-right-1')
.addEventListener('click',()=>{
  offscr2.classList.toggle('active')
 })


let offscr3= document.querySelector('.cart-dropdown')
document.querySelector('.jscross')
.addEventListener('click',()=>{
  offscr2.classList.toggle('active')
 })

 let offscr5= document.querySelector('.search-cart-1-1-1')
document.querySelector('.button-right')
.addEventListener('click',()=>{
  offscr5.classList.toggle('active')
 })
document.querySelector('.c-1-1-1')
.addEventListener('click',()=>{
  offscr5.classList.toggle('active')
 })



let slide1='<img class="slider-1" src="image/Formal-Shoe-banner-with-text-step-into-elegance-unveil-your-formal-charm (1).webp">'
let slide2= '<img class="slider-1" src="image/sale-banner-with-text-Get-More-Pay-Less-25-pecent-Off-Sale.webp">'
   let slide3= '<img class="slider-1" src="image/women-sneaker-shoes-banner-with-the-text-Level-up-your-style.webp">'


setInterval(()=>{

    for(let i=0 ; i<4; i++){
   if(i===1){
        setTimeout(()=>{
       document.querySelector('.js-slider1').innerHTML=slide1
         },4000)
        
  }else if(i===2){
        setTimeout(()=>{
       document.querySelector('.js-slider1').innerHTML=slide2
        },8000)
        
    } else if(i===3){
        setTimeout(()=>{
     document.querySelector('.js-slider1').innerHTML=slide3
        },12000)
        
    }
 }
  } ,12000)




function mainelement(){
/////for cart /////
   let add1= JSON.parse(  localStorage.getItem('quantity'))
   if(add1===null||add1===-1){
    document.querySelector('.js-cart').innerHTML=`<div>0</div>`
    document.querySelector('.shop-1').innerHTML=`<div>0</div>`
   }else{
   document.querySelector('.js-cart').innerHTML=`<div>${add1}</div>`
    document.querySelector('.shop-1').innerHTML=`<div>${add1}</div>`
   }
/////for cart /////

let addstring='';
products.forEach((product)=>{
   
let html=`
<div class="card-1">
             <a href="cart-page.html">
            <div class="sale-1">
                <img class="car-1 imj-1-js" src="${product.image}" data-a="${product.id}">
                <div class="sale">${product.sale} !</div>
            </div>
              </a>
            <div>
                <div class="text-5">${product.name}</div>
                <div class="text-6">
                    <div class="test-6-1">Rs ${product.preiousPrice} </div>
                    <div class="test-6-2"> Rs ${product.price} </div>
                </div>
                <div class="button-card-1">
                    <button class="button-card">
                        <div class="button-container button-count-js" data-id="${product.id}">
                            <div class="button-logo-1">
                                <img class="button-logo" src="image/cart logo.jpg">
                            </div>
                            
                            <div class="cart-button js-cart-button" ">Add to cart & See it in the cart</div>
                            
                        </div>
                </div>
                </button>
            </div>
        </div>`
        addstring+=html;
})

document.querySelector('.card-js').innerHTML=addstring

document.querySelectorAll(".imj-1-js").forEach((prod1)=>{
    prod1.addEventListener('click',()=>{
     
        let data1=prod1.dataset.a;
        // console.log(data1)
        products.forEach((prod)=>{
         if(prod.id=== data1){
            // console.log(prod.name)

            localStorage.removeItem("info")
            localStorage.setItem("info",JSON.stringify({id:prod.id, quantity: 1 , size:'40'}))
        
         }
        })
    })
})
let quantity=JSON.parse(localStorage.getItem('quantity'))||0;
document.querySelectorAll(".button-count-js").forEach((bott)=>{
bott.addEventListener('click',()=>{
 let data2= bott.dataset.id
//  console.log(data2) 
 products.forEach((prod)=>{
         if(prod.id=== data2){
        //     cart.forEach((cart21)=>{
        //    if(cart21.productId!=prod.id){
        //     console.log('ali')
        //    }
        //     })
        quantity+=1 
        localStorage.setItem('quantity',JSON.stringify(quantity))
//          let quantityinfo=JSON.parse(localStorage.getItem('info'))
//  let quantityinfo1=quantityinfo.quantity
        cart.push({
        productId:prod.id,
        size:'40',
         quantity:1
        })
        localStorage.setItem('cart', JSON.stringify(cart))
   
//////for cart/////////
   let add1= JSON.parse(  localStorage.getItem('quantity'))
     document.querySelector('.js-cart').innerHTML=`<div>${add1}</div>`
mainelement()
    }
        })
})
})




















// 
let src212="";
womaansnaker.forEach((women)=>{
    //  <a href="cart-page.html">
    //  </a>
let html1=`
<div class="card-1-l1">
         <a href="cart-page.html">
            <div class="sale-1 ">
                <img class="car-1-l1 img-2-js" src="${women.image}" data-aa="${women.id}">
                <div class="sale">${women.sale}</div>

            </div>
              </a>
            <div>
                <div class="text-5">${women.name}</div>
                <div class="text-6">
                    <div class="test-6-1">Rs ${women.preiousPrice} </div>
                    <div class="test-6-2"> Rs ${women.price}</div>
                </div>
                <div class="button-card-1">
                    <button class="button-card button-count1-js" data-id1="${women.id}">
                        <div class="button-container">
                            <div class="button-logo-1">
                                <img class="button-logo" src="image/cart logo.jpg">
                            </div>
                            <div class="cart-button">Select Option & Add to cart</div>
                        </div>
                </div>
                </button>
            </div>
        </div>`
        src212+=html1
})

// console.log(src1)
document.querySelector('.js-woman-snakers').innerHTML=src212
document.querySelectorAll(".img-2-js").forEach((prod1)=>{
    prod1.addEventListener('click',()=>{
     
        let data1=prod1.dataset.aa;
        // console.log(data1)
        womaansnaker.forEach((prod)=>{
         if(prod.id=== data1){
            // console.log(prod.name)

             localStorage.removeItem("info")
            localStorage.setItem("info",JSON.stringify({id:prod.id, quantity: 1 , size:'40'}))
        
         }
        })
    })
})
document.querySelectorAll(".button-count1-js").forEach((bott)=>{
bott.addEventListener('click',()=>{
 let data2= bott.dataset.id1
//  console.log(data2) 
womaansnaker.forEach((prod)=>{
         if(prod.id=== data2){
        quantity+=1 
        localStorage.setItem('quantity',JSON.stringify(quantity))
        cart.push({
        productId:prod.id,
        size:'40',
         quantity:1
        })
        localStorage.setItem('cart', JSON.stringify(cart))
        //////for cart/////////
   let add1= JSON.parse(  localStorage.getItem('quantity'))
     document.querySelector('.js-cart').innerHTML=`<div>${add1}</div>`
mainelement()
         }
        })
})
})
//  womaansnakershoose=src1

// console.log(womaansnakershoose)


let src31313="";
oxfordshoosr.forEach((women)=>{
    // <a href="cart-page.html">
    // </a>
let html1=`
<div class="card-1-l1">
          <a href="cart-page.html">
            <div class="sale-1">
                <img class="car-1-l1 img-a3-js" src="${women.image}" data-ali="${women.id}">
                <div class="sale">${women.sale}</div>

            </div>
              </a>
           <div>
                <div class="text-5">${women.name}</div>
                <div class="text-6">
                    <div class="test-6-1">Rs ${women.preiousPrice} </div>
                    <div class="test-6-2"> Rs ${women.price}</div>
                </div>
                <div class="button-card-1">
                    <button class="button-card button-count2-js" data-id2="${women.id}" >
                        <div class="button-container">
                            <div class="button-logo-1">
                                <img class="button-logo" src="image/cart logo.jpg">
                            </div>
                            <div class="cart-button">Select Option & Add to cart</div>
                        </div>
                </div>
                </button>
            </div>
        </div>`
        src31313+=html1
})

// console.log(src31313)
document.querySelector('.js-oxford-shoose').innerHTML=src31313
document.querySelectorAll(".img-a3-js").forEach((prod1)=>{
    prod1.addEventListener('click',()=>{
     
        let data1=prod1.dataset.ali;
         console.log(data1)
        oxfordshoosr.forEach((prod)=>{
         if(prod.id=== data1){
            // console.log(prod.name)

             localStorage.removeItem("info")
            localStorage.setItem("info",JSON.stringify({id:prod.id, quantity: 1 , size:'40'}))
        
         }
        })
    })
})
document.querySelectorAll(".button-count2-js").forEach((bott)=>{
bott.addEventListener('click',()=>{
 let data2= bott.dataset.id2
//  console.log(data2) 
oxfordshoosr.forEach((prod)=>{
         if(prod.id=== data2){
        quantity+=1 
        localStorage.setItem('quantity',JSON.stringify(quantity))
        cart.push({
        productId:prod.id,
        size:'40',
         quantity:1
        })
        localStorage.setItem('cart', JSON.stringify(cart))
        //////for cart/////////
   let add1= JSON.parse(  localStorage.getItem('quantity'))
     document.querySelector('.js-cart').innerHTML=`<div>${add1}</div>`
mainelement()
         }
        })
})
})
// console.log(ali)





let src4141="";
formalshoose.forEach((women)=>{
    // <a href="cart-page.html">
    //     </a>
let html1=`
<div class="card-1-l1">
          <a href="cart-page.html">
            <div class="sale-1">
                <img class="car-1-l1 img-a4-js" src="${women.image}" data-ali1="${women.id}">
                <div class="sale">${women.sale}</div>

            </div>
           </a>
            <div>
                <div class="text-5">${women.name}</div>
                <div class="text-6">
                    <div class="test-6-1">Rs ${women.preiousPrice} </div>
                    <div class="test-6-2"> Rs ${women.price}</div>
                </div>
                <div class="button-card-1">
                    <button class="button-card button-count3-js" 
                    data-id3="${women.id}" >
                        <div class="button-container">
                            <div class="button-logo-1">
                                <img class="button-logo" src="image/cart logo.jpg">
                            </div>
                            <div class="cart-button">Select Option & Add to cart</div>
                        </div>
                </div>
                </button>
            </div>
        </div>`
        src4141+=html1
})

// console.log(src31313)
document.querySelector('.js-formal-shoose').innerHTML=src4141
document.querySelectorAll(".img-a4-js").forEach((prod1)=>{
    prod1.addEventListener('click',()=>{
     
        let data1=prod1.dataset.ali1;
         console.log(data1)
        formalshoose.forEach((prod)=>{
         if(prod.id=== data1){
            // console.log(prod.name)

             localStorage.removeItem("info")
            localStorage.setItem("info",JSON.stringify({id:prod.id, quantity: 1 , size:'40'}))
        
         }
        })
    })
})
document.querySelectorAll(".button-count3-js").forEach((bott)=>{
bott.addEventListener('click',()=>{
 let data2= bott.dataset.id3
//  console.log(data2) 
formalshoose.forEach((prod)=>{
         if(prod.id=== data2){
        quantity+=1 
        localStorage.setItem('quantity',JSON.stringify(quantity))
        cart.push({
        productId:prod.id,
        size:'40',
         quantity:1
        })
        localStorage.setItem('cart', JSON.stringify(cart))
        //////for cart/////////
   let add1= JSON.parse(  localStorage.getItem('quantity'))
     document.querySelector('.js-cart').innerHTML=`<div>${add1}</div>`
mainelement()
         }
        })
})
})
// console.log(ali)


//////////for intractive cart///////////
let caral1='';
cart.forEach((caral)=>{
    let product111;
    let cart1id=caral.productId
    products.forEach((prodof)=>{
    if(cart1id=== prodof.id){
   product111=prodof
    }
    })
   
 let htmlcart=`
 <div class="cart-value">
                <div class="cart-cross">
                    <img class="cart-cross-1" data-cart1="${product111.id}" src="image/cross icon.jpeg">
                </div>
                
                  <div class="cart-product" data-cart="${product111.id}">
                  <a href="cart-page.html">
                    <div class="cart-img">
                        <img class="img-grid" src="${product111.image}">
                    </div>
                    </a>
                    <div class="cart-info">
                        <div class="cart-prod-name"> ${product111.name}</div>
                          <div class="cart-size">your size is :${caral.size}</div>
                        <div class="cart-price">RS: ${product111.price}</div>
                    </div>
                </div>
                
                

            </div>
 `
 caral1+=htmlcart

// mainelement()
})
//console.log(caral1)
document.querySelector('.hight-of-cart').innerHTML=caral1
document.querySelectorAll('.cart-product').forEach((prod)=>{
 prod.addEventListener('click',()=>{
    let datas=prod.dataset.cart
    cart.forEach((cart1)=>{
 if(cart1.productId===datas){
    // console.log(cart1.productId)
      localStorage.removeItem("info")
            localStorage.setItem("info",JSON.stringify({id:datas, quantity: 1 , size:'40'}))
        
 }
    })
 })
})
document.querySelectorAll('.cart-cross-1').forEach((cross)=>{
cross.addEventListener('click',()=>{
    let datas=cross.dataset.cart1
    cart.forEach((cart1,index1)=>{
 if(cart1.productId===datas){
    // console.log(cart1.productId)
      cart.splice(index1,1)
      localStorage.setItem('cart',JSON.stringify(cart))
  let quantity1=  JSON.parse ( localStorage.getItem('quantity'))
  quantity1=quantity1-1
  localStorage.setItem('quantity',JSON.stringify(quantity1))
 }
    })
    mainelement()
})
})
let totalproce=0
cart.forEach((cart1)=>{
products.forEach((prodprice)=>{
if(cart1.productId===prodprice.id){
   totalproce+= prodprice.price*cart1.quantity
   // console.log(prodprice.price)
}

})
    })
    // console.log(totalproce)
    document.querySelector('.view-price-js').innerHTML=`RS: ${totalproce}`

/////////////buy it now intractive in cart///////////////////////
document.querySelector('.button-card-checkout').addEventListener('click',()=>{
      let basicinfo12=JSON.parse(  localStorage.getItem('cart'))
    //   console.log(basicinfo12)
    //   let aerray=[basicinfo1]
    //   console.log(aerray)
     basicinfo12.forEach((prod)=>{
        checkout.push(prod)
      })
         localStorage.setItem('checkout',JSON.stringify(checkout))
         localStorage.removeItem('cart')
         localStorage.removeItem('quantity')
})


document.querySelector('.clearlocal').addEventListener('click',()=>{
localStorage.clear()    
})










}

mainelement()



//document.querySelectorAll('.js-cart-button').forEach((button)=>{
//     button.addEventListener('click',()=>{
//        let productId1= button.dataset.id
//       cart.push({
//     productId:productId1,
//     quantity: 1,
//     size:'40'
// })
     
//      localstore()
//      console.log(cart)
//      let quanti=0;
//     cart.forEach((cart1)=>{
//         quanti+=cart1.quantity
//     })
//     document.querySelector('.js-cart').innerHTML=quanti
//  console.log(quanti)
  
//     })
    
    
// })