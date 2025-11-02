 import { cart,products } from "./database.js"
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


let localinfo=JSON.parse(localStorage.getItem("history"))
// console.log(localinfo)
let allitems;

document.querySelector('.button-track-track').addEventListener('click',()=>{
  let id=document.querySelector('.js-id').value
   let email=document.querySelector('.js-email').value
   localinfo.forEach((local)=>{
    if (local.chickingid===id){
       document.querySelector(".all-1-js").innerHTML=""
      if(local.email1===email){
 allitems=local;
  document.querySelector('.js-id').value=""
   document.querySelector('.js-email').value=""
 document.querySelector(".all-2-js").innerHTML=""
      }else{
       
      }
     
    }
   })
   if(allitems===undefined){
 document.querySelector(".all-2-js").innerHTML="Your Biling email is incorrect!"
  document.querySelector(".all-1-js").innerHTML="Your Order ID is incorrect!"
   }
   let qu=0
   allitems.array1.forEach((arr)=>{
qu=qu+arr.quantity
   })
  
  //  console.log(allitems)
   let html1=`
   <h1>Track your Order</h1>
    <div class="nd2-div">
         <div class="div-2-1">
            <div class="a-1">Order Id</div>
             <div class="a-2">${allitems.chickingid}</div>
        </div>
        <div class="div-1-l">
            <div class="a-1">Name</div>
             <div class="a-2">${allitems.firstname1}</div>
        </div>
        <div class="div-2-1">
            <div class="a-1">Lastname</div>
             <div class="a-2">${allitems.lastname1}</div>
        </div>
        <div class="div-1-l">
            <div class="a-1">Username</div>
             <div class="a-2">${allitems.username1}</div>
        </div>
        <div class="div-2-1">
            <div class="a-1">Email</div>
             <div class="a-2">${allitems.email1}</div>
        </div>
        <div class="div-1-l">
            <div class="a-1">Password</div>
             <div class="a-2">${allitems.password}</div>
        </div>
        <div class="div-2-1">
            <div class="a-1">Arived On</div>
             <div class="a-2">${allitems.date}</div>
        </div>
        <div class="div-1-l">
            <div class="a-1">Mobile No</div>
             <div class="a-2">${allitems.mobilephone1}</div>
        </div>
        <div class="div-2-1">
            <div class="a-1">CR Address</div>
             <div class="a-2">${allitems.Currentaddress1}</div>
        </div>
        <div class="div-1-l">
            <div class="a-1">CR region</div>
             <div class="a-2">${allitems.currentregion1}</div>
        </div>
        <div class="div-2-1">
            <div class="a-1">State</div>
             <div class="a-2">${allitems.state1}</div>
        </div>
        <div class="div-1-l">
            <div class="a-1">Location</div>
             <div class="a-2">${allitems.location1}</div>
        </div>
        <div class="div-2-1">
            <div class="a-1">Quantity</div>
             <div class="a-2">${qu}</div>
        </div>
        <div class="div-2-1">
            <div class="a-1">TOU WILL RECEIVED YOUR PACKAGE AFTER 3 DAYS</div>
           
        </div>
    </div>
   `
 document.querySelector('.main-div').innerHTML=html1
})

function cartfunc(){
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
   cartfunc()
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



}
cartfunc()
















