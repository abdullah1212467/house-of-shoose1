import { history,cart,products } from "./database.js"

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

// let errowstraight=document.querySelector('.errow-search')
// let bottom=document.querySelector('.copin-hidden')
// document.querySelector('.add-copins-1').addEventListener('click',
//     ()=>{
       
//     bottom.classList.toggle('active')
//     errowstraight.classList.toggle('active')
//     }
// )
document.querySelector('.place-order-1').addEventListener('click',()=>{
 let firstname= document.querySelector('.js-first-name').value
  let lastname= document.querySelector('.js-last-name').value
 let username= document.querySelector('.inpur-div-all').value
  let email= document.querySelector('.email').value
 let password= document.querySelector('.password').value
 let ConfirmPassword=document.querySelector('.ConfirmPassword').value
  let mobilephone= document.querySelector('.mobilephone').value
  let Currentaddress= document.querySelector('.currentaddress').value
//  let Currentaddress=document.querySelector('.currentaddress').value
 let state=document.querySelector('.state').value
  let area=document.querySelector('.area').value
  let location=document.querySelector('.location').value
  let currentregion= document.querySelector('.input-order-12').value
let temporary= JSON.parse(localStorage.getItem('checkout'))
//  console.log(temporary)
  localStorage.removeItem('checkout')
 let localid=JSON.parse(localStorage.getItem('history'))
 let todaydat=new Date()
let datestring=todaydat.toLocaleDateString()
 let timestring =todaydat.toLocaleTimeString()
 let date1=datestring+"    "+timestring

 let rendomnumber = Math.random()
let  rendomnumber1=rendomnumber.toFixed(4)
localStorage.setItem('idreview',JSON.stringify(rendomnumber1))
//  console.log(rendomnumber1)
if(  firstname!=""&&lastname!=""&&username!=""&&email!=""
  &&password!=""&&ConfirmPassword!=""&&mobilephone!=""&&
  Currentaddress!=""&&currentregion!=""&&state!=""&&area!=""
  &&location!=""&&temporary!=""){
    if(password===ConfirmPassword){
 history.push({
  date:date1,
  chickingid:rendomnumber1,
  firstname1:firstname,
  lastname1:lastname,
  username1:username,
  email1:email,
  password:password,
  ConfirmPassword1:ConfirmPassword,
  mobilephone1:mobilephone,
  Currentaddress1:Currentaddress,
  currentregion1:currentregion,
  state1:state,
  area1:area,
  location1:location,
  array1:temporary
  
 })
 document.querySelector('.all-1-1-2--1').innerHTML=`
  <a href="last-page.html">
            <button class="place-order-1">Place Order</button>
        </a>
  `
 localStorage.setItem('history',JSON.stringify(history))
 document.querySelector('.js-first-name').value=""
document.querySelector('.js-last-name').value=""
 document.querySelector('.inpur-div-all').value=""
  document.querySelector('.email').value=""
 document.querySelector('.password').value=""
document.querySelector('.ConfirmPassword').value=""
 document.querySelector('.mobilephone').value=""
 document.querySelector('.currentaddress').value=""
//  let Currentaddress=document.querySelector('.currentaddress').value
document.querySelector('.state').value=""
document.querySelector('.area').value=""
document.querySelector('.location').value=""
document.querySelector('.input-order-12').value=""
document.querySelector('.confirm-1-1').innerHTML=`Donot insert information only click again!`

    }else{
      document.querySelector('.confirm-1-2').innerHTML=`!please enter the correct password`
    }

  }else{
    alert("Insert the information first")
  }


// localStorage.setItem('history',JSON.stringify())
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



