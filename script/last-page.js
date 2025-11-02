import { products,cart } from "./database.js";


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








let reviewif=JSON.parse(localStorage.getItem('idreview'))
let allinformation=JSON.parse(localStorage.getItem('history'))
let allinfo;
allinformation.forEach((prod)=>{
if(prod.chickingid===reviewif){
allinfo=prod
}
})
let products12
let prodprice=0;
// console.log(allinfo)
let arrar1=allinfo.array1
//console.log(arrar1)
let src1=''
arrar1.forEach((paino)=>{
let proid=paino.productId
products.forEach((prodal)=>{
if(prodal.id===proid){
    products12=prodal
    prodprice+=prodal.price
}
})
let html5=`
<div class=" maini-div">
        <div class=" maini-div1">
           
            
            <div class="div">
                <div class="div-1">
                    <img class="img-3-1" src="${products12.image}">
                </div>
                <div class="div-2">
                    <div class="div-4" >${products12.name}</div>
                    <div class="div-5">Category: ${products12.category}</div>
                    <div>Quantity: ${paino.quantity}</div>
                    <div class="div-5">Size: ${paino.size}</div>
                        
                    </div>
                    
                <div class="div-7">
                
                
                </div>
            </div>
        </div>
    </div>
`
src1+=html5
})
// console.log(prodprice)
// console.log(src1)
document.querySelector(".mainord-js").innerHTML=src1
document.querySelector('.js-1-1').innerHTML=`<div>${allinfo.date}</div>`
document.querySelector('.js-3-1').innerHTML=`<div>${allinfo.chickingid}</div>`
document.querySelector('.js-2-1').innerHTML=`<div>₹ ${prodprice}</div>`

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



