(function(root){
 'use strict';
 const MAX_QTY=99;
 const byId=(products,id)=>products.find(p=>p.id===id);
 function normalizeCart(cart,products){const next={};if(!cart||typeof cart!=='object'||Array.isArray(cart))return next;for(const [id,value] of Object.entries(cart)){if(byId(products,id)&&Number.isInteger(value)&&value>0)next[id]=Math.min(value,MAX_QTY);}return next;}
 function cartItems(cart,products){return Object.entries(normalizeCart(cart,products)).map(([id,qty])=>({product:byId(products,id),qty}));}
 const count=(cart,products)=>cartItems(cart,products).reduce((n,i)=>n+i.qty,0);
 const total=(cart,products)=>cartItems(cart,products).reduce((n,i)=>n+i.qty*i.product.price,0);
 function updateCart(cart,products,id,delta){const next=normalizeCart(cart,products);if(!byId(products,id)||!Number.isInteger(delta))return next;const value=Math.min(MAX_QTY,Math.max(0,(next[id]||0)+delta));if(value)next[id]=value;else delete next[id];return next;}
 function remove(cart,products,id){const next=normalizeCart(cart,products);delete next[id];return next;}
 function money(value,lang){return new Intl.NumberFormat(lang==='uz'?'uz-Latn-UZ':'ru-RU',{maximumFractionDigits:0}).format(value)+' '+(lang==='uz'?'so‘m':'сум');}
 function validPhone(phone){const input=String(phone).trim();return /^[+\d\s()\-]+$/.test(input)&&input.replace(/\D/g,'').length>=7&&input.replace(/\D/g,'').length<=15;}
 function makeOrder({cart,products,lang,name,phone}){const items=cartItems(cart,products);if(!items.length||!String(name).trim()||!validPhone(phone))throw new Error('Invalid order');const uz=lang==='uz';return [uz?'Yangi buyurtma · ATLAS':'Новый заказ · ATLAS','',`${uz?'Ism':'Имя'}: ${String(name).trim().replace(/[\r\n]/g,' ')}`,`${uz?'Telefon':'Телефон'}: ${String(phone).trim()}`,'',...items.map(({product,qty},i)=>`${i+1}. ${product.name[lang]} × ${qty} — ${money(product.price*qty,lang)}`),'',`${uz?'Jami':'Итого'}: ${money(total(cart,products),lang)}`].join('\n');}
 function telegramLink(username,message){const clean=String(username||'').trim().replace(/^@/,'');if(!/^[A-Za-z0-9_]{5,32}$/.test(clean))throw new Error('Invalid Telegram username');return `https://t.me/${clean}?text=${encodeURIComponent(message)}`;}
 function filterProducts(products,{category='all',query='',sort='featured',lang='ru'}={}){const norm=s=>String(s).toLowerCase().replace(/[‘’ʻʼ']/g,'').trim();const q=norm(query);let rows=products.filter(p=>(category==='all'||p.category===category)&&(!q||norm([p.name[lang],p.description[lang],p.name.ru,p.name.uz,p.description.ru,p.description.uz].join(' ')).includes(q)));if(sort==='price-low')rows.sort((a,b)=>a.price-b.price);if(sort==='price-high')rows.sort((a,b)=>b.price-a.price);return rows;}
 const api={MAX_QTY,normalizeCart,cartItems,count,total,updateCart,remove,money,validPhone,makeOrder,telegramLink,filterProducts};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.ShopCore=api;
})(typeof window!=='undefined'?window:globalThis);
