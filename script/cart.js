 import { cart,  products,womaansnaker,oxfordshoosr,formalshoose, checkout} from "./database.js";

 let offscr= document.querySelector('.ham-of')
document.querySelector('.button-left-1')
.addEventListener('click',()=>{
    offscr.classList.toggle('active')
 })
  let offscr1= document.querySelector('.cro')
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

function allfunctions(){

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
let cartlocal=JSON.parse(localStorage.getItem("info"))

let allelement;
let src3='';
products.forEach((prodel)=>{
if(cartlocal.id===prodel.id){
  allelement=prodel

  let html2 =`
  <div class="cart-2">
            <div class="div-4">
            <div class="image-js-1"><img class="img-1-1-1" src="${allelement.image}"></div>
            <div class="sale">${allelement.sale}!</div>
            </div>
           
            <div class="al1">
                 <div class="picks-3">
                <div class="img-for-3 img-1-js">
                    <img class="img-for-3-1 " src="${allelement.image1}">
                </div>
                <div class="img-for-3 img-2-js">
                    <img class="img-for-3-1 " src="${allelement.image2}">
                </div>
                <div class="img-for-3 img-3-js">
                    <img class="img-for-3-1 " src="${allelement.image3}">
                </div>
            </div>
 <div class="a1">${allelement.name}</div>
                <div class="a2">₨ ${allelement.price}</div>
                <div class="a3">Size Chart</div>                
                <div class="a4">Men's Shoe Size :${cartlocal.size} 
                    <div>
                    <div class="button-size">
                       <div class="size-but"> <button class="b1 b-1">40</button></div>
                       <div class="size-but"> <button class="b1 b-2">41</button></div>
                       <div class="size-but"> <button class="b1 b-3">42</button></div>
                       <div class="size-but"> <button class="b1 b-4">43</button></div>
                       <div class="size-but"> <button class="b1 b-5">44</button></div>
                       <div class="size-but"> <button class="b1 b-6">45</button></div>
                    </div>
                    </div>
                </div>
                <div class="a5">
                    <button class="c2 c2-js">-</button>
                    <button class="c2">${cartlocal.quantity}</button>
                    <button class="c2 c2-js-1">+</button>
                </div>
                <div class="add121212">
                         <div class="b2button">
                        <button class="b2-button-js b2-button-1 " data-ali="${allelement.id}">Add to cart</button>
                    </div>
                     <div class="b2button">
                         <a href="checkout.html">
                        <button class="b2-button-1 js-buy-itnow">Buy it now</button>
                       </a>
                    </div>
                    </div>
                <div class="a6">SKU : ${allelement.id} </div>
                <div class="a6">Category : ${allelement.category}</div>
                <div class="a6">Tags : ${allelement.name}</div>
                <div class="line"></div>
            </div>
        </div>
  `
//   <a href="checkout.html">
//      </a>
  src3+=html2
}
})
// console.log(src3)
document.querySelector('.js-maingrid').innerHTML=src3

///////for changing images in main image////////
document.querySelector('.img-1-js').addEventListener('click',()=>{
let innerelement=document.querySelector('.img-1-js').innerHTML
document.querySelector('.image-js-1').innerHTML =innerelement

})
document.querySelector('.img-2-js').addEventListener('click',()=>{
let innerelement=document.querySelector('.img-2-js').innerHTML
document.querySelector('.image-js-1').innerHTML =innerelement

})
document.querySelector('.img-3-js').addEventListener('click',()=>{
let innerelement=document.querySelector('.img-3-js').innerHTML
document.querySelector('.image-js-1').innerHTML =innerelement

})

///////////////////////////////////////////








///////////////for size buttons ///////////////////
document.querySelector('.b-1').addEventListener('click',()=>{
 let basicinfo=JSON.parse(  localStorage.getItem('info'))
 
 basicinfo.size='40';
 localStorage.setItem('info',JSON.stringify(basicinfo))
 allfunctions()
})
document.querySelector('.b-2').addEventListener('click',()=>{
 let basicinfo=JSON.parse(  localStorage.getItem('info'))
 
 basicinfo.size='41';
 localStorage.setItem('info',JSON.stringify(basicinfo))
 allfunctions()
})
document.querySelector('.b-3').addEventListener('click',()=>{
 let basicinfo=JSON.parse(  localStorage.getItem('info'))
 
 basicinfo.size='42';
 localStorage.setItem('info',JSON.stringify(basicinfo))
 allfunctions()
})
document.querySelector('.b-4').addEventListener('click',()=>{
 let basicinfo=JSON.parse(  localStorage.getItem('info'))
 
 basicinfo.size='43';
 localStorage.setItem('info',JSON.stringify(basicinfo))
 allfunctions()
})
document.querySelector('.b-5').addEventListener('click',()=>{
 let basicinfo=JSON.parse(  localStorage.getItem('info'))
 
 basicinfo.size='44';
 localStorage.setItem('info',JSON.stringify(basicinfo))
 allfunctions()
})
document.querySelector('.b-6').addEventListener('click',()=>{
 let basicinfo=JSON.parse(  localStorage.getItem('info'))
 
 basicinfo.size='45';
 localStorage.setItem('info',JSON.stringify(basicinfo))
 allfunctions()
})

///////////////////////////////////////////////////////////////




///////////for intracting our quantity buttons ////////////
document.querySelector('.c2-js-1').addEventListener('click',()=>{
    let basicquantity= JSON.parse(localStorage.getItem('info'))
    basicquantity.quantity+=1;
     localStorage.setItem('info',JSON.stringify(basicquantity))
     allfunctions()
})
document.querySelector('.c2-js').addEventListener('click',()=>{
    let basicquantity= JSON.parse(localStorage.getItem('info'))
    basicquantity.quantity-=1;
     if(basicquantity.quantity===-1){
        basicquantity.quantity=0;
     }
     localStorage.setItem('info',JSON.stringify(basicquantity))
     allfunctions()
})




let quantity=JSON.parse(localStorage.getItem('quantity'))||0;



////////for woman snakers//////////////////////
let src212="";
localStorage.removeItem('checkout')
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
allfunctions()
         }
        })
})
})


