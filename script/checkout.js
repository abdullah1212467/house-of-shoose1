 import { checkout ,products,cart} from "./database.js"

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

let errowstraight=document.querySelector('.errow-search')
let bottom=document.querySelector('.copin-hidden')
document.querySelector('.add-copins-1').addEventListener('click',
    ()=>{
       
    bottom.classList.toggle('active')
    errowstraight.classList.toggle('active')
    }
)

function allellements(){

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

let totalcheckoutprice=0;
let src5=''
checkout.forEach((checkprod)=>{
  let temprary
  let checkprod1=checkprod.productId
  products.forEach((iddees)=>{
    // console.log(iddees.id)
   if(iddees.id===checkprod1){
    temprary=iddees
    totalcheckoutprice+=iddees.price*checkprod.quantity
   }
   
  })
  // console.log(temprary)

let html3=`
<div>
        <div class="info">
            <div class="infp-pick"><img class="img-info" src="${temprary.image}"> </div>
            <div class="all-info">
                <div class="info-name">${temprary.name}</div>
                <div class="info-price">
                    <div class="info-live-price">RS- ${temprary.preiousPrice}</div>
                    <div class="info-noline-price">RS- ${temprary.price}</div>
                </div>
                <div class="info-save"> ${temprary.sale}</div>
                <div class="info-size">Shoos size : ${checkprod.size}</div>
                <div class="info-quantity">Quantity : ${checkprod.quantity}</div>
                <div class="info-remove-itoms" data-deleate1="${checkprod.productId}">Remove itom</div>
             
            </div>
            
        </div>
        <div class="line-cart"></div>
        </div>
`
src5+=html3
})
document.querySelector('.main-div-checkout').innerHTML=src5
// console.log(totalcheckoutprice)
let shippingtax=Math.round( totalcheckoutprice/100*3)
// console.log(shippingtax)
let totalaftertax=Math.round( totalcheckoutprice+shippingtax)
// console.log(totalaftertax)

document.querySelector('.cssss').innerHTML=shippingtax
document.querySelector('.estimate-total-2').innerHTML=`RS: ${totalaftertax}`



//////cupon intractive//////////
document.querySelector('.add-copins').addEventListener('click',()=>{
 let stringif= document.querySelector('.input-copin').value
 let uppercase=stringif.toUpperCase()
 if(uppercase==="ABDULLAHIFTI"){
 let shippingtax2=totalaftertax/100*5
//  console.log(shippingtax2)
 let subcupon= Math.round(totalaftertax-shippingtax2)
//  console.log(subcupon)
 document.querySelector('.estimate-total-2').innerHTML=`RS: ${subcupon}`
 }else{
  // console.log('enter copens first')
 }

})


/////////remove itoms //////////////
document.querySelectorAll('.info-remove-itoms').forEach((deleate)=>{
deleate.addEventListener('click',()=>{
let deleateer=deleate.dataset.deleate1;

checkout.forEach((prod,index)=>{
if(prod.productId===deleateer){
// console.log(deleateer)
checkout.splice(index,1)
localStorage.setItem('checkout',JSON.stringify(checkout))
allellements()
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
allellements()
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
allellements()







// let totalcheckoutprice=0;

// let src5=''
// checkout.forEach((checkprod)=>{
//   let temprary
//   let checkprod1=checkprod.productId
//   products.forEach((iddees)=>{
//     // console.log(iddees.id)
//    if(iddees.id===checkprod1){
//     temprary=iddees
//     totalcheckoutprice+=iddees.price*checkprod.quantity
//    }
//    console.log("ali")
//   })
//   // console.log(temprary)

// let html3=`
// <div>
//         <div class="info">
//             <div class="infp-pick"><img class="img-info" src="${temprary.image}"> </div>
//             <div class="all-info">
//                 <div class="info-name">${temprary.name}</div>
//                 <div class="info-price">
//                     <div class="info-live-price">RS- ${temprary.preiousPrice}</div>
//                     <div class="info-noline-price">RS- ${temprary.price}</div>
//                 </div>
//                 <div class="info-save"> ${temprary.sale}</div>
//                 <div class="info-size">Shoos size : ${checkprod.size}</div>
//                 <div class="info-quantity">Quantity : ${checkprod.quantity}</div>
//                 <div class="info-remove-itoms" data-deleate1="${checkprod.productId}">Remove itom</div>
             
//             </div>
            
//         </div>
//         <div class="line-cart"></div>
//         </div>
// `
// src5+=html3
// // console.log(src5)
// })
// document.querySelector('.main-div-checkout').innerHTML=src5

// // console.log(totalcheckoutprice)
// let shippingtax=totalcheckoutprice/100*3
// // console.log(shippingtax)
// let totalaftertax=Math.round( totalcheckoutprice+shippingtax)
// // console.log(totalaftertax)

// document.querySelector('.cssss').innerHTML=shippingtax
// document.querySelector('.estimate-total-2').innerHTML=`RS: ${totalaftertax}`



// //////cupon intractive//////////
// document.querySelector('.add-copins').addEventListener('click',()=>{
//  let stringif= document.querySelector('.input-copin').value
//  let uppercase=stringif.toUpperCase()
//  if(uppercase==="ABDULLAHIFTI"){
//  let shippingtax2=totalaftertax/100*5
// //  console.log(shippingtax2)
//  let subcupon= Math.round(totalaftertax-shippingtax2)
// //  console.log(subcupon)
//  document.querySelector('.estimate-total-2').innerHTML=`RS: ${subcupon}`
//  }else{
//   console.log('enter copens first')
//  }

// })


// /////////remove itoms //////////////
// document.querySelectorAll('.info-remove-itoms').forEach((deleate)=>{
// deleate.addEventListener('click',()=>{
// let deleateer=deleate.dataset.deleate1;

// checkout.forEach((prod,index)=>{
// if(prod.productId===deleateer){
// console.log(deleateer)
// checkout.splice(index,1)
// localStorage.setItem('checkout',JSON.stringify(checkout))
// // allellements()
// }
// })

// })
// })


