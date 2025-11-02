export let cart=
 JSON.parse(localStorage.getItem('cart'))
 ||
 [
// {
//     productId:'1',
//     size:'40'
// }
]

export let checkout=JSON.parse(localStorage.getItem('checkout'))||[

]
export let history=JSON.parse(localStorage.getItem('history'))||[]


export let products=[
    {
        id:'1',
        sale:'sale',
        category:"Oxford Shose",
        image:'shose-picks/1.png',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Black Leather Slip-On Shoes',
        preiousPrice:'7,999',
        price:4900
    },{
        id:'2',
        sale:'0% sale',
         category:"Oxford Shose",
        image:'shose-picks/2.webp',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Brown Tassel Loafer',
        preiousPrice:'0',
        price:4800
    },{
        id:'3',
        sale:'sale',
         category:"Oxford Shose",
        image:'shose-picks/3.webp',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Burgundy Fringed Slip-On',
        preiousPrice:'6,400',
        price:4480
    },{
        id:'4',
        sale:'sale',
         category:"Oxford Shose",
        image:'shose-picks/4.webp',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Classic Single Monk Strap Shoes',
        preiousPrice:'6,200',
        price:4340
    },{
        id:'5',
        sale:'sale',
         category:"Oxford Shose",
        image:'shose-picks/5.webp',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Classic Single Monk Strap Shoes',
        preiousPrice:'6,200',
        price:4340
    },{
        id:'6',
        sale:'0% sale',
         category:"Oxford Shose",
        image:'shose-picks/6.png',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Classic Tassel Formal Loafers – Black',
        preiousPrice:'0',
        price:4600
    },{
        id:'7',
        sale:'sale',
         category:"Oxford Shose",
        image:'shose-picks/7.webp',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Formal Slip-On Shoes',
        preiousPrice:'6,000',
        price:4200
    },{
        id:'8',
        sale:'sale',
         category:"Oxford Shose",
        image:'shose-picks/8.webp',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Fringed Slip-On',
        preiousPrice:'6,500',
        price:4550
    },{
        id:'9',
        sale:'sale',
         category:"Oxford Shose",
        image:'shose-picks/9.webp',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Leather Formal Boots',
        preiousPrice:'7,000',
        price:4900
    },{
        id:'10',
        sale:'0% sale',
         category:"Women Sneakers",
        image:'shose-picks/10.png',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Classic Casual Sneaker Pink & Beige',
        preiousPrice:'0',
        price:2800
    },{
        id:'11',
        sale:'0% sale',
          category:"Women Sneakers",
        image:'shose-picks/11.png',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Classic Casual Sneaker White & Black',
        preiousPrice:'0',
        price:4500
    },{
        id:'12',
        sale:'0% sale',
          category:"Women Sneakers",
        image:'shose-picks/12.png',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Classic Girls Sneaker Pink & Pale Brown',
        preiousPrice:'0',
        price:5000
    },{
        id:'13',
        sale:'0% sale',
          category:"Women Sneakers",
        image:'shose-picks/13.png',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Easy Style Women’s Black Sneakers ',
        preiousPrice:'0',
        price:6000
    },{
        id:'14',
        sale:'0% sale',
          category:"Women Sneakers",
        image:'shose-picks/14.png',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Easy Style Women’s Pink Sneakers',
        preiousPrice:'0',
        price:6000
    },{
        id:'15',
        sale:'0% sale',
          category:"Women Sneakers",
        image:'shose-picks/15.webp',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Elegant Beige Casual Sneakers for Girls',
        preiousPrice:'0',
        price:7000
    },{
        id:'16',
        sale:'0% sale',
          category:"Women Sneakers",
        image:'shose-picks/16.png',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Girl’s Beige Comfort Sneaker',
        preiousPrice:'0',
        price:6000
    },{
        id:'17',
        sale:'0% sale',
          category:"Women Sneakers",
        image:'shose-picks/17.png',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Girl’s Gray Comfort Sneaker',
        preiousPrice:'0',
        price:6000
    },{
        id:'18',
        sale:'0% sale',
          category:"Women Sneakers",
        image:'shose-picks/19.png',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Girls Classic Pink Casual Sneaker',
        preiousPrice:'0',
        price:4000
    },{
        id:'19',
        sale:'0% sale',
          category:"Women Sneakers",
        image:'shose-picks/20.webp',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Girls Classic White & Blue Casual Sneaker',
        preiousPrice:'0',
        price:4000
    },{
        id:'20',
        sale:'sale',
          category:"Formal Shose",
        image:'shose-picks/21.webp',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Black Leather Lace-Up Shoes',
        preiousPrice:'7,000',
        price:4900
    },{
        id:'21',
        sale:'sale',
        category:"Formal Shose",
        image:'shose-picks/22.webp',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Black Leather Oxfords',
        preiousPrice:'10,000',
        price:7000
    },{
        id:'22',
        sale:'sale',
        category:"Formal Shose",
        image:'shose-picks/23.webp',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Classic Lace-up Oxfords',
        preiousPrice:'6,500',
        price:4550
    },{
        id:'23',
        sale:'sale',
        category:"Formal Shose",
        image:'shose-picks/24.webp',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Classic Oxford Derby Shoes',
        preiousPrice:'5,200',
        price:3600
    },{
        id:'24',
        sale:'sale',
        category:"Formal Shose",
        image:'shose-picks/25.png',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Derby Shoes – Black',
        preiousPrice:'6,500',
        price:4550
    },{
        id:'25',
        sale:'0% sale',
        category:"Formal Shose",
        image:'shose-picks/26.png',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Formal Oxford Shoes',
        preiousPrice:'0',
        price:6000
    },{
        id:'26',
        sale:'sale',
        category:"Formal Shose",
        image:'shose-picks/27.png',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Oxford Brogue Shoes in Brown',
        preiousPrice:'0',
        price:7000
    },{
        id:'27',
        sale:'0% sale',
        category:"Formal Shose",
        image:'shose-picks/27.png',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Oxford Semi Brogue',
        preiousPrice:'0',
        price:6500
    },{
        id:'28',
        sale:'sale',
        category:"Formal Shose",
        image:'shose-picks/1.png',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Oxford Classic Shoes',
        preiousPrice:'6,200',
        price:4340
    }
]