///////////////////////////////////////////////
//////////////////// oxford shoose//////////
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
allfunctions()
         }
        })
})
})

////////////////////////////////////////////////////
///////////////////formal shose /////////////////////////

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
allfunctions()
         }
        })
})
})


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
   allfunctions()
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

////////////////////////////////////////////////////////////////



/////////////////////add to cart /////////////////////////
document.querySelectorAll('.b2-button-js').forEach((prodal)=>{
 prodal.addEventListener('click',()=>{
    let prod= prodal.dataset.ali
    // console.log(prod)
        quantity+=1 
        localStorage.setItem('quantity',JSON.stringify(quantity))
         let basicinfo=JSON.parse(  localStorage.getItem('info'))
 let quantityinfo=JSON.parse(localStorage.getItem('info'))
 let quantityinfo1=quantityinfo.quantity
let sixze= basicinfo.size
// console.log(sixze)
        cart.push({
        productId:prod,
        size:sixze,
        quantity:quantityinfo1
        })
      localStorage.setItem('cart', JSON.stringify(cart))
//         //////for cart/////////
//    let add1= JSON.parse(  localStorage.getItem('quantity'))
//      document.querySelector('.js-cart').innerHTML=`<div>${add1}</div>`

        allfunctions() 
        
})
}) 
//////////////////////////////buy it now intractive///////////////////

document.querySelector('.js-buy-itnow').addEventListener('click',()=>{
    localStorage.removeItem('checkout')
      let basicinfo1=JSON.parse(  localStorage.getItem('info'))
      let aerray=[basicinfo1]
    //   console.log(aerray)
      aerray.forEach((prod)=>{
   
        checkout.push(
            {productId:prod.id,
                size:prod.size,
                quantity:prod.quantity
            }
        )
        
      })
         localStorage.setItem('checkout',JSON.stringify(checkout))


})
////////////////////////////////////////////////////////////////////
    //  localStorage.removeItem('checkout')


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








}


allfunctions()