export let womaansnaker=[
    {
        id:'10',
        sale:'0% sale',
        category:"Women Sneakers",
        image:'shose-picks/10.png',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Classic Casual Sneaker Pink & Beige',
        preiousPrice:'0',
        price:2800
    },{
        id:'11',
        sale:'0% sale',
        category:"Women Sneakers",
        image:'shose-picks/11.png',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Classic Casual Sneaker White & Black',
        preiousPrice:'0',
        price:4500
    },{
        id:'12',
        sale:'0% sale',
        category:"Women Sneakers",
        image:'shose-picks/12.png',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Classic Girls Sneaker Pink & Pale Brown',
        preiousPrice:'0',
        price:5000
    },{
        id:'13',
        sale:'0% sale',
        category:"Women Sneakers",
        image:'shose-picks/13.png',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Easy Style Women’s Black Sneakers ',
        preiousPrice:'0',
        price:6000
    },{
        id:'14',
        sale:'0% sale',
        category:"Women Sneakers",
        image:'shose-picks/14.png',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Easy Style Women’s Pink Sneakers',
        preiousPrice:'0',
        price:6000
    },{
        id:'15',
        sale:'0% sale',
        category:"Women Sneakers",
        image:'shose-picks/15.webp',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Elegant Beige Casual Sneakers for Girls',
        preiousPrice:'0',
        price:7000
    },{
        id:'16',
        sale:'0% sale',
        category:"Women Sneakers",
        image:'shose-picks/16.png',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Girl’s Beige Comfort Sneaker',
        preiousPrice:'0',
        price:6000
    },{
        id:'17',
        sale:'0% sale',
        category:"Women Sneakers",
        image:'shose-picks/17.png',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Girl’s Gray Comfort Sneaker',
        preiousPrice:'0',
        price:6000
    },{
        id:'18',
        sale:'0% sale',
        category:"Women Sneakers",
        image:'shose-picks/19.png',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Girls Classic Pink Casual Sneaker',
        preiousPrice:'0',
        price:4000
    }
]

export let oxfordshoosr=[
    {
        id:'1',
        sale:'sale',
        category:"Oxford Shoes",
        image:'shose-picks/1.png',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Black Leather Slip-On Shoes',
        preiousPrice:'7,999',
        price:4900
    },{
        id:'2',
        sale:'0% sale',
        category:"Oxford Shoes",
        image:'shose-picks/2.webp',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Brown Tassel Loafer',
        preiousPrice:'0',
        price:4800
    },{
        id:'3',
        sale:'sale',
        category:"Oxford Shoes",
        image:'shose-picks/3.webp',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Burgundy Fringed Slip-On',
        preiousPrice:'6,400',
        price:4480
    },{
        id:'4',
        sale:'sale',
        category:"Oxford Shoes",
        image:'shose-picks/4.webp',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Classic Single Monk Strap Shoes',
        preiousPrice:'6,200',
        price:4340
    },{
        id:'5',
        sale:'sale',
        category:"Oxford Shoes",
        image:'shose-picks/5.webp',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Classic Single Monk Strap Shoes',
        preiousPrice:'6,200',
        price:4340
    },{
        id:'6',
        sale:'0% sale',
        category:"Oxford Shoes",
        image:'shose-picks/6.png',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Classic Tassel Formal Loafers – Black',
        preiousPrice:'0',
        price:4600
    },{
        id:'7',
        sale:'sale',
        category:"Oxford Shoes",
        image:'shose-picks/7.webp',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Formal Slip-On Shoes',
        preiousPrice:'6,000',
        price:4200
    },{
        id:'8',
        sale:'sale',
        category:"Oxford Shoes",
        image:'shose-picks/8.webp',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Fringed Slip-On',
        preiousPrice:'6,500',
        price:4550
    },{
        id:'9',
        sale:'sale',
        category:"Oxford Shoes",
        image:'shose-picks/9.webp',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Leather Formal Boots',
        preiousPrice:'7,000',
        price:4900
    }
]

export let formalshoose=[
    {
        id:'19',
        sale:'0% sale',
        category:"Formal Shoes",
        image:'shose-picks/20.webp',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Girls Classic White & Blue Casual Sneaker',
        preiousPrice:'0',
        price:4000
    },{
        id:'20',
        sale:'sale',
         category:"Formal Shoes",
        image:'shose-picks/21.webp',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Black Leather Lace-Up Shoes',
        preiousPrice:'7,000',
        price:4900
    },{
        id:'21',
        sale:'sale',
         category:"Formal Shoes",
        image:'shose-picks/22.webp',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Black Leather Oxfords',
        preiousPrice:'10,000',
        price:7000
    },{
        id:'22',
        sale:'sale',
         category:"Formal Shoes",
        image:'shose-picks/23.webp',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Classic Lace-up Oxfords',
        preiousPrice:'6,500',
        price:4550
    },{
        id:'23',
        sale:'sale',
         category:"Formal Shoes",
        image:'shose-picks/24.webp',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Classic Oxford Derby Shoes',
        preiousPrice:'5,200',
        price:3600
    },{
        id:'24',
        sale:'sale',
         category:"Formal Shoes",
        image:'shose-picks/25.png',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Derby Shoes – Black',
        preiousPrice:'6,500',
        price:4550
    },{
        id:'25',
        sale:'0% sale',
         category:"Formal Shoes",
        image:'shose-picks/26.png',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Formal Oxford Shoes',
        preiousPrice:'0',
        price:6000
    },{
        id:'26',
        sale:'sale',
         category:"Formal Shoes",
        image:'shose-picks/27.png',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Oxford Brogue Shoes in Brown',
        preiousPrice:'0',
        price:7000
    },{
        id:'27',
        sale:'0% sale',
         category:"Formal Shoes",
        image:'shose-picks/27.png',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Oxford Semi Brogue',
        preiousPrice:'0',
        price:6500
    },{
        id:'28',
        sale:'sale',
         category:"Formal Shoes",
        image:'shose-picks/1.png',
        image1:'shose-picks/19.png',
        image2:'shose-picks/17.png',
        image3:'shose-picks/16.png',
        name:'Oxford Classic Shoes',
        preiousPrice:'6,200',
        price:4340
    }
]
