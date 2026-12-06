(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`clothing_shop_pos_v1`;function t(e,t=14,n=20){let r=new Date;return r.setDate(r.getDate()-e),r.setHours(t,n,0,0),r.toISOString()}function n(){return{settings:{shopName:`Urban Thread Apparel`,address:`124 Fashion Ave, Suite 200`,phone:`(555) 234-8910`,email:`hello@urbanthread.shop`,taxRate:8.5,currency:`$`,lowStockThreshold:5,registerName:`Register #01`,cashierName:`Cashier`,receiptFooter:`Thank you for shopping with us! Exchanges within 14 days with original receipt.`},categories:[{id:`cat-1`,name:`T-Shirts`,description:`Crewnecks, graphic tees, and everyday basics`,color:`blue`},{id:`cat-2`,name:`Shirts & Polos`,description:`Button-downs, Oxford shirts, and knit polos`,color:`indigo`},{id:`cat-3`,name:`Jeans & Pants`,description:`Denim jeans, chinos, and tailored trousers`,color:`slate`},{id:`cat-4`,name:`Jackets & Hoodies`,description:`Outerwear, fleece hoodies, and overshirts`,color:`amber`},{id:`cat-5`,name:`Dresses & Skirts`,description:`Casual day dresses and midi skirts`,color:`rose`},{id:`cat-6`,name:`Accessories`,description:`Belts, caps, bags, and socks`,color:`emerald`}],products:[{id:`prod-1`,sku:`TSH-001`,name:`Essential Cotton Crew Tee`,categoryId:`cat-1`,price:24,cost:9.5,stock:42,sizes:[`XS`,`S`,`M`,`L`,`XL`],colors:[`White`,`Black`,`Heather Gray`],active:!0},{id:`prod-2`,sku:`TSH-002`,name:`Heavyweight Boxy Pocket Tee`,categoryId:`cat-1`,price:32,cost:12,stock:18,sizes:[`S`,`M`,`L`,`XL`],colors:[`Olive`,`Charcoal`,`Cream`],active:!0},{id:`prod-3`,sku:`SHT-001`,name:`Classic Oxford Button-Down`,categoryId:`cat-2`,price:58,cost:24,stock:15,sizes:[`S`,`M`,`L`,`XL`],colors:[`Sky Blue`,`White`,`Navy`],active:!0},{id:`prod-4`,sku:`SHT-002`,name:`Linen Relaxed Resort Shirt`,categoryId:`cat-2`,price:54,cost:21,stock:4,sizes:[`S`,`M`,`L`],colors:[`Sand`,`Sage`,`White`],active:!0},{id:`prod-5`,sku:`JNS-001`,name:`Slim Tapered Selvedge Jeans`,categoryId:`cat-3`,price:89,cost:36,stock:22,sizes:[`28`,`30`,`32`,`34`,`36`],colors:[`Indigo`,`Washed Black`],active:!0},{id:`prod-6`,sku:`PNT-002`,name:`Stretch Chino Trousers`,categoryId:`cat-3`,price:68,cost:27,stock:3,sizes:[`30`,`32`,`34`,`36`],colors:[`Khaki`,`Navy`,`Olive`],active:!0},{id:`prod-7`,sku:`JKT-001`,name:`Fleece Pullover Hoodie`,categoryId:`cat-4`,price:65,cost:25,stock:27,sizes:[`S`,`M`,`L`,`XL`],colors:[`Forest Green`,`Black`,`Oatmeal`],active:!0},{id:`prod-8`,sku:`JKT-002`,name:`Vintage Wash Denim Jacket`,categoryId:`cat-4`,price:115,cost:48,stock:2,sizes:[`S`,`M`,`L`],colors:[`Medium Wash`,`Dark Indigo`],active:!0},{id:`prod-9`,sku:`DRS-001`,name:`Ribbed Knit Midi Dress`,categoryId:`cat-5`,price:78,cost:30,stock:11,sizes:[`XS`,`S`,`M`,`L`],colors:[`Espresso`,`Black`,`Ivory`],active:!0},{id:`prod-10`,sku:`DRS-002`,name:`Wrap Floral Summer Dress`,categoryId:`cat-5`,price:72,cost:28,stock:0,sizes:[`XS`,`S`,`M`,`L`],colors:[`Navy Floral`,`Terracotta`],active:!0},{id:`prod-11`,sku:`ACC-001`,name:`Full-Grain Leather Belt`,categoryId:`cat-6`,price:38,cost:14,stock:24,sizes:[`S`,`M`,`L`],colors:[`Chestnut`,`Black`],active:!0},{id:`prod-12`,sku:`ACC-002`,name:`Canvas Everyday Tote Bag`,categoryId:`cat-6`,price:29,cost:10,stock:4,sizes:[`One Size`],colors:[`Natural`,`Navy`],active:!0}],customers:[{id:`cust-1`,name:`Emma Wilson`,phone:`555-0142`,email:`emma.wilson@email.com`,points:240,notes:`Prefers size M in tops`,createdAt:t(30)},{id:`cust-2`,name:`Liam Nguyen`,phone:`555-0188`,email:`liam.n@email.com`,points:155,notes:`VIP denim buyer`,createdAt:t(22)},{id:`cust-3`,name:`Sophia Patel`,phone:`555-0164`,email:`sophia.p@email.com`,points:90,notes:``,createdAt:t(14)},{id:`cust-4`,name:`Noah Martinez`,phone:`555-0193`,email:`noah.m@email.com`,points:65,notes:`Likes relaxed fits`,createdAt:t(8)}],sales:[{id:`sale-1001`,receiptNo:`INV-1001`,createdAt:t(4,11,15),customerId:`cust-1`,customerName:`Emma Wilson`,items:[{productId:`prod-9`,sku:`DRS-001`,name:`Ribbed Knit Midi Dress`,size:`M`,color:`Black`,price:78,cost:30,qty:1},{productId:`prod-12`,sku:`ACC-002`,name:`Canvas Everyday Tote Bag`,size:`One Size`,color:`Natural`,price:29,cost:10,qty:1}],subtotal:107,discountType:`fixed`,discountValue:0,discountAmount:0,taxRate:8.5,taxAmount:9.1,total:116.1,paymentMethod:`Card`,amountTendered:116.1,change:0,status:`Completed`,cashier:`Cashier`},{id:`sale-1002`,receiptNo:`INV-1002`,createdAt:t(3,15,40),customerId:`cust-2`,customerName:`Liam Nguyen`,items:[{productId:`prod-5`,sku:`JNS-001`,name:`Slim Tapered Selvedge Jeans`,size:`32`,color:`Indigo`,price:89,cost:36,qty:1},{productId:`prod-1`,sku:`TSH-001`,name:`Essential Cotton Crew Tee`,size:`L`,color:`White`,price:24,cost:9.5,qty:2}],subtotal:137,discountType:`percent`,discountValue:10,discountAmount:13.7,taxRate:8.5,taxAmount:10.48,total:133.78,paymentMethod:`Cash`,amountTendered:140,change:6.22,status:`Completed`,cashier:`Cashier`},{id:`sale-1003`,receiptNo:`INV-1003`,createdAt:t(2,13,10),customerId:``,customerName:`Walk-in Customer`,items:[{productId:`prod-7`,sku:`JKT-001`,name:`Fleece Pullover Hoodie`,size:`M`,color:`Forest Green`,price:65,cost:25,qty:1}],subtotal:65,discountType:`fixed`,discountValue:0,discountAmount:0,taxRate:8.5,taxAmount:5.53,total:70.53,paymentMethod:`QR`,amountTendered:70.53,change:0,status:`Refunded`,cashier:`Cashier`},{id:`sale-1004`,receiptNo:`INV-1004`,createdAt:t(1,16,45),customerId:`cust-3`,customerName:`Sophia Patel`,items:[{productId:`prod-3`,sku:`SHT-001`,name:`Classic Oxford Button-Down`,size:`S`,color:`Sky Blue`,price:58,cost:24,qty:1},{productId:`prod-11`,sku:`ACC-001`,name:`Full-Grain Leather Belt`,size:`S`,color:`Chestnut`,price:38,cost:14,qty:1}],subtotal:96,discountType:`fixed`,discountValue:0,discountAmount:0,taxRate:8.5,taxAmount:8.16,total:104.16,paymentMethod:`Card`,amountTendered:104.16,change:0,status:`Completed`,cashier:`Cashier`},{id:`sale-1005`,receiptNo:`INV-1005`,createdAt:t(0,9,50),customerId:`cust-4`,customerName:`Noah Martinez`,items:[{productId:`prod-8`,sku:`JKT-002`,name:`Vintage Wash Denim Jacket`,size:`L`,color:`Medium Wash`,price:115,cost:48,qty:1},{productId:`prod-2`,sku:`TSH-002`,name:`Heavyweight Boxy Pocket Tee`,size:`L`,color:`Cream`,price:32,cost:12,qty:1}],subtotal:147,discountType:`fixed`,discountValue:10,discountAmount:10,taxRate:8.5,taxAmount:11.65,total:148.65,paymentMethod:`Card`,amountTendered:148.65,change:0,status:`Completed`,cashier:`Cashier`},{id:`sale-1006`,receiptNo:`INV-1006`,createdAt:t(0,12,30),customerId:``,customerName:`Walk-in Customer`,items:[{productId:`prod-6`,sku:`PNT-002`,name:`Stretch Chino Trousers`,size:`32`,color:`Khaki`,price:68,cost:27,qty:1},{productId:`prod-1`,sku:`TSH-001`,name:`Essential Cotton Crew Tee`,size:`M`,color:`Black`,price:24,cost:9.5,qty:2}],subtotal:116,discountType:`fixed`,discountValue:0,discountAmount:0,taxRate:8.5,taxAmount:9.86,total:125.86,paymentMethod:`Cash`,amountTendered:130,change:4.14,status:`Completed`,cashier:`Cashier`}],refunds:[{id:`ref-1`,saleId:`sale-1003`,receiptNo:`INV-1003`,createdAt:t(2,14,5),amount:70.53,type:`Refund`,reason:`Wrong size selected by customer`,restocked:!0,processedBy:`Cashier`}],stockLogs:[{id:`log-1`,createdAt:t(2,14,5),productId:`prod-7`,productName:`Fleece Pullover Hoodie`,sku:`JKT-001`,change:1,previousStock:26,newStock:27,reason:`Customer Return`,note:`Restocked from INV-1003`},{id:`log-2`,createdAt:t(0,12,30),productId:`prod-6`,productName:`Stretch Chino Trousers`,sku:`PNT-002`,change:-1,previousStock:4,newStock:3,reason:`POS Sale`,note:`Sold on INV-1006`},{id:`log-3`,createdAt:t(0,9,50),productId:`prod-8`,productName:`Vintage Wash Denim Jacket`,sku:`JKT-002`,change:-1,previousStock:3,newStock:2,reason:`POS Sale`,note:`Sold on INV-1005`}],nextReceiptSeq:1007}}var r=null;function i(){if(r)return r;try{let t=localStorage.getItem(e);if(t)return r=JSON.parse(t),r}catch(e){console.warn(`Could not read localStorage, using seed data.`,e)}return r=n(),a(r),r}function a(t){r=t;try{localStorage.setItem(e,JSON.stringify(t))}catch(e){console.warn(`Could not persist state to localStorage.`,e)}return t}function o(){let e=n();return a(e),e}function s(e){if(!e||!Array.isArray(e.products)||!Array.isArray(e.sales))throw Error(`Invalid backup format.`);return a(e)}function c(e=`id`){return`${e}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`}function l(e){let{settings:t}=i(),n=t.currency||`$`,r=Number(e)||0;return`${r<0?`-`:``}${n}${Math.abs(r).toFixed(2)}`}function u(e){return e?new Date(e).toLocaleString(`en-US`,{month:`short`,day:`numeric`,year:`numeric`,hour:`2-digit`,minute:`2-digit`}):`-`}function d(e){return e?new Date(e).toLocaleDateString(`en-US`,{month:`short`,day:`numeric`}):`-`}function f(e,t=new Date){let n=new Date(e);return n.getFullYear()===t.getFullYear()&&n.getMonth()===t.getMonth()&&n.getDate()===t.getDate()}function p(e){let{categories:t}=i();return t.find(t=>t.id===e)?.name||`Uncategorized`}function m(){let e=i(),t=Number(e.settings.lowStockThreshold)||5;return e.products.filter(e=>e.active!==!1&&Number(e.stock)<=t)}function h(e){let t=i(),n={id:c(`prod`),sku:e.sku.trim().toUpperCase(),name:e.name.trim(),categoryId:e.categoryId,price:Math.max(0,Number(e.price)||0),cost:Math.max(0,Number(e.cost)||0),stock:Math.max(0,parseInt(e.stock,10)||0),sizes:e.sizes?.length?e.sizes:[`One Size`],colors:e.colors?.length?e.colors:[`Default`],active:e.active!==!1};return t.products.unshift(n),n.stock>0&&t.stockLogs.unshift({id:c(`log`),createdAt:new Date().toISOString(),productId:n.id,productName:n.name,sku:n.sku,change:n.stock,previousStock:0,newStock:n.stock,reason:`Initial Stock`,note:`Added new product`}),a(t),n}function g(e,t){let n=i(),r=n.products.findIndex(t=>t.id===e);if(r===-1)throw Error(`Product not found.`);let o=n.products[r],s=Math.max(0,parseInt(t.stock,10)||0),l=s-o.stock;return n.products[r]={...o,sku:t.sku.trim().toUpperCase(),name:t.name.trim(),categoryId:t.categoryId,price:Math.max(0,Number(t.price)||0),cost:Math.max(0,Number(t.cost)||0),stock:s,sizes:t.sizes?.length?t.sizes:o.sizes,colors:t.colors?.length?t.colors:o.colors,active:t.active!==!1},l!==0&&n.stockLogs.unshift({id:c(`log`),createdAt:new Date().toISOString(),productId:o.id,productName:n.products[r].name,sku:n.products[r].sku,change:l,previousStock:o.stock,newStock:s,reason:`Manual Edit`,note:`Updated from product editor`}),a(n),n.products[r]}function _(e){let t=i();t.products=t.products.filter(t=>t.id!==e),a(t)}function v(e){let t=i(),n={id:c(`cat`),name:e.name.trim(),description:(e.description||``).trim(),color:e.color||`blue`};return t.categories.push(n),a(t),n}function y(e,t){let n=i(),r=n.categories.findIndex(t=>t.id===e);if(r===-1)throw Error(`Category not found.`);return n.categories[r]={...n.categories[r],name:t.name.trim(),description:(t.description||``).trim(),color:t.color||n.categories[r].color},a(n),n.categories[r]}function b(e){let t=i();t.categories=t.categories.filter(t=>t.id!==e),a(t)}function x(e,t,n=`Restock`,r=``){let o=i(),s=o.products.find(t=>t.id===e);if(!s)throw Error(`Product not found.`);let l=Number(s.stock)||0,u=Math.max(0,l+parseInt(t,10)),d=u-l;return s.stock=u,d!==0&&o.stockLogs.unshift({id:c(`log`),createdAt:new Date().toISOString(),productId:s.id,productName:s.name,sku:s.sku,change:d,previousStock:l,newStock:u,reason:n,note:r.trim()}),a(o),s}function S(e){let t=i(),n={id:c(`cust`),name:e.name.trim(),phone:(e.phone||``).trim(),email:(e.email||``).trim(),points:Math.max(0,parseInt(e.points,10)||0),notes:(e.notes||``).trim(),createdAt:new Date().toISOString()};return t.customers.unshift(n),a(t),n}function C(e,t){let n=i(),r=n.customers.findIndex(t=>t.id===e);if(r===-1)throw Error(`Customer not found.`);return n.customers[r]={...n.customers[r],name:t.name.trim(),phone:(t.phone||``).trim(),email:(t.email||``).trim(),points:Math.max(0,parseInt(t.points,10)||0),notes:(t.notes||``).trim()},a(n),n.customers[r]}function w(e){let t=i();t.customers=t.customers.filter(t=>t.id!==e),a(t)}function T({items:e,customerId:t,discountType:n,discountValue:r,paymentMethod:o,amountTendered:s}){let l=i();if(!e||e.length===0)throw Error(`Cart is empty.`);let u={};for(let t of e)u[t.productId]=(u[t.productId]||0)+t.qty;for(let[e,t]of Object.entries(u)){let n=l.products.find(t=>t.id===e);if(!n)throw Error(`One of the products in the cart no longer exists.`);if(n.stock<t)throw Error(`Insufficient stock for "${n.name}". Available: ${n.stock}.`)}let d=e.reduce((e,t)=>e+t.price*t.qty,0),f=Number(r)||0,p=0;p=n===`percent`?Math.min(100,Math.max(0,f))/100*d:Math.min(d,Math.max(0,f));let m=Math.max(0,d-p),h=Number(l.settings.taxRate)||0,g=+(h/100*m).toFixed(2),_=+(m+g).toFixed(2),v=o===`Cash`?Number(s)||0:_;if(o===`Cash`&&v+.001<_)throw Error(`Cash tendered is less than the total amount.`);let y=o===`Cash`?Math.max(0,+(v-_).toFixed(2)):0,b=t?l.customers.find(e=>e.id===t):null,x=`INV-${l.nextReceiptSeq||1007}`;l.nextReceiptSeq=(l.nextReceiptSeq||1007)+1;let S={id:c(`sale`),receiptNo:x,createdAt:new Date().toISOString(),customerId:b?b.id:``,customerName:b?b.name:`Walk-in Customer`,items:e.map(e=>{let t=l.products.find(t=>t.id===e.productId);return{productId:e.productId,sku:t?.sku||e.sku,name:e.name,size:e.size,color:e.color,price:e.price,cost:t?.cost||0,qty:e.qty}}),subtotal:+d.toFixed(2),discountType:n,discountValue:f,discountAmount:+p.toFixed(2),taxRate:h,taxAmount:g,total:_,paymentMethod:o,amountTendered:+v.toFixed(2),change:y,status:`Completed`,cashier:l.settings.cashierName||`Cashier`};for(let[e,t]of Object.entries(u)){let n=l.products.find(t=>t.id===e),r=n.stock;n.stock=Math.max(0,r-t),l.stockLogs.unshift({id:c(`log`),createdAt:S.createdAt,productId:n.id,productName:n.name,sku:n.sku,change:-t,previousStock:r,newStock:n.stock,reason:`POS Sale`,note:`Sold on ${x}`})}return b&&(b.points=(b.points||0)+Math.floor(_)),l.sales.unshift(S),a(l),S}function E({saleId:e,type:t=`Refund`,reason:n=``,restock:r=!0}){let o=i(),s=o.sales.find(t=>t.id===e);if(!s)throw Error(`Sale not found.`);if(s.status!==`Completed`)throw Error(`Sale ${s.receiptNo} is already ${s.status}.`);if(s.status=t===`Cancellation`?`Cancelled`:`Refunded`,r){let e={};for(let t of s.items)e[t.productId]=(e[t.productId]||0)+t.qty;for(let[n,r]of Object.entries(e)){let e=o.products.find(e=>e.id===n);if(e){let n=e.stock;e.stock=n+r,o.stockLogs.unshift({id:c(`log`),createdAt:new Date().toISOString(),productId:e.id,productName:e.name,sku:e.sku,change:r,previousStock:n,newStock:e.stock,reason:t===`Cancellation`?`Order Cancelled`:`Customer Return`,note:`Restocked from ${s.receiptNo}`})}}}if(s.customerId){let e=o.customers.find(e=>e.id===s.customerId);e&&(e.points=Math.max(0,(e.points||0)-Math.floor(s.total)))}let l={id:c(`ref`),saleId:s.id,receiptNo:s.receiptNo,createdAt:new Date().toISOString(),amount:s.total,type:t,reason:n.trim()||`No reason specified`,restocked:!!r,processedBy:o.settings.cashierName||`Cashier`};return o.refunds.unshift(l),a(o),l}function D(e){let t=i();return t.settings={...t.settings,...e,taxRate:Math.max(0,Number(e.taxRate)||0),lowStockThreshold:Math.max(0,parseInt(e.lowStockThreshold,10)||0)},a(t),O(),t.settings}function O(){let{settings:e}=i(),t=document.getElementById(`navbar-register`),n=document.getElementById(`navbar-cashier`),r=document.getElementById(`navbar-brand-name`);t&&(t.textContent=e.registerName||`Register #01`),n&&(n.textContent=e.cashierName||`Cashier`),r&&e.shopName&&(r.textContent=e.shopName)}var k=document.getElementById(`sidebar`),A=document.getElementById(`sidebar-backdrop`),j=document.getElementById(`menu-toggle`),M=document.querySelectorAll(`.nav-link`);function N(){k?.classList.add(`-translate-x-full`),A?.classList.add(`hidden`)}function P(){j?.addEventListener(`click`,()=>{k?.classList.toggle(`-translate-x-full`),A?.classList.toggle(`hidden`)}),A?.addEventListener(`click`,N),M.forEach(e=>{e.addEventListener(`click`,N)})}var F=document.getElementById(`navbar-clock`);function I(){F&&(F.textContent=new Date().toLocaleString(`en-US`,{month:`short`,day:`numeric`,hour:`2-digit`,minute:`2-digit`,second:`2-digit`}))}function L(){I(),setInterval(I,1e3)}function R(e){return e==null?``:String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function z(e,t=`success`){let n=document.getElementById(`toast-container`);n||(n=document.createElement(`div`),n.id=`toast-container`,n.className=`fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0`,document.body.appendChild(n));let r={success:`bg-emerald-600 text-white border-emerald-700`,error:`bg-red-600 text-white border-red-700`,warning:`bg-amber-500 text-white border-amber-600`,info:`bg-blue-800 text-white border-blue-900`},i=document.createElement(`div`);i.className=`pointer-events-auto flex items-center justify-between gap-3 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium transition-all duration-200 translate-y-2 opacity-0 ${r[t]||r.info}`,i.innerHTML=`
        <span>${R(e)}</span>
        <button type="button" class="text-white/80 hover:text-white leading-none text-lg cursor-pointer" aria-label="Dismiss">&times;</button>
    `;let a=()=>{i.classList.add(`opacity-0`,`translate-y-2`),setTimeout(()=>i.remove(),200)};i.querySelector(`button`)?.addEventListener(`click`,a),n.appendChild(i),requestAnimationFrame(()=>{i.classList.remove(`translate-y-2`,`opacity-0`)}),setTimeout(a,3200)}function B({title:e,bodyHtml:t,maxWidth:n=`max-w-lg`,onRender:r}){V();let i=document.createElement(`div`);i.id=`app-modal-overlay`,i.className=`fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-[1px] p-4 overflow-y-auto`,i.innerHTML=`
        <div class="bg-white rounded-2xl shadow-xl border border-gray-200 w-full ${n} max-h-[90vh] flex flex-col overflow-hidden" role="dialog" aria-modal="true">
            <div class="flex items-center justify-between px-5 py-4 border-b border-gray-200 shrink-0">
                <h3 class="text-base font-semibold text-gray-900">${R(e)}</h3>
                <button type="button" id="modal-close-btn" class="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg cursor-pointer" aria-label="Close modal">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
            <div id="app-modal-body" class="p-5 overflow-y-auto flex-1">
                ${t}
            </div>
        </div>
    `,i.addEventListener(`click`,e=>{e.target===i&&V()});let a=e=>{e.key===`Escape`&&V()};return i._escHandler=a,document.addEventListener(`keydown`,a),document.body.appendChild(i),i.querySelector(`#modal-close-btn`)?.addEventListener(`click`,V),typeof r==`function`&&r(i.querySelector(`#app-modal-body`)),i}function V(){let e=document.getElementById(`app-modal-overlay`);e&&(e._escHandler&&document.removeEventListener(`keydown`,e._escHandler),e.remove())}function H(e,{onNewSale:t}={}){let{settings:n}=i(),r=e.items.map(e=>`
            <tr class="border-b border-dashed border-gray-200">
                <td class="py-2 pr-2">
                    <div class="font-medium text-gray-900">${R(e.name)}</div>
                    <div class="text-[11px] text-gray-500">${R(e.sku)} &bull; ${R(e.size)} / ${R(e.color)}</div>
                </td>
                <td class="py-2 text-center text-gray-700">${e.qty}</td>
                <td class="py-2 text-right font-medium text-gray-900">${l(e.price*e.qty)}</td>
            </tr>`).join(``),a=e.status===`Completed`?``:`<div class="mb-3 px-3 py-1.5 rounded-lg text-center text-xs font-semibold ${e.status===`Refunded`?`bg-amber-50 text-amber-700 border border-amber-200`:`bg-red-50 text-red-700 border border-red-200`}">Status: ${R(e.status)}</div>`,o=`
        <div id="printable-receipt" class="text-sm text-gray-800 space-y-4">
            <div class="text-center border-b border-dashed border-gray-300 pb-3">
                <h4 class="text-base font-bold text-gray-900">${R(n.shopName)}</h4>
                <p class="text-xs text-gray-500">${R(n.address)}</p>
                <p class="text-xs text-gray-500">${R(n.phone)} &bull; ${R(n.email)}</p>
            </div>

            ${a}

            <div class="grid grid-cols-2 gap-y-1 text-xs text-gray-600 bg-gray-50 p-3 rounded-lg">
                <div><span class="text-gray-400">Receipt:</span> <strong class="text-gray-900">${R(e.receiptNo)}</strong></div>
                <div class="text-right"><span class="text-gray-400">Cashier:</span> ${R(e.cashier)}</div>
                <div><span class="text-gray-400">Customer:</span> ${R(e.customerName)}</div>
                <div class="text-right"><span class="text-gray-400">Date:</span> ${u(e.createdAt)}</div>
            </div>

            <table class="w-full text-xs">
                <thead>
                    <tr class="border-b border-gray-200 text-gray-500 uppercase">
                        <th class="py-1.5 text-left font-semibold">Item</th>
                        <th class="py-1.5 text-center font-semibold">Qty</th>
                        <th class="py-1.5 text-right font-semibold">Amount</th>
                    </tr>
                </thead>
                <tbody>
                    ${r}
                </tbody>
            </table>

            <div class="space-y-1.5 text-xs pt-2 border-t border-gray-200">
                <div class="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>${l(e.subtotal)}</span>
                </div>
                ${e.discountAmount>0?`<div class="flex justify-between text-emerald-700">
                            <span>Discount ${e.discountType===`percent`?`(${e.discountValue}%)`:``}</span>
                            <span>-${l(e.discountAmount)}</span>
                           </div>`:``}
                <div class="flex justify-between text-gray-600">
                    <span>Tax (${e.taxRate}%)</span>
                    <span>${l(e.taxAmount)}</span>
                </div>
                <div class="flex justify-between text-base font-bold text-gray-900 pt-1.5 border-t border-dashed border-gray-300">
                    <span>Total</span>
                    <span>${l(e.total)}</span>
                </div>
                <div class="flex justify-between text-gray-600 pt-1">
                    <span>Payment (${R(e.paymentMethod)})</span>
                    <span>${l(e.amountTendered)}</span>
                </div>
                ${e.paymentMethod===`Cash`?`<div class="flex justify-between text-gray-600">
                            <span>Change</span>
                            <span>${l(e.change)}</span>
                           </div>`:``}
            </div>

            <p class="text-center text-[11px] text-gray-500 pt-2 border-t border-dashed border-gray-300">
                ${R(n.receiptFooter)}
            </p>
        </div>

        <div class="flex items-center justify-end gap-2 mt-5 pt-4 border-t border-gray-200 print:hidden">
            <button type="button" id="receipt-print-btn" class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">
                Print Receipt
            </button>
            <button type="button" id="receipt-done-btn" class="px-4 py-2 text-sm font-medium text-white bg-blue-800 rounded-lg hover:bg-blue-900 cursor-pointer">
                ${t?`Start New Sale`:`Close`}
            </button>
        </div>
    `;B({title:`Receipt ${e.receiptNo}`,bodyHtml:o,maxWidth:`max-w-md`,onRender:e=>{e.querySelector(`#receipt-print-btn`)?.addEventListener(`click`,()=>{window.print()}),e.querySelector(`#receipt-done-btn`)?.addEventListener(`click`,()=>{V(),typeof t==`function`&&t()})}})}function U(e,{navigateTo:t}){let n=i(),r=n.sales.filter(e=>e.status===`Completed`),a=r.filter(e=>f(e.createdAt)),o=a.reduce((e,t)=>e+t.total,0),s=r.length,c=n.products.filter(e=>e.active!==!1),h=m(),g=[];for(let e=6;e>=0;e--){let t=new Date;t.setDate(t.getDate()-e);let n=r.filter(e=>f(e.createdAt,t)).reduce((e,t)=>e+t.total,0);g.push({label:t.toLocaleDateString(`en-US`,{weekday:`short`}),dateLabel:d(t.toISOString()),total:n})}let _=Math.max(1,...g.map(e=>e.total)),v=n.sales.slice(0,6),y=e=>e===`Completed`?`bg-emerald-50 text-emerald-700 border-emerald-200`:e===`Refunded`?`bg-amber-50 text-amber-700 border-amber-200`:`bg-red-50 text-red-700 border-red-200`;e.innerHTML=`
        <div class="space-y-6">
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                    <h1 class="text-2xl font-bold text-gray-800">Dashboard</h1>
                    <p class="text-sm text-gray-500 mt-0.5">Store overview for ${R(n.settings.shopName)}</p>
                </div>
                <div class="flex flex-wrap items-center gap-2">
                    <button type="button" data-nav="pos" class="px-3.5 py-2 text-sm font-medium text-white bg-blue-800 rounded-lg hover:bg-blue-900 cursor-pointer">
                        + Open POS
                    </button>
                    <button type="button" data-nav="products" class="px-3.5 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                        Manage Products
                    </button>
                    <button type="button" data-nav="reports" class="px-3.5 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                        View Reports
                    </button>
                </div>
            </div>

            <!-- KPI Cards -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div class="p-5 bg-white rounded-xl border border-gray-200">
                    <div class="flex items-center justify-between">
                        <p class="text-sm font-medium text-gray-500">Today's Sales</p>
                        <span class="px-2 py-0.5 text-xs font-medium text-emerald-700 bg-emerald-50 rounded-full">${a.length} orders</span>
                    </div>
                    <h2 class="text-2xl font-bold text-gray-900 mt-2">${l(o)}</h2>
                </div>

                <div class="p-5 bg-white rounded-xl border border-gray-200">
                    <div class="flex items-center justify-between">
                        <p class="text-sm font-medium text-gray-500">Completed Orders</p>
                        <span class="px-2 py-0.5 text-xs font-medium text-blue-800 bg-blue-50 rounded-full">All time</span>
                    </div>
                    <h2 class="text-2xl font-bold text-gray-900 mt-2">${s}</h2>
                </div>

                <div class="p-5 bg-white rounded-xl border border-gray-200">
                    <div class="flex items-center justify-between">
                        <p class="text-sm font-medium text-gray-500">Active Products</p>
                        <span class="px-2 py-0.5 text-xs font-medium text-gray-600 bg-gray-100 rounded-full">${n.categories.length} categories</span>
                    </div>
                    <h2 class="text-2xl font-bold text-gray-900 mt-2">${c.length}</h2>
                </div>

                <button type="button" data-nav="inventory" class="text-left p-5 bg-white rounded-xl border border-gray-200 hover:border-red-300 transition-colors cursor-pointer">
                    <div class="flex items-center justify-between">
                        <p class="text-sm font-medium text-gray-500">Low Stock Alerts</p>
                        <span class="px-2 py-0.5 text-xs font-medium text-red-700 bg-red-50 rounded-full">&le; ${n.settings.lowStockThreshold} units</span>
                    </div>
                    <h2 class="text-2xl font-bold ${h.length>0?`text-red-600`:`text-gray-900`} mt-2">${h.length}</h2>
                </button>
            </div>

            <!-- Chart + Low Stock Panel -->
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div class="lg:col-span-2 p-5 bg-white rounded-xl border border-gray-200">
                    <div class="flex items-center justify-between mb-4">
                        <div>
                            <h2 class="text-base font-semibold text-gray-800">Last 7 Days Revenue</h2>
                            <p class="text-xs text-gray-500">Daily completed checkout totals</p>
                        </div>
                        <span class="text-sm font-semibold text-blue-800">
                            ${l(g.reduce((e,t)=>e+t.total,0))}
                        </span>
                    </div>

                    <div class="grid grid-cols-7 gap-3 items-end h-48 pt-6">
                        ${g.map(e=>{let t=e.total>0?Math.max(10,Math.round(e.total/_*100)):4;return`
                                <div class="flex flex-col items-center h-full justify-end group">
                                    <span class="text-[11px] font-medium text-gray-600 mb-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        ${l(e.total)}
                                    </span>
                                    <div class="w-full max-w-[42px] rounded-t-lg transition-all ${e.total>0?`bg-blue-800 group-hover:bg-blue-700`:`bg-gray-200`}" style="height: ${t}%" title="${e.dateLabel}: ${l(e.total)}"></div>
                                    <span class="text-xs font-medium text-gray-600 mt-2">${e.label}</span>
                                    <span class="text-[10px] text-gray-400">${e.dateLabel}</span>
                                </div>`}).join(``)}
                    </div>
                </div>

                <div class="p-5 bg-white rounded-xl border border-gray-200 flex flex-col">
                    <div class="flex items-center justify-between mb-3">
                        <h2 class="text-base font-semibold text-gray-800">Low Stock Watchlist</h2>
                        <button type="button" data-nav="inventory" class="text-xs font-medium text-blue-800 hover:underline cursor-pointer">
                            Restock &rarr;
                        </button>
                    </div>
                    <div class="space-y-2.5 flex-1 overflow-y-auto">
                        ${h.length===0?`<p class="text-sm text-gray-500 py-8 text-center">All products are well stocked.</p>`:h.slice(0,6).map(e=>`
                                    <div class="flex items-center justify-between p-2.5 rounded-lg bg-gray-50 border border-gray-100">
                                        <div class="min-w-0 pr-2">
                                            <p class="text-sm font-medium text-gray-800 truncate">${R(e.name)}</p>
                                            <p class="text-xs text-gray-500">${R(e.sku)} &bull; ${R(p(e.categoryId))}</p>
                                        </div>
                                        <span class="shrink-0 px-2 py-0.5 text-xs font-semibold rounded-full ${e.stock===0?`bg-red-100 text-red-700`:`bg-amber-100 text-amber-800`}">
                                            ${e.stock===0?`Out of stock`:`${e.stock} left`}
                                        </span>
                                    </div>`).join(``)}
                    </div>
                </div>
            </div>

            <!-- Recent Transactions -->
            <div class="bg-white rounded-xl border border-gray-200 overflow-hidden">
                <div class="flex items-center justify-between px-5 py-4 border-b border-gray-200">
                    <h2 class="text-base font-semibold text-gray-800">Recent Transactions</h2>
                    <button type="button" data-nav="sales" class="text-xs font-medium text-blue-800 hover:underline cursor-pointer">
                        View All Sales &rarr;
                    </button>
                </div>
                <div class="overflow-x-auto">
                    <table class="w-full text-sm text-left">
                        <thead class="bg-gray-50 text-xs uppercase text-gray-500 border-b border-gray-200">
                            <tr>
                                <th class="px-5 py-3 font-semibold">Receipt</th>
                                <th class="px-5 py-3 font-semibold">Customer</th>
                                <th class="px-5 py-3 font-semibold">Items</th>
                                <th class="px-5 py-3 font-semibold">Payment</th>
                                <th class="px-5 py-3 font-semibold">Date</th>
                                <th class="px-5 py-3 font-semibold">Status</th>
                                <th class="px-5 py-3 font-semibold text-right">Total</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-100">
                            ${v.length===0?`<tr><td colspan="7" class="px-5 py-8 text-center text-gray-500">No sales recorded yet.</td></tr>`:v.map(e=>`
                                        <tr class="hover:bg-gray-50 cursor-pointer dashboard-sale-row" data-sale-id="${R(e.id)}">
                                            <td class="px-5 py-3 font-semibold text-blue-800">${R(e.receiptNo)}</td>
                                            <td class="px-5 py-3 text-gray-700">${R(e.customerName)}</td>
                                            <td class="px-5 py-3 text-gray-600">${e.items.reduce((e,t)=>e+t.qty,0)} pcs</td>
                                            <td class="px-5 py-3 text-gray-600">${R(e.paymentMethod)}</td>
                                            <td class="px-5 py-3 text-gray-500 text-xs">${u(e.createdAt)}</td>
                                            <td class="px-5 py-3">
                                                <span class="px-2 py-0.5 text-xs font-medium rounded-full border ${y(e.status)}">${R(e.status)}</span>
                                            </td>
                                            <td class="px-5 py-3 text-right font-semibold text-gray-900">${l(e.total)}</td>
                                        </tr>`).join(``)}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `,e.querySelectorAll(`[data-nav]`).forEach(e=>{e.addEventListener(`click`,()=>t(e.dataset.nav))}),e.querySelectorAll(`.dashboard-sale-row`).forEach(e=>{e.addEventListener(`click`,()=>{let t=n.sales.find(t=>t.id===e.dataset.saleId);t&&H(t)})})}var W=[],G=`all`,K=``,q=``,J=`fixed`,Y=0,X=`Cash`,Z=``;function Q(e){function t(e){return W.filter(t=>t.productId===e).reduce((e,t)=>e+t.qty,0)}function n(e,n,r){if(t(e.id)>=e.stock){z(`Only ${e.stock} in stock for ${e.name}`,`warning`);return}let i=W.find(t=>t.productId===e.id&&t.size===n&&t.color===r);i?i.qty+=1:W.push({productId:e.id,sku:e.sku,name:e.name,size:n,color:r,price:e.price,qty:1}),s()}function r(e){let r=e.sizes?.length?e.sizes:[`One Size`],i=e.colors?.length?e.colors:[`Default`];if(r.length===1&&i.length===1){n(e,r[0],i[0]);return}let a=r[0],o=i[0];B({title:`Choose Size & Color`,bodyHtml:`
            <div class="space-y-4">
                <div class="flex items-start justify-between bg-gray-50 p-3 rounded-xl border border-gray-200">
                    <div>
                        <p class="font-semibold text-gray-900">${R(e.name)}</p>
                        <p class="text-xs text-gray-500">${R(e.sku)} &bull; ${R(p(e.categoryId))}</p>
                    </div>
                    <div class="text-right">
                        <p class="font-bold text-blue-800">${l(e.price)}</p>
                        <p class="text-xs text-gray-500">${e.stock-t(e.id)} available</p>
                    </div>
                </div>

                <div>
                    <label class="block text-xs font-semibold text-gray-600 uppercase mb-2">Select Size</label>
                    <div class="flex flex-wrap gap-2" id="variant-sizes">
                        ${r.map((e,t)=>`
                            <button type="button" data-size="${R(e)}" class="size-pill px-3.5 py-1.5 text-sm font-medium rounded-lg border cursor-pointer ${t===0?`bg-blue-800 text-white border-blue-800`:`bg-white text-gray-700 border-gray-300 hover:bg-gray-50`}">${R(e)}</button>`).join(``)}
                    </div>
                </div>

                <div>
                    <label class="block text-xs font-semibold text-gray-600 uppercase mb-2">Select Color</label>
                    <div class="flex flex-wrap gap-2" id="variant-colors">
                        ${i.map((e,t)=>`
                            <button type="button" data-color="${R(e)}" class="color-pill px-3.5 py-1.5 text-sm font-medium rounded-lg border cursor-pointer ${t===0?`bg-blue-800 text-white border-blue-800`:`bg-white text-gray-700 border-gray-300 hover:bg-gray-50`}">${R(e)}</button>`).join(``)}
                    </div>
                </div>

                <div class="flex justify-end gap-2 pt-3 border-t border-gray-200">
                    <button type="button" id="variant-cancel" class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">Cancel</button>
                    <button type="button" id="variant-add" class="px-4 py-2 text-sm font-medium text-white bg-blue-800 rounded-lg hover:bg-blue-900 cursor-pointer">Add to Cart</button>
                </div>
            </div>
        `,maxWidth:`max-w-md`,onRender:t=>{t.querySelectorAll(`.size-pill`).forEach(e=>{e.addEventListener(`click`,()=>{a=e.dataset.size,t.querySelectorAll(`.size-pill`).forEach(t=>{t.className=t===e?`size-pill px-3.5 py-1.5 text-sm font-medium rounded-lg border cursor-pointer bg-blue-800 text-white border-blue-800`:`size-pill px-3.5 py-1.5 text-sm font-medium rounded-lg border cursor-pointer bg-white text-gray-700 border-gray-300 hover:bg-gray-50`})})}),t.querySelectorAll(`.color-pill`).forEach(e=>{e.addEventListener(`click`,()=>{o=e.dataset.color,t.querySelectorAll(`.color-pill`).forEach(t=>{t.className=t===e?`color-pill px-3.5 py-1.5 text-sm font-medium rounded-lg border cursor-pointer bg-blue-800 text-white border-blue-800`:`color-pill px-3.5 py-1.5 text-sm font-medium rounded-lg border cursor-pointer bg-white text-gray-700 border-gray-300 hover:bg-gray-50`})})}),t.querySelector(`#variant-cancel`)?.addEventListener(`click`,V),t.querySelector(`#variant-add`)?.addEventListener(`click`,()=>{V(),n(e,a,o)})}})}function a(){B({title:`Quick Add Customer`,bodyHtml:`
                <form id="quick-cust-form" class="space-y-3">
                    <div>
                        <label class="block text-xs font-medium text-gray-700 mb-1">Full Name *</label>
                        <input type="text" name="name" required class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800" placeholder="Jane Doe">
                    </div>
                    <div class="grid grid-cols-2 gap-3">
                        <div>
                            <label class="block text-xs font-medium text-gray-700 mb-1">Phone</label>
                            <input type="text" name="phone" class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800" placeholder="555-0199">
                        </div>
                        <div>
                            <label class="block text-xs font-medium text-gray-700 mb-1">Email</label>
                            <input type="email" name="email" class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800" placeholder="jane@email.com">
                        </div>
                    </div>
                    <div class="flex justify-end gap-2 pt-3 border-t border-gray-200">
                        <button type="button" id="qc-cancel" class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">Cancel</button>
                        <button type="submit" class="px-4 py-2 text-sm font-medium text-white bg-blue-800 rounded-lg hover:bg-blue-900 cursor-pointer">Save Customer</button>
                    </div>
                </form>
            `,maxWidth:`max-w-md`,onRender:e=>{e.querySelector(`#qc-cancel`)?.addEventListener(`click`,V),e.querySelector(`#quick-cust-form`)?.addEventListener(`submit`,e=>{e.preventDefault();let t=new FormData(e.target),n=S({name:t.get(`name`),phone:t.get(`phone`),email:t.get(`email`)});q=n.id,V(),z(`Customer "${n.name}" added`),s()})}})}function o(){let e=i(),t=W.reduce((e,t)=>e+t.price*t.qty,0),n=Number(Y)||0,r=0;r=J===`percent`?Math.min(100,Math.max(0,n))/100*t:Math.min(t,Math.max(0,n));let a=Math.max(0,t-r),o=Number(e.settings.taxRate)||0,s=+(o/100*a).toFixed(2),c=+(a+s).toFixed(2);return{subtotal:t,discountAmount:r,taxRate:o,taxAmount:s,total:c}}function s(){let n=i(),c=n.products.filter(e=>e.active!==!1),u=K.trim().toLowerCase(),d=c.filter(e=>{let t=G===`all`||e.categoryId===G,n=!u||e.name.toLowerCase().includes(u)||e.sku.toLowerCase().includes(u)||p(e.categoryId).toLowerCase().includes(u);return t&&n}),{subtotal:f,discountAmount:m,taxRate:h,taxAmount:g,total:_}=o(),v=Z===``?_:Number(Z)||0,y=X===`Cash`?Math.max(0,v-_):0;e.innerHTML=`
            <div class="grid grid-cols-1 xl:grid-cols-12 gap-5 h-full">
                <!-- Left: Catalog -->
                <div class="xl:col-span-7 flex flex-col gap-4 min-h-0">
                    <div class="bg-white p-4 rounded-xl border border-gray-200 space-y-3">
                        <div class="flex flex-col sm:flex-row gap-3">
                            <div class="relative flex-1">
                                <input id="pos-search" type="text" value="${R(K)}"
                                    placeholder="Search item name or scan SKU (press Enter)..."
                                    class="w-full pl-9 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-gray-400 absolute left-3 top-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" />
                                </svg>
                            </div>
                        </div>

                        <div class="flex items-center gap-2 overflow-x-auto pb-1">
                            <button type="button" data-cat="all" class="pos-cat-btn shrink-0 px-3 py-1.5 text-xs font-medium rounded-full border cursor-pointer ${G===`all`?`bg-blue-800 text-white border-blue-800`:`bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100`}">All Items (${c.length})</button>
                            ${n.categories.map(e=>`
                                <button type="button" data-cat="${R(e.id)}" class="pos-cat-btn shrink-0 px-3 py-1.5 text-xs font-medium rounded-full border cursor-pointer ${G===e.id?`bg-blue-800 text-white border-blue-800`:`bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100`}">${R(e.name)}</button>`).join(``)}
                        </div>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 overflow-y-auto pr-1">
                        ${d.length===0?`<div class="col-span-full bg-white border border-gray-200 rounded-xl p-10 text-center text-sm text-gray-500">
                                    No products match your search.
                                   </div>`:d.map(e=>{let r=t(e.id),i=Math.max(0,e.stock-r),a=i<=0;return`
                                    <button type="button" data-product-id="${R(e.id)}" ${a?`disabled`:``}
                                        class="pos-product-card text-left p-4 bg-white rounded-xl border border-gray-200 transition-all flex flex-col justify-between ${a?`opacity-55 cursor-not-allowed`:`hover:border-blue-800 hover:shadow-sm cursor-pointer`}">
                                        <div>
                                            <div class="flex items-center justify-between gap-2 mb-2">
                                                <span class="text-[11px] font-mono text-gray-500 bg-gray-100 px-2 py-0.5 rounded">${R(e.sku)}</span>
                                                <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full ${i===0?`bg-red-50 text-red-700`:i<=n.settings.lowStockThreshold?`bg-amber-50 text-amber-700`:`bg-emerald-50 text-emerald-700`}">
                                                    ${i===0?`Out`:`${i} in stock`}
                                                </span>
                                            </div>
                                            <h3 class="font-semibold text-sm text-gray-900 line-clamp-2">${R(e.name)}</h3>
                                            <p class="text-xs text-gray-500 mt-1">${R(p(e.categoryId))}</p>
                                        </div>
                                        <div class="mt-3 pt-2.5 border-t border-gray-100 flex items-center justify-between">
                                            <span class="text-base font-bold text-blue-800">${l(e.price)}</span>
                                            <span class="text-[11px] text-gray-400">${e.sizes.length} sizes</span>
                                        </div>
                                    </button>`}).join(``)}
                    </div>
                </div>

                <!-- Right: Cart & Payment -->
                <div class="xl:col-span-5 bg-white rounded-xl border border-gray-200 flex flex-col overflow-hidden">
                    <div class="px-4 py-3.5 border-b border-gray-200 flex items-center justify-between">
                        <div>
                            <h2 class="text-base font-bold text-gray-800">Current Order</h2>
                            <p class="text-xs text-gray-500">${W.reduce((e,t)=>e+t.qty,0)} items in cart</p>
                        </div>
                        ${W.length>0?`<button type="button" id="pos-clear-cart" class="text-xs font-medium text-red-600 hover:underline cursor-pointer">Clear Cart</button>`:``}
                    </div>

                    <!-- Customer selector -->
                    <div class="px-4 py-3 bg-gray-50 border-b border-gray-200 flex items-center gap-2">
                        <select id="pos-customer" class="flex-1 px-3 py-1.5 text-sm bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                            <option value="">Walk-in Customer</option>
                            ${n.customers.map(e=>`
                                <option value="${R(e.id)}" ${q===e.id?`selected`:``}>
                                    ${R(e.name)} (${R(e.phone||`No phone`)})
                                </option>`).join(``)}
                        </select>
                        <button type="button" id="pos-add-customer" class="px-2.5 py-1.5 text-xs font-medium text-blue-800 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 cursor-pointer shrink-0">
                            + New
                        </button>
                    </div>

                    <!-- Cart Items -->
                    <div class="flex-1 overflow-y-auto divide-y divide-gray-100 px-4 min-h-[180px] max-h-[320px] xl:max-h-none">
                        ${W.length===0?`<div class="py-14 text-center text-sm text-gray-400">
                                    Select clothing items from the catalog to start checkout.
                                   </div>`:W.map((e,t)=>`
                                    <div class="py-3 flex items-center justify-between gap-2">
                                        <div class="min-w-0 flex-1">
                                            <p class="text-sm font-semibold text-gray-900 truncate">${R(e.name)}</p>
                                            <p class="text-xs text-gray-500">${R(e.size)} / ${R(e.color)} &bull; ${l(e.price)}</p>
                                        </div>
                                        <div class="flex items-center gap-1.5 shrink-0">
                                            <button type="button" data-idx="${t}" class="cart-dec w-7 h-7 flex items-center justify-center rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 cursor-pointer">-</button>
                                            <span class="w-6 text-center text-sm font-semibold">${e.qty}</span>
                                            <button type="button" data-idx="${t}" class="cart-inc w-7 h-7 flex items-center justify-center rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 cursor-pointer">+</button>
                                        </div>
                                        <div class="w-20 text-right shrink-0">
                                            <p class="text-sm font-bold text-gray-900">${l(e.price*e.qty)}</p>
                                            <button type="button" data-idx="${t}" class="cart-rm text-[11px] text-red-600 hover:underline cursor-pointer">Remove</button>
                                        </div>
                                    </div>`).join(``)}
                    </div>

                    <!-- Totals & Payment -->
                    <div class="p-4 border-t border-gray-200 bg-gray-50 space-y-3">
                        <div class="flex items-center gap-2">
                            <span class="text-xs font-medium text-gray-600">Discount:</span>
                            <div class="inline-flex rounded-lg border border-gray-300 overflow-hidden bg-white">
                                <button type="button" data-dtype="fixed" class="disc-type-btn px-2.5 py-1 text-xs font-medium cursor-pointer ${J===`fixed`?`bg-blue-800 text-white`:`text-gray-700`}">${R(n.settings.currency)}</button>
                                <button type="button" data-dtype="percent" class="disc-type-btn px-2.5 py-1 text-xs font-medium cursor-pointer ${J===`percent`?`bg-blue-800 text-white`:`text-gray-700`}">%</button>
                            </div>
                            <input id="pos-discount-input" type="number" min="0" step="0.01" value="${Y||``}" placeholder="0"
                                class="w-24 px-2.5 py-1 text-sm bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                        </div>

                        <div class="space-y-1 text-sm">
                            <div class="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span>${l(f)}</span>
                            </div>
                            ${m>0?`<div class="flex justify-between text-emerald-700">
                                        <span>Discount</span>
                                        <span>-${l(m)}</span>
                                       </div>`:``}
                            <div class="flex justify-between text-gray-600">
                                <span>Tax (${h}%)</span>
                                <span>${l(g)}</span>
                            </div>
                            <div class="flex justify-between text-lg font-bold text-gray-900 pt-1.5 border-t border-gray-200">
                                <span>Total</span>
                                <span>${l(_)}</span>
                            </div>
                        </div>

                        <div>
                            <p class="text-xs font-semibold text-gray-600 uppercase mb-1.5">Payment Method</p>
                            <div class="grid grid-cols-3 gap-2">
                                ${[`Cash`,`Card`,`QR`].map(e=>`
                                    <button type="button" data-method="${e}" class="pay-method-btn py-2 text-xs font-semibold rounded-lg border cursor-pointer ${X===e?`bg-blue-800 text-white border-blue-800`:`bg-white text-gray-700 border-gray-300 hover:bg-gray-100`}">${e}</button>`).join(``)}
                            </div>
                        </div>

                        ${X===`Cash`?`<div class="space-y-2 bg-white p-3 rounded-lg border border-gray-200">
                                    <div class="flex items-center justify-between gap-2">
                                        <label for="pos-tendered" class="text-xs font-medium text-gray-700">Cash Tendered</label>
                                        <input id="pos-tendered" type="number" min="0" step="0.01" value="${Z===``?_.toFixed(2):R(Z)}"
                                            class="w-28 px-2.5 py-1 text-sm text-right font-semibold border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                                    </div>
                                    <div class="flex items-center justify-between text-xs">
                                        <div class="flex gap-1">
                                            <button type="button" data-cash="exact" class="quick-cash px-2 py-1 bg-gray-100 hover:bg-gray-200 rounded font-medium cursor-pointer">Exact</button>
                                            <button type="button" data-cash="50" class="quick-cash px-2 py-1 bg-gray-100 hover:bg-gray-200 rounded font-medium cursor-pointer">${R(n.settings.currency)}50</button>
                                            <button type="button" data-cash="100" class="quick-cash px-2 py-1 bg-gray-100 hover:bg-gray-200 rounded font-medium cursor-pointer">${R(n.settings.currency)}100</button>
                                        </div>
                                        <span class="font-semibold ${v+.001<_?`text-red-600`:`text-emerald-700`}">
                                            Change: ${l(y)}
                                        </span>
                                    </div>
                                   </div>`:``}

                        <button type="button" id="pos-checkout-btn" ${W.length===0?`disabled`:``}
                            class="w-full py-3 text-sm font-bold text-white rounded-xl transition-colors ${W.length===0?`bg-gray-300 cursor-not-allowed`:`bg-blue-800 hover:bg-blue-900 cursor-pointer`}">
                            Complete Checkout &bull; ${l(_)}
                        </button>
                    </div>
                </div>
            </div>
        `;let b=e.querySelector(`#pos-search`);b?.addEventListener(`input`,t=>{K=t.target.value,s();let n=e.querySelector(`#pos-search`);n?.focus(),n?.setSelectionRange(K.length,K.length)}),b?.addEventListener(`keydown`,e=>{if(e.key===`Enter`&&K.trim()){let e=c.find(e=>e.sku.toLowerCase()===K.trim().toLowerCase());e&&(e.stock<=0?z(`${e.name} is out of stock`,`warning`):r(e))}}),e.querySelectorAll(`.pos-cat-btn`).forEach(e=>{e.addEventListener(`click`,()=>{G=e.dataset.cat,s()})}),e.querySelectorAll(`.pos-product-card`).forEach(e=>{e.addEventListener(`click`,()=>{let t=c.find(t=>t.id===e.dataset.productId);t&&r(t)})}),e.querySelector(`#pos-clear-cart`)?.addEventListener(`click`,()=>{W=[],Y=0,Z=``,s()}),e.querySelector(`#pos-customer`)?.addEventListener(`change`,e=>{q=e.target.value}),e.querySelector(`#pos-add-customer`)?.addEventListener(`click`,a),e.querySelectorAll(`.cart-dec`).forEach(e=>{e.addEventListener(`click`,()=>{let t=Number(e.dataset.idx);W[t].qty>1?--W[t].qty:W.splice(t,1),s()})}),e.querySelectorAll(`.cart-inc`).forEach(e=>{e.addEventListener(`click`,()=>{let n=Number(e.dataset.idx),r=W[n],i=c.find(e=>e.id===r.productId);i&&t(i.id)>=i.stock?z(`Max available stock (${i.stock}) reached`,`warning`):(r.qty+=1,s())})}),e.querySelectorAll(`.cart-rm`).forEach(e=>{e.addEventListener(`click`,()=>{W.splice(Number(e.dataset.idx),1),s()})}),e.querySelectorAll(`.disc-type-btn`).forEach(e=>{e.addEventListener(`click`,()=>{J=e.dataset.dtype,s()})}),e.querySelector(`#pos-discount-input`)?.addEventListener(`input`,t=>{Y=Math.max(0,Number(t.target.value)||0),s(),e.querySelector(`#pos-discount-input`)?.focus()}),e.querySelectorAll(`.pay-method-btn`).forEach(e=>{e.addEventListener(`click`,()=>{X=e.dataset.method,Z=``,s()})}),e.querySelector(`#pos-tendered`)?.addEventListener(`input`,t=>{Z=t.target.value,s(),e.querySelector(`#pos-tendered`)?.focus()}),e.querySelectorAll(`.quick-cash`).forEach(e=>{e.addEventListener(`click`,()=>{Z=e.dataset.cash===`exact`?_.toFixed(2):e.dataset.cash,s()})}),e.querySelector(`#pos-checkout-btn`)?.addEventListener(`click`,()=>{try{let e=X===`Cash`?Z===``?_:Number(Z)||0:_,t=T({items:W,customerId:q,discountType:J,discountValue:Y,paymentMethod:X,amountTendered:e});W=[],Y=0,Z=``,q=``,s(),z(`Sale ${t.receiptNo} completed!`),H(t,{onNewSale:()=>s()})}catch(e){z(e.message,`error`)}})}s()}function $(e){let t=``,n=`all`;function r(e=null){let t=i(),n=!!e,r=`
            <form id="product-form" class="space-y-4">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                        <label class="block text-xs font-medium text-gray-700 mb-1">SKU / Code *</label>
                        <input type="text" name="sku" required value="${R(e?.sku||``)}" placeholder="TSH-003"
                            class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800 uppercase">
                    </div>
                    <div>
                        <label class="block text-xs font-medium text-gray-700 mb-1">Category *</label>
                        <select name="categoryId" required class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                            ${t.categories.map(t=>`<option value="${R(t.id)}" ${e?.categoryId===t.id?`selected`:``}>${R(t.name)}</option>`).join(``)}
                        </select>
                    </div>
                </div>

                <div>
                    <label class="block text-xs font-medium text-gray-700 mb-1">Product Name *</label>
                    <input type="text" name="name" required value="${R(e?.name||``)}" placeholder="Oversized Heavyweight Tee"
                        class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                </div>

                <div class="grid grid-cols-3 gap-3">
                    <div>
                        <label class="block text-xs font-medium text-gray-700 mb-1">Price (${R(t.settings.currency)}) *</label>
                        <input type="number" name="price" min="0" step="0.01" required value="${e?.price??``}" placeholder="29.00"
                            class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                    </div>
                    <div>
                        <label class="block text-xs font-medium text-gray-700 mb-1">Cost (${R(t.settings.currency)})</label>
                        <input type="number" name="cost" min="0" step="0.01" value="${e?.cost??``}" placeholder="11.00"
                            class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                    </div>
                    <div>
                        <label class="block text-xs font-medium text-gray-700 mb-1">Stock Qty *</label>
                        <input type="number" name="stock" min="0" step="1" required value="${e?.stock??0}"
                            class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                    </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                        <label class="block text-xs font-medium text-gray-700 mb-1">Sizes (comma separated)</label>
                        <input type="text" name="sizes" value="${R((e?.sizes||[`S`,`M`,`L`,`XL`]).join(`, `))}"
                            class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                    </div>
                    <div>
                        <label class="block text-xs font-medium text-gray-700 mb-1">Colors (comma separated)</label>
                        <input type="text" name="colors" value="${R((e?.colors||[`Black`,`White`]).join(`, `))}"
                            class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                    </div>
                </div>

                <label class="inline-flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                    <input type="checkbox" name="active" ${e?.active===!1?``:`checked`} class="rounded border-gray-300 text-blue-800">
                    <span>Available for sale in POS</span>
                </label>

                <div class="flex justify-end gap-2 pt-3 border-t border-gray-200">
                    <button type="button" id="prod-cancel" class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">Cancel</button>
                    <button type="submit" class="px-4 py-2 text-sm font-medium text-white bg-blue-800 rounded-lg hover:bg-blue-900 cursor-pointer">${n?`Save Changes`:`Add Product`}</button>
                </div>
            </form>
        `;B({title:n?`Edit ${e.name}`:`Add New Product`,bodyHtml:r,onRender:t=>{t.querySelector(`#prod-cancel`)?.addEventListener(`click`,V),t.querySelector(`#product-form`)?.addEventListener(`submit`,t=>{t.preventDefault();let r=new FormData(t.target),i=e=>String(e||``).split(`,`).map(e=>e.trim()).filter(Boolean),o={sku:r.get(`sku`),name:r.get(`name`),categoryId:r.get(`categoryId`),price:r.get(`price`),cost:r.get(`cost`),stock:r.get(`stock`),sizes:i(r.get(`sizes`)),colors:i(r.get(`colors`)),active:r.get(`active`)===`on`};n?(g(e.id,o),z(`Updated "${o.name}"`)):(h(o),z(`Added "${o.name}"`)),V(),a()})}})}function a(){let o=i(),s=t.trim().toLowerCase(),c=o.products.filter(e=>{let t=n===`all`||e.categoryId===n,r=!s||e.name.toLowerCase().includes(s)||e.sku.toLowerCase().includes(s)||p(e.categoryId).toLowerCase().includes(s);return t&&r});e.innerHTML=`
            <div class="space-y-5">
                <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                        <h1 class="text-2xl font-bold text-gray-800">Products</h1>
                        <p class="text-sm text-gray-500 mt-0.5">Manage clothing SKUs, pricing, sizes, and colors.</p>
                    </div>
                    <button type="button" id="add-product-btn" class="px-4 py-2 text-sm font-medium text-white bg-blue-800 rounded-lg hover:bg-blue-900 cursor-pointer">
                        + Add Product
                    </button>
                </div>

                <!-- Filters -->
                <div class="bg-white p-4 rounded-xl border border-gray-200 flex flex-col sm:flex-row gap-3">
                    <input id="products-search" type="text" value="${R(t)}" placeholder="Search by product name or SKU..."
                        class="flex-1 px-3.5 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                    <select id="products-cat-filter" class="px-3.5 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                        <option value="all">All Categories</option>
                        ${o.categories.map(e=>`<option value="${R(e.id)}" ${n===e.id?`selected`:``}>${R(e.name)}</option>`).join(``)}
                    </select>
                </div>

                <!-- Table -->
                <div class="bg-white rounded-xl border border-gray-200 overflow-hidden">
                    <div class="overflow-x-auto">
                        <table class="w-full text-sm text-left">
                            <thead class="bg-gray-50 text-xs uppercase text-gray-500 border-b border-gray-200">
                                <tr>
                                    <th class="px-5 py-3 font-semibold">SKU</th>
                                    <th class="px-5 py-3 font-semibold">Product</th>
                                    <th class="px-5 py-3 font-semibold">Category</th>
                                    <th class="px-5 py-3 font-semibold">Variants</th>
                                    <th class="px-5 py-3 font-semibold">Cost</th>
                                    <th class="px-5 py-3 font-semibold">Price</th>
                                    <th class="px-5 py-3 font-semibold">Stock</th>
                                    <th class="px-5 py-3 font-semibold text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-gray-100">
                                ${c.length===0?`<tr><td colspan="8" class="px-5 py-8 text-center text-gray-500">No products found.</td></tr>`:c.map(e=>{let t=e.stock===0?`bg-red-50 text-red-700 border-red-200`:e.stock<=o.settings.lowStockThreshold?`bg-amber-50 text-amber-800 border-amber-200`:`bg-emerald-50 text-emerald-700 border-emerald-200`;return`
                                            <tr class="hover:bg-gray-50">
                                                <td class="px-5 py-3 font-mono text-xs text-gray-600">${R(e.sku)}</td>
                                                <td class="px-5 py-3">
                                                    <div class="font-semibold text-gray-900">${R(e.name)}</div>
                                                    ${e.active===!1?`<span class="text-[11px] text-gray-400">Hidden from POS</span>`:``}
                                                </td>
                                                <td class="px-5 py-3 text-gray-600">${R(p(e.categoryId))}</td>
                                                <td class="px-5 py-3 text-xs text-gray-500">
                                                    <div>Sizes: ${R((e.sizes||[]).join(`, `))}</div>
                                                    <div>Colors: ${R((e.colors||[]).join(`, `))}</div>
                                                </td>
                                                <td class="px-5 py-3 text-gray-600">${l(e.cost)}</td>
                                                <td class="px-5 py-3 font-semibold text-gray-900">${l(e.price)}</td>
                                                <td class="px-5 py-3">
                                                    <span class="px-2 py-0.5 text-xs font-semibold rounded-full border ${t}">${e.stock}</span>
                                                </td>
                                                <td class="px-5 py-3 text-right space-x-2 whitespace-nowrap">
                                                    <button type="button" data-edit="${R(e.id)}" class="text-xs font-medium text-blue-800 hover:underline cursor-pointer">Edit</button>
                                                    <button type="button" data-del="${R(e.id)}" class="text-xs font-medium text-red-600 hover:underline cursor-pointer">Delete</button>
                                                </td>
                                            </tr>`}).join(``)}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `,e.querySelector(`#add-product-btn`)?.addEventListener(`click`,()=>r()),e.querySelector(`#products-search`)?.addEventListener(`input`,n=>{t=n.target.value,a();let r=e.querySelector(`#products-search`);r?.focus(),r?.setSelectionRange(t.length,t.length)}),e.querySelector(`#products-cat-filter`)?.addEventListener(`change`,e=>{n=e.target.value,a()}),e.querySelectorAll(`[data-edit]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=o.products.find(t=>t.id===e.dataset.edit);t&&r(t)})}),e.querySelectorAll(`[data-del]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=o.products.find(t=>t.id===e.dataset.del);t&&confirm(`Delete "${t.name}"?`)&&(_(t.id),z(`Deleted "${t.name}"`),a())})})}a()}function ee(e){function t(e=null){let t=!!e;B({title:t?`Edit ${e.name}`:`Add Category`,bodyHtml:`
                <form id="category-form" class="space-y-4">
                    <div>
                        <label class="block text-xs font-medium text-gray-700 mb-1">Category Name *</label>
                        <input type="text" name="name" required value="${R(e?.name||``)}" placeholder="Activewear"
                            class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                    </div>
                    <div>
                        <label class="block text-xs font-medium text-gray-700 mb-1">Description</label>
                        <textarea name="description" rows="2" placeholder="Describe items in this category..."
                            class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">${R(e?.description||``)}</textarea>
                    </div>
                    <div class="flex justify-end gap-2 pt-3 border-t border-gray-200">
                        <button type="button" id="cat-cancel" class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">Cancel</button>
                        <button type="submit" class="px-4 py-2 text-sm font-medium text-white bg-blue-800 rounded-lg hover:bg-blue-900 cursor-pointer">${t?`Save Changes`:`Create Category`}</button>
                    </div>
                </form>
            `,maxWidth:`max-w-md`,onRender:r=>{r.querySelector(`#cat-cancel`)?.addEventListener(`click`,V),r.querySelector(`#category-form`)?.addEventListener(`submit`,r=>{r.preventDefault();let i=new FormData(r.target),a={name:i.get(`name`),description:i.get(`description`)};t?(y(e.id,a),z(`Updated category "${a.name}"`)):(v(a),z(`Created category "${a.name}"`)),V(),n()})}})}function n(){let r=i();e.innerHTML=`
            <div class="space-y-5">
                <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                        <h1 class="text-2xl font-bold text-gray-800">Categories</h1>
                        <p class="text-sm text-gray-500 mt-0.5">Organize your clothing inventory into clean collections.</p>
                    </div>
                    <button type="button" id="add-cat-btn" class="px-4 py-2 text-sm font-medium text-white bg-blue-800 rounded-lg hover:bg-blue-900 cursor-pointer">
                        + Add Category
                    </button>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    ${r.categories.map(e=>{let t=r.products.filter(t=>t.categoryId===e.id),n=t.reduce((e,t)=>e+t.stock,0),i=t.reduce((e,t)=>e+t.stock*t.price,0);return`
                            <div class="p-5 bg-white rounded-xl border border-gray-200 flex flex-col justify-between">
                                <div>
                                    <div class="flex items-start justify-between gap-2">
                                        <h2 class="text-base font-bold text-gray-900">${R(e.name)}</h2>
                                        <span class="px-2 py-0.5 text-xs font-medium bg-blue-50 text-blue-800 rounded-full">${t.length} SKUs</span>
                                    </div>
                                    <p class="text-sm text-gray-500 mt-1.5">${R(e.description||`No description provided.`)}</p>
                                </div>

                                <div class="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-600">
                                    <div>
                                        <span class="font-semibold text-gray-900">${n}</span> units &bull;
                                        <span class="font-semibold text-gray-900">${l(i)}</span> value
                                    </div>
                                    <div class="space-x-2">
                                        <button type="button" data-edit-cat="${R(e.id)}" class="font-medium text-blue-800 hover:underline cursor-pointer">Edit</button>
                                        <button type="button" data-del-cat="${R(e.id)}" class="font-medium text-red-600 hover:underline cursor-pointer">Delete</button>
                                    </div>
                                </div>
                            </div>`}).join(``)}
                </div>
            </div>
        `,e.querySelector(`#add-cat-btn`)?.addEventListener(`click`,()=>t()),e.querySelectorAll(`[data-edit-cat]`).forEach(e=>{e.addEventListener(`click`,()=>{let n=r.categories.find(t=>t.id===e.dataset.editCat);n&&t(n)})}),e.querySelectorAll(`[data-del-cat]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=r.categories.find(t=>t.id===e.dataset.delCat);if(!t)return;let i=r.products.filter(e=>e.categoryId===t.id).length,a=i>0?`"${t.name}" has ${i} product(s). Deleting it will mark them Uncategorized. Continue?`:`Delete category "${t.name}"?`;confirm(a)&&(b(t.id),z(`Deleted "${t.name}"`),n())})})}n()}function te(e){let t=`all`,n=``,r=`stock`;function a(e){B({title:`Adjust Stock: ${e.name}`,bodyHtml:`
                <form id="adjust-stock-form" class="space-y-4">
                    <div class="p-3 bg-gray-50 rounded-lg border border-gray-200 flex justify-between text-sm">
                        <span class="text-gray-600">Current Stock (${R(e.sku)})</span>
                        <span class="font-bold text-gray-900">${e.stock} units</span>
                    </div>

                    <div class="grid grid-cols-2 gap-3">
                        <div>
                            <label class="block text-xs font-medium text-gray-700 mb-1">Action *</label>
                            <select name="direction" class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                                <option value="add">Add Stock (+)</option>
                                <option value="remove">Remove Stock (-)</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-xs font-medium text-gray-700 mb-1">Quantity *</label>
                            <input type="number" name="qty" min="1" step="1" required value="10"
                                class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                        </div>
                    </div>

                    <div>
                        <label class="block text-xs font-medium text-gray-700 mb-1">Reason *</label>
                        <select name="reason" class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                            <option value="Supplier Restock">Supplier Restock</option>
                            <option value="Stock Audit">Stock Audit / Count</option>
                            <option value="Damaged / Defective">Damaged / Defective</option>
                            <option value="Customer Exchange">Customer Exchange</option>
                        </select>
                    </div>

                    <div>
                        <label class="block text-xs font-medium text-gray-700 mb-1">Note</label>
                        <input type="text" name="note" placeholder="PO # or audit remark"
                            class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                    </div>

                    <div class="flex justify-end gap-2 pt-3 border-t border-gray-200">
                        <button type="button" id="adj-cancel" class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">Cancel</button>
                        <button type="submit" class="px-4 py-2 text-sm font-medium text-white bg-blue-800 rounded-lg hover:bg-blue-900 cursor-pointer">Update Stock</button>
                    </div>
                </form>
            `,maxWidth:`max-w-md`,onRender:t=>{t.querySelector(`#adj-cancel`)?.addEventListener(`click`,V),t.querySelector(`#adjust-stock-form`)?.addEventListener(`submit`,t=>{t.preventDefault();let n=new FormData(t.target),r=parseInt(n.get(`qty`),10)||0,i=n.get(`direction`)===`remove`?-r:r;x(e.id,i,n.get(`reason`),n.get(`note`)),V(),z(`Updated stock for ${e.name}`),o()})}})}function o(){let s=i(),c=Number(s.settings.lowStockThreshold)||5,d=s.products.reduce((e,t)=>e+t.stock,0),f=s.products.filter(e=>e.stock>0&&e.stock<=c).length,m=s.products.filter(e=>e.stock===0).length,h=s.products.reduce((e,t)=>e+t.stock*t.cost,0),g=n.trim().toLowerCase(),_=s.products.filter(e=>!g||e.name.toLowerCase().includes(g)||e.sku.toLowerCase().includes(g)?t===`low`?e.stock>0&&e.stock<=c:t!==`out`||e.stock===0:!1);e.innerHTML=`
            <div class="space-y-5">
                <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                        <h1 class="text-2xl font-bold text-gray-800">Inventory</h1>
                        <p class="text-sm text-gray-500 mt-0.5">Monitor stock levels, restock alerts, and movement history.</p>
                    </div>
                    <div class="inline-flex bg-white border border-gray-200 rounded-lg p-1">
                        <button type="button" data-tab="stock" class="inv-tab px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${r===`stock`?`bg-blue-800 text-white`:`text-gray-600 hover:text-gray-900`}">Stock Levels</button>
                        <button type="button" data-tab="logs" class="inv-tab px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${r===`logs`?`bg-blue-800 text-white`:`text-gray-600 hover:text-gray-900`}">Movement Log (${s.stockLogs.length})</button>
                    </div>
                </div>

                <!-- Summary Cards -->
                <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div class="p-4 bg-white rounded-xl border border-gray-200">
                        <p class="text-xs text-gray-500 font-medium">Total Units</p>
                        <p class="text-2xl font-bold text-gray-900 mt-1">${d}</p>
                    </div>
                    <div class="p-4 bg-white rounded-xl border border-gray-200">
                        <p class="text-xs text-gray-500 font-medium">Inventory Cost Value</p>
                        <p class="text-2xl font-bold text-gray-900 mt-1">${l(h)}</p>
                    </div>
                    <div class="p-4 bg-white rounded-xl border border-gray-200">
                        <p class="text-xs text-gray-500 font-medium">Low Stock (&le; ${c})</p>
                        <p class="text-2xl font-bold text-amber-600 mt-1">${f}</p>
                    </div>
                    <div class="p-4 bg-white rounded-xl border border-gray-200">
                        <p class="text-xs text-gray-500 font-medium">Out of Stock</p>
                        <p class="text-2xl font-bold text-red-600 mt-1">${m}</p>
                    </div>
                </div>

                ${r===`stock`?`
                    <div class="bg-white p-4 rounded-xl border border-gray-200 flex flex-col sm:flex-row gap-3">
                        <input id="inv-search" type="text" value="${R(n)}" placeholder="Search product or SKU..."
                            class="flex-1 px-3.5 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                        <div class="flex gap-2">
                            ${[[`all`,`All`],[`low`,`Low Stock`],[`out`,`Out of Stock`]].map(([e,n])=>`
                                <button type="button" data-filter="${e}" class="inv-filter px-3 py-2 text-xs font-semibold rounded-lg border cursor-pointer ${t===e?`bg-blue-800 text-white border-blue-800`:`bg-white text-gray-700 border-gray-300 hover:bg-gray-50`}">${n}</button>`).join(``)}
                        </div>
                    </div>

                    <div class="bg-white rounded-xl border border-gray-200 overflow-hidden">
                        <div class="overflow-x-auto">
                            <table class="w-full text-sm text-left">
                                <thead class="bg-gray-50 text-xs uppercase text-gray-500 border-b border-gray-200">
                                    <tr>
                                        <th class="px-5 py-3 font-semibold">SKU</th>
                                        <th class="px-5 py-3 font-semibold">Product</th>
                                        <th class="px-5 py-3 font-semibold">Category</th>
                                        <th class="px-5 py-3 font-semibold">On Hand</th>
                                        <th class="px-5 py-3 font-semibold">Status</th>
                                        <th class="px-5 py-3 font-semibold text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-gray-100">
                                    ${_.length===0?`<tr><td colspan="6" class="px-5 py-8 text-center text-gray-500">No items match this filter.</td></tr>`:_.map(e=>{let t=e.stock===0?{text:`Out of Stock`,cls:`bg-red-50 text-red-700 border-red-200`}:e.stock<=c?{text:`Low Stock`,cls:`bg-amber-50 text-amber-800 border-amber-200`}:{text:`In Stock`,cls:`bg-emerald-50 text-emerald-700 border-emerald-200`};return`
                                                <tr class="hover:bg-gray-50">
                                                    <td class="px-5 py-3 font-mono text-xs text-gray-600">${R(e.sku)}</td>
                                                    <td class="px-5 py-3 font-semibold text-gray-900">${R(e.name)}</td>
                                                    <td class="px-5 py-3 text-gray-600">${R(p(e.categoryId))}</td>
                                                    <td class="px-5 py-3 font-bold text-gray-900">${e.stock}</td>
                                                    <td class="px-5 py-3">
                                                        <span class="px-2 py-0.5 text-xs font-medium rounded-full border ${t.cls}">${t.text}</span>
                                                    </td>
                                                    <td class="px-5 py-3 text-right">
                                                        <button type="button" data-adjust="${R(e.id)}" class="px-3 py-1.5 text-xs font-semibold text-blue-800 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 cursor-pointer">
                                                            Adjust Stock
                                                        </button>
                                                    </td>
                                                </tr>`}).join(``)}
                                </tbody>
                            </table>
                        </div>
                    </div>`:`
                    <div class="bg-white rounded-xl border border-gray-200 overflow-hidden">
                        <div class="overflow-x-auto">
                            <table class="w-full text-sm text-left">
                                <thead class="bg-gray-50 text-xs uppercase text-gray-500 border-b border-gray-200">
                                    <tr>
                                        <th class="px-5 py-3 font-semibold">Date</th>
                                        <th class="px-5 py-3 font-semibold">Product</th>
                                        <th class="px-5 py-3 font-semibold">Reason</th>
                                        <th class="px-5 py-3 font-semibold">Change</th>
                                        <th class="px-5 py-3 font-semibold">Stock After</th>
                                        <th class="px-5 py-3 font-semibold">Note</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-gray-100">
                                    ${s.stockLogs.length===0?`<tr><td colspan="6" class="px-5 py-8 text-center text-gray-500">No inventory movements recorded yet.</td></tr>`:s.stockLogs.slice(0,50).map(e=>`
                                                <tr class="hover:bg-gray-50">
                                                    <td class="px-5 py-3 text-xs text-gray-500">${u(e.createdAt)}</td>
                                                    <td class="px-5 py-3">
                                                        <div class="font-medium text-gray-900">${R(e.productName)}</div>
                                                        <div class="text-xs font-mono text-gray-400">${R(e.sku)}</div>
                                                    </td>
                                                    <td class="px-5 py-3 text-gray-700">${R(e.reason)}</td>
                                                    <td class="px-5 py-3 font-bold ${e.change>=0?`text-emerald-700`:`text-red-600`}">
                                                        ${e.change>=0?`+${e.change}`:e.change}
                                                    </td>
                                                    <td class="px-5 py-3 font-semibold text-gray-900">${e.newStock}</td>
                                                    <td class="px-5 py-3 text-xs text-gray-500">${R(e.note||`-`)}</td>
                                                </tr>`).join(``)}
                                </tbody>
                            </table>
                        </div>
                    </div>`}
            </div>
        `,e.querySelectorAll(`.inv-tab`).forEach(e=>{e.addEventListener(`click`,()=>{r=e.dataset.tab,o()})}),e.querySelector(`#inv-search`)?.addEventListener(`input`,t=>{n=t.target.value,o();let r=e.querySelector(`#inv-search`);r?.focus(),r?.setSelectionRange(n.length,n.length)}),e.querySelectorAll(`.inv-filter`).forEach(e=>{e.addEventListener(`click`,()=>{t=e.dataset.filter,o()})}),e.querySelectorAll(`[data-adjust]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=s.products.find(t=>t.id===e.dataset.adjust);t&&a(t)})})}o()}function ne(e){let t=``;function n(e){let{sales:t}=i(),n=t.filter(t=>t.customerId===e&&t.status===`Completed`),r=n.reduce((e,t)=>e+t.total,0);return{orders:n.length,totalSpent:r,allSales:t.filter(t=>t.customerId===e)}}function r(e=null){let t=!!e;B({title:t?`Edit ${e.name}`:`Add Customer`,bodyHtml:`
                <form id="customer-form" class="space-y-3">
                    <div>
                        <label class="block text-xs font-medium text-gray-700 mb-1">Full Name *</label>
                        <input type="text" name="name" required value="${R(e?.name||``)}"
                            class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label class="block text-xs font-medium text-gray-700 mb-1">Phone</label>
                            <input type="text" name="phone" value="${R(e?.phone||``)}"
                                class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                        </div>
                        <div>
                            <label class="block text-xs font-medium text-gray-700 mb-1">Email</label>
                            <input type="email" name="email" value="${R(e?.email||``)}"
                                class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                        </div>
                    </div>
                    <div>
                        <label class="block text-xs font-medium text-gray-700 mb-1">Loyalty Points</label>
                        <input type="number" name="points" min="0" value="${e?.points??0}"
                            class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                    </div>
                    <div>
                        <label class="block text-xs font-medium text-gray-700 mb-1">Notes</label>
                        <textarea name="notes" rows="2" class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">${R(e?.notes||``)}</textarea>
                    </div>
                    <div class="flex justify-end gap-2 pt-3 border-t border-gray-200">
                        <button type="button" id="cust-cancel" class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">Cancel</button>
                        <button type="submit" class="px-4 py-2 text-sm font-medium text-white bg-blue-800 rounded-lg hover:bg-blue-900 cursor-pointer">${t?`Save Changes`:`Add Customer`}</button>
                    </div>
                </form>
            `,maxWidth:`max-w-md`,onRender:n=>{n.querySelector(`#cust-cancel`)?.addEventListener(`click`,V),n.querySelector(`#customer-form`)?.addEventListener(`submit`,n=>{n.preventDefault();let r=new FormData(n.target),i={name:r.get(`name`),phone:r.get(`phone`),email:r.get(`email`),points:r.get(`points`),notes:r.get(`notes`)};t?(C(e.id,i),z(`Updated "${i.name}"`)):(S(i),z(`Added "${i.name}"`)),V(),o()})}})}function a(e){let t=n(e.id);B({title:`Purchase History: ${e.name}`,bodyHtml:`
                <div class="space-y-4">
                    <div class="grid grid-cols-3 gap-3 bg-gray-50 p-3 rounded-xl border border-gray-200 text-center">
                        <div>
                            <p class="text-xs text-gray-500">Orders</p>
                            <p class="text-base font-bold text-gray-900">${t.orders}</p>
                        </div>
                        <div>
                            <p class="text-xs text-gray-500">Total Spent</p>
                            <p class="text-base font-bold text-blue-800">${l(t.totalSpent)}</p>
                        </div>
                        <div>
                            <p class="text-xs text-gray-500">Points</p>
                            <p class="text-base font-bold text-emerald-700">${e.points||0}</p>
                        </div>
                    </div>

                    <div class="divide-y divide-gray-100 max-h-72 overflow-y-auto">
                        ${t.allSales.length===0?`<p class="text-sm text-gray-500 py-6 text-center">No orders yet.</p>`:t.allSales.map(e=>`
                                    <div class="py-2.5 flex items-center justify-between text-sm">
                                        <div>
                                            <button type="button" data-receipt="${R(e.id)}" class="font-semibold text-blue-800 hover:underline cursor-pointer">${R(e.receiptNo)}</button>
                                            <p class="text-xs text-gray-500">${u(e.createdAt)} &bull; ${R(e.status)}</p>
                                        </div>
                                        <span class="font-semibold text-gray-900">${l(e.total)}</span>
                                    </div>`).join(``)}
                    </div>
                </div>
            `,maxWidth:`max-w-md`,onRender:e=>{let{sales:t}=i();e.querySelectorAll(`[data-receipt]`).forEach(e=>{e.addEventListener(`click`,()=>{let n=t.find(t=>t.id===e.dataset.receipt);n&&H(n)})})}})}function o(){let s=i(),c=t.trim().toLowerCase(),u=s.customers.filter(e=>!c||e.name.toLowerCase().includes(c)||(e.phone||``).toLowerCase().includes(c)||(e.email||``).toLowerCase().includes(c));e.innerHTML=`
            <div class="space-y-5">
                <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                        <h1 class="text-2xl font-bold text-gray-800">Customers</h1>
                        <p class="text-sm text-gray-500 mt-0.5">Manage shopper profiles, loyalty points, and order history.</p>
                    </div>
                    <button type="button" id="add-cust-btn" class="px-4 py-2 text-sm font-medium text-white bg-blue-800 rounded-lg hover:bg-blue-900 cursor-pointer">
                        + Add Customer
                    </button>
                </div>

                <div class="bg-white p-4 rounded-xl border border-gray-200">
                    <input id="cust-search" type="text" value="${R(t)}" placeholder="Search by name, phone, or email..."
                        class="w-full px-3.5 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                </div>

                <div class="bg-white rounded-xl border border-gray-200 overflow-hidden">
                    <div class="overflow-x-auto">
                        <table class="w-full text-sm text-left">
                            <thead class="bg-gray-50 text-xs uppercase text-gray-500 border-b border-gray-200">
                                <tr>
                                    <th class="px-5 py-3 font-semibold">Customer</th>
                                    <th class="px-5 py-3 font-semibold">Contact</th>
                                    <th class="px-5 py-3 font-semibold">Orders</th>
                                    <th class="px-5 py-3 font-semibold">Total Spent</th>
                                    <th class="px-5 py-3 font-semibold">Points</th>
                                    <th class="px-5 py-3 font-semibold text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-gray-100">
                                ${u.length===0?`<tr><td colspan="6" class="px-5 py-8 text-center text-gray-500">No customers found.</td></tr>`:u.map(e=>{let t=n(e.id);return`
                                            <tr class="hover:bg-gray-50">
                                                <td class="px-5 py-3">
                                                    <div class="font-semibold text-gray-900">${R(e.name)}</div>
                                                    ${e.notes?`<div class="text-xs text-gray-400">${R(e.notes)}</div>`:``}
                                                </td>
                                                <td class="px-5 py-3 text-xs text-gray-600">
                                                    <div>${R(e.phone||`-`)}</div>
                                                    <div class="text-gray-400">${R(e.email||``)}</div>
                                                </td>
                                                <td class="px-5 py-3 text-gray-700">${t.orders}</td>
                                                <td class="px-5 py-3 font-semibold text-gray-900">${l(t.totalSpent)}</td>
                                                <td class="px-5 py-3">
                                                    <span class="px-2 py-0.5 text-xs font-semibold bg-blue-50 text-blue-800 rounded-full">${e.points||0} pts</span>
                                                </td>
                                                <td class="px-5 py-3 text-right space-x-2 whitespace-nowrap">
                                                    <button type="button" data-hist="${R(e.id)}" class="text-xs font-medium text-gray-700 hover:underline cursor-pointer">History</button>
                                                    <button type="button" data-edit="${R(e.id)}" class="text-xs font-medium text-blue-800 hover:underline cursor-pointer">Edit</button>
                                                    <button type="button" data-del="${R(e.id)}" class="text-xs font-medium text-red-600 hover:underline cursor-pointer">Delete</button>
                                                </td>
                                            </tr>`}).join(``)}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `,e.querySelector(`#add-cust-btn`)?.addEventListener(`click`,()=>r()),e.querySelector(`#cust-search`)?.addEventListener(`input`,n=>{t=n.target.value,o();let r=e.querySelector(`#cust-search`);r?.focus(),r?.setSelectionRange(t.length,t.length)}),e.querySelectorAll(`[data-hist]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=s.customers.find(t=>t.id===e.dataset.hist);t&&a(t)})}),e.querySelectorAll(`[data-edit]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=s.customers.find(t=>t.id===e.dataset.edit);t&&r(t)})}),e.querySelectorAll(`[data-del]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=s.customers.find(t=>t.id===e.dataset.del);t&&confirm(`Delete customer "${t.name}"?`)&&(w(t.id),z(`Deleted "${t.name}"`),o())})})}o()}function re(e,{navigateTo:t}){let n=``,r=`all`,a=`all`;function o(){let s=i(),c=n.trim().toLowerCase(),d=s.sales.filter(e=>{let t=!c||e.receiptNo.toLowerCase().includes(c)||e.customerName.toLowerCase().includes(c),n=r===`all`||e.status===r,i=a===`all`||e.paymentMethod===a;return t&&n&&i}),f=d.filter(e=>e.status===`Completed`).reduce((e,t)=>e+t.total,0),p=e=>e===`Completed`?`bg-emerald-50 text-emerald-700 border-emerald-200`:e===`Refunded`?`bg-amber-50 text-amber-800 border-amber-200`:`bg-red-50 text-red-700 border-red-200`;e.innerHTML=`
            <div class="space-y-5">
                <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                        <h1 class="text-2xl font-bold text-gray-800">Sales History</h1>
                        <p class="text-sm text-gray-500 mt-0.5">Browse receipts, payment details, and order statuses.</p>
                    </div>
                    <div class="flex items-center gap-3">
                        <span class="text-sm text-gray-600">Completed total: <strong class="text-gray-900">${l(f)}</strong></span>
                        <button type="button" id="sales-new-btn" class="px-4 py-2 text-sm font-medium text-white bg-blue-800 rounded-lg hover:bg-blue-900 cursor-pointer">
                            + New Sale
                        </button>
                    </div>
                </div>

                <div class="bg-white p-4 rounded-xl border border-gray-200 flex flex-col sm:flex-row gap-3">
                    <input id="sales-search" type="text" value="${R(n)}" placeholder="Search Receipt # or customer name..."
                        class="flex-1 px-3.5 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                    <select id="sales-status" class="px-3.5 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                        <option value="all" ${r===`all`?`selected`:``}>All Statuses</option>
                        <option value="Completed" ${r===`Completed`?`selected`:``}>Completed</option>
                        <option value="Refunded" ${r===`Refunded`?`selected`:``}>Refunded</option>
                        <option value="Cancelled" ${r===`Cancelled`?`selected`:``}>Cancelled</option>
                    </select>
                    <select id="sales-pay" class="px-3.5 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                        <option value="all" ${a===`all`?`selected`:``}>All Payments</option>
                        <option value="Cash" ${a===`Cash`?`selected`:``}>Cash</option>
                        <option value="Card" ${a===`Card`?`selected`:``}>Card</option>
                        <option value="QR" ${a===`QR`?`selected`:``}>QR</option>
                    </select>
                </div>

                <div class="bg-white rounded-xl border border-gray-200 overflow-hidden">
                    <div class="overflow-x-auto">
                        <table class="w-full text-sm text-left">
                            <thead class="bg-gray-50 text-xs uppercase text-gray-500 border-b border-gray-200">
                                <tr>
                                    <th class="px-5 py-3 font-semibold">Receipt #</th>
                                    <th class="px-5 py-3 font-semibold">Date</th>
                                    <th class="px-5 py-3 font-semibold">Customer</th>
                                    <th class="px-5 py-3 font-semibold">Items</th>
                                    <th class="px-5 py-3 font-semibold">Payment</th>
                                    <th class="px-5 py-3 font-semibold">Status</th>
                                    <th class="px-5 py-3 font-semibold text-right">Total</th>
                                    <th class="px-5 py-3 font-semibold text-right">Receipt</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-gray-100">
                                ${d.length===0?`<tr><td colspan="8" class="px-5 py-8 text-center text-gray-500">No sales match your filters.</td></tr>`:d.map(e=>`
                                            <tr class="hover:bg-gray-50">
                                                <td class="px-5 py-3 font-semibold text-blue-800">${R(e.receiptNo)}</td>
                                                <td class="px-5 py-3 text-xs text-gray-500">${u(e.createdAt)}</td>
                                                <td class="px-5 py-3 text-gray-800">${R(e.customerName)}</td>
                                                <td class="px-5 py-3 text-gray-600">${e.items.reduce((e,t)=>e+t.qty,0)} pcs</td>
                                                <td class="px-5 py-3 text-gray-600">${R(e.paymentMethod)}</td>
                                                <td class="px-5 py-3">
                                                    <span class="px-2 py-0.5 text-xs font-medium rounded-full border ${p(e.status)}">${R(e.status)}</span>
                                                </td>
                                                <td class="px-5 py-3 text-right font-semibold text-gray-900">${l(e.total)}</td>
                                                <td class="px-5 py-3 text-right">
                                                    <button type="button" data-view-sale="${R(e.id)}" class="px-2.5 py-1 text-xs font-medium text-blue-800 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 cursor-pointer">
                                                        View
                                                    </button>
                                                </td>
                                            </tr>`).join(``)}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `,e.querySelector(`#sales-new-btn`)?.addEventListener(`click`,()=>t(`pos`)),e.querySelector(`#sales-search`)?.addEventListener(`input`,t=>{n=t.target.value,o();let r=e.querySelector(`#sales-search`);r?.focus(),r?.setSelectionRange(n.length,n.length)}),e.querySelector(`#sales-status`)?.addEventListener(`change`,e=>{r=e.target.value,o()}),e.querySelector(`#sales-pay`)?.addEventListener(`change`,e=>{a=e.target.value,o()}),e.querySelectorAll(`[data-view-sale]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=s.sales.find(t=>t.id===e.dataset.viewSale);t&&H(t)})})}o()}function ie(e){function t(){let e=i().sales.filter(e=>e.status===`Completed`);e.length===0?z(`No completed sales available to refund or cancel.`,`warning`):B({title:`Process Refund / Cancellation`,bodyHtml:`
                <form id="refund-form" class="space-y-4">
                    <div>
                        <label class="block text-xs font-medium text-gray-700 mb-1">Select Receipt *</label>
                        <select name="saleId" required class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                            ${e.map(e=>`<option value="${R(e.id)}">${R(e.receiptNo)} — ${R(e.customerName)} (${l(e.total)})</option>`).join(``)}
                        </select>
                    </div>

                    <div>
                        <label class="block text-xs font-medium text-gray-700 mb-1">Action Type *</label>
                        <select name="type" class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                            <option value="Refund">Refund (Customer Return)</option>
                            <option value="Cancellation">Cancellation (Void Order)</option>
                        </select>
                    </div>

                    <div>
                        <label class="block text-xs font-medium text-gray-700 mb-1">Reason *</label>
                        <input type="text" name="reason" required placeholder="e.g. Wrong size, customer changed mind"
                            class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                    </div>

                    <label class="inline-flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                        <input type="checkbox" name="restock" checked class="rounded border-gray-300 text-blue-800">
                        <span>Return items back into inventory stock</span>
                    </label>

                    <div class="flex justify-end gap-2 pt-3 border-t border-gray-200">
                        <button type="button" id="ref-cancel" class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">Cancel</button>
                        <button type="submit" class="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 cursor-pointer">Confirm Action</button>
                    </div>
                </form>
            `,maxWidth:`max-w-md`,onRender:e=>{e.querySelector(`#ref-cancel`)?.addEventListener(`click`,V),e.querySelector(`#refund-form`)?.addEventListener(`submit`,e=>{e.preventDefault();let t=new FormData(e.target);try{let e=E({saleId:t.get(`saleId`),type:t.get(`type`),reason:t.get(`reason`),restock:t.get(`restock`)===`on`});V(),z(`${e.type} processed for ${e.receiptNo}`),n()}catch(e){z(e.message,`error`)}})}})}function n(){let n=i(),r=n.refunds.reduce((e,t)=>e+t.amount,0),a=n.refunds.filter(e=>e.type===`Refund`).length,o=n.refunds.filter(e=>e.type===`Cancellation`).length;e.innerHTML=`
            <div class="space-y-5">
                <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                        <h1 class="text-2xl font-bold text-gray-800">Refunds & Cancellations</h1>
                        <p class="text-sm text-gray-500 mt-0.5">Process returns, void orders, and restore inventory.</p>
                    </div>
                    <button type="button" id="new-refund-btn" class="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 cursor-pointer">
                        + Process Refund / Cancel
                    </button>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div class="p-4 bg-white rounded-xl border border-gray-200">
                        <p class="text-xs font-medium text-gray-500">Total Refunded / Voided</p>
                        <p class="text-2xl font-bold text-red-600 mt-1">${l(r)}</p>
                    </div>
                    <div class="p-4 bg-white rounded-xl border border-gray-200">
                        <p class="text-xs font-medium text-gray-500">Customer Refunds</p>
                        <p class="text-2xl font-bold text-gray-900 mt-1">${a}</p>
                    </div>
                    <div class="p-4 bg-white rounded-xl border border-gray-200">
                        <p class="text-xs font-medium text-gray-500">Order Cancellations</p>
                        <p class="text-2xl font-bold text-gray-900 mt-1">${o}</p>
                    </div>
                </div>

                <div class="bg-white rounded-xl border border-gray-200 overflow-hidden">
                    <div class="overflow-x-auto">
                        <table class="w-full text-sm text-left">
                            <thead class="bg-gray-50 text-xs uppercase text-gray-500 border-b border-gray-200">
                                <tr>
                                    <th class="px-5 py-3 font-semibold">Receipt #</th>
                                    <th class="px-5 py-3 font-semibold">Date</th>
                                    <th class="px-5 py-3 font-semibold">Type</th>
                                    <th class="px-5 py-3 font-semibold">Reason</th>
                                    <th class="px-5 py-3 font-semibold">Restocked</th>
                                    <th class="px-5 py-3 font-semibold text-right">Amount</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-gray-100">
                                ${n.refunds.length===0?`<tr><td colspan="6" class="px-5 py-8 text-center text-gray-500">No refunds or cancellations recorded.</td></tr>`:n.refunds.map(e=>`
                                            <tr class="hover:bg-gray-50">
                                                <td class="px-5 py-3 font-semibold text-gray-900">${R(e.receiptNo)}</td>
                                                <td class="px-5 py-3 text-xs text-gray-500">${u(e.createdAt)}</td>
                                                <td class="px-5 py-3">
                                                    <span class="px-2 py-0.5 text-xs font-medium rounded-full border ${e.type===`Refund`?`bg-amber-50 text-amber-800 border-amber-200`:`bg-red-50 text-red-700 border-red-200`}">${R(e.type)}</span>
                                                </td>
                                                <td class="px-5 py-3 text-gray-700">${R(e.reason)}</td>
                                                <td class="px-5 py-3 text-xs">${e.restocked?`<span class="text-emerald-700 font-medium">Yes</span>`:`<span class="text-gray-400">No</span>`}</td>
                                                <td class="px-5 py-3 text-right font-semibold text-red-600">-${l(e.amount)}</td>
                                            </tr>`).join(``)}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `,e.querySelector(`#new-refund-btn`)?.addEventListener(`click`,t)}n()}function ae(e){let t=`30d`;function n(e){let n=new Date;return e.filter(e=>{if(e.status!==`Completed`)return!1;if(t===`all`)return!0;if(t===`today`)return f(e.createdAt,n);let r=t===`7d`?7:30,i=new Date;return i.setDate(i.getDate()-r),new Date(e.createdAt)>=i})}function r(e){let n=[`ReceiptNo`,`Date`,`Customer`,`PaymentMethod`,`ItemsCount`,`Subtotal`,`Discount`,`Tax`,`Total`],r=e.map(e=>[e.receiptNo,e.createdAt,`"${String(e.customerName).replace(/"/g,`""`)}"`,e.paymentMethod,e.items.reduce((e,t)=>e+t.qty,0),e.subtotal.toFixed(2),e.discountAmount.toFixed(2),e.taxAmount.toFixed(2),e.total.toFixed(2)]),i=[n.join(`,`),...r.map(e=>e.join(`,`))].join(`
`),a=new Blob([i],{type:`text/csv;charset=utf-8;`}),o=URL.createObjectURL(a),s=document.createElement(`a`);s.href=o,s.download=`sales-report-${t}.csv`,s.click(),URL.revokeObjectURL(o),z(`Sales report exported to CSV`)}function a(){let o=i(),s=n(o.sales),c=s.reduce((e,t)=>e+t.total,0),u=s.reduce((e,t)=>e+t.items.reduce((e,t)=>e+t.qty,0),0),d=s.length?c/s.length:0,f=0,m={},h={},g={Cash:0,Card:0,QR:0};for(let e of s){g[e.paymentMethod]=(g[e.paymentMethod]||0)+e.total;for(let t of e.items){let e=o.products.find(e=>e.id===t.productId),n=(t.cost??e?.cost??0)*t.qty;f+=n,m[t.name]||(m[t.name]={name:t.name,sku:t.sku,qty:0,revenue:0}),m[t.name].qty+=t.qty,m[t.name].revenue+=t.price*t.qty;let r=e?p(e.categoryId):`Other`;h[r]=(h[r]||0)+t.price*t.qty}}let _=Math.max(0,s.reduce((e,t)=>e+(t.subtotal-t.discountAmount),0)-f),v=Object.values(m).sort((e,t)=>t.revenue-e.revenue).slice(0,6),y=Object.entries(h).sort((e,t)=>t[1]-e[1]),b=Math.max(1,...y.map(([,e])=>e));e.innerHTML=`
            <div class="space-y-6">
                <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                        <h1 class="text-2xl font-bold text-gray-800">Reports</h1>
                        <p class="text-sm text-gray-500 mt-0.5">Revenue, profit, payment methods, and top clothing items.</p>
                    </div>
                    <div class="flex flex-wrap items-center gap-2">
                        <div class="inline-flex bg-white border border-gray-200 rounded-lg p-1">
                            ${[[`today`,`Today`],[`7d`,`7 Days`],[`30d`,`30 Days`],[`all`,`All Time`]].map(([e,n])=>`
                                <button type="button" data-range="${e}" class="rep-range px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${t===e?`bg-blue-800 text-white`:`text-gray-600 hover:text-gray-900`}">${n}</button>`).join(``)}
                        </div>
                        <button type="button" id="export-csv-btn" class="px-3.5 py-2 text-xs font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">
                            Export CSV
                        </button>
                    </div>
                </div>

                <!-- KPIs -->
                <div class="grid grid-cols-2 lg:grid-cols-5 gap-4">
                    <div class="p-4 bg-white rounded-xl border border-gray-200">
                        <p class="text-xs text-gray-500">Net Revenue</p>
                        <p class="text-xl font-bold text-gray-900 mt-1">${l(c)}</p>
                    </div>
                    <div class="p-4 bg-white rounded-xl border border-gray-200">
                        <p class="text-xs text-gray-500">Est. Gross Profit</p>
                        <p class="text-xl font-bold text-emerald-700 mt-1">${l(_)}</p>
                    </div>
                    <div class="p-4 bg-white rounded-xl border border-gray-200">
                        <p class="text-xs text-gray-500">Completed Orders</p>
                        <p class="text-xl font-bold text-gray-900 mt-1">${s.length}</p>
                    </div>
                    <div class="p-4 bg-white rounded-xl border border-gray-200">
                        <p class="text-xs text-gray-500">Items Sold</p>
                        <p class="text-xl font-bold text-gray-900 mt-1">${u}</p>
                    </div>
                    <div class="p-4 bg-white rounded-xl border border-gray-200">
                        <p class="text-xs text-gray-500">Avg. Order Value</p>
                        <p class="text-xl font-bold text-blue-800 mt-1">${l(d)}</p>
                    </div>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <!-- Payment Breakdown -->
                    <div class="p-5 bg-white rounded-xl border border-gray-200 space-y-4">
                        <h2 class="text-base font-semibold text-gray-800">Sales by Payment Method</h2>
                        <div class="space-y-3">
                            ${Object.entries(g).map(([e,t])=>{let n=c>0?Math.round(t/c*100):0;return`
                                    <div>
                                        <div class="flex justify-between text-xs font-medium mb-1">
                                            <span class="text-gray-700">${R(e)} (${n}%)</span>
                                            <span class="text-gray-900 font-semibold">${l(t)}</span>
                                        </div>
                                        <div class="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                                            <div class="h-full bg-blue-800 rounded-full" style="width: ${n}%"></div>
                                        </div>
                                    </div>`}).join(``)}
                        </div>
                    </div>

                    <!-- Category Breakdown -->
                    <div class="p-5 bg-white rounded-xl border border-gray-200 space-y-4">
                        <h2 class="text-base font-semibold text-gray-800">Sales by Category</h2>
                        <div class="space-y-3">
                            ${y.length===0?`<p class="text-sm text-gray-500 py-4">No sales data for this period.</p>`:y.map(([e,t])=>{let n=Math.round(t/b*100);return`
                                        <div>
                                            <div class="flex justify-between text-xs font-medium mb-1">
                                                <span class="text-gray-700">${R(e)}</span>
                                                <span class="text-gray-900 font-semibold">${l(t)}</span>
                                            </div>
                                            <div class="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                                                <div class="h-full bg-emerald-600 rounded-full" style="width: ${n}%"></div>
                                            </div>
                                        </div>`}).join(``)}
                        </div>
                    </div>
                </div>

                <!-- Top Products -->
                <div class="bg-white rounded-xl border border-gray-200 overflow-hidden">
                    <div class="px-5 py-4 border-b border-gray-200">
                        <h2 class="text-base font-semibold text-gray-800">Top Selling Products</h2>
                    </div>
                    <div class="overflow-x-auto">
                        <table class="w-full text-sm text-left">
                            <thead class="bg-gray-50 text-xs uppercase text-gray-500 border-b border-gray-200">
                                <tr>
                                    <th class="px-5 py-3 font-semibold">Product</th>
                                    <th class="px-5 py-3 font-semibold">SKU</th>
                                    <th class="px-5 py-3 font-semibold">Units Sold</th>
                                    <th class="px-5 py-3 font-semibold text-right">Gross Sales</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-gray-100">
                                ${v.length===0?`<tr><td colspan="4" class="px-5 py-8 text-center text-gray-500">No items sold in this period.</td></tr>`:v.map(e=>`
                                            <tr class="hover:bg-gray-50">
                                                <td class="px-5 py-3 font-semibold text-gray-900">${R(e.name)}</td>
                                                <td class="px-5 py-3 font-mono text-xs text-gray-500">${R(e.sku)}</td>
                                                <td class="px-5 py-3 text-gray-700">${e.qty}</td>
                                                <td class="px-5 py-3 text-right font-semibold text-gray-900">${l(e.revenue)}</td>
                                            </tr>`).join(``)}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `,e.querySelectorAll(`.rep-range`).forEach(e=>{e.addEventListener(`click`,()=>{t=e.dataset.range,a()})}),e.querySelector(`#export-csv-btn`)?.addEventListener(`click`,()=>r(s))}a()}function oe(e){function t(){let{settings:n}=i();e.innerHTML=`
            <div class="space-y-6 max-w-4xl">
                <div>
                    <h1 class="text-2xl font-bold text-gray-800">Settings</h1>
                    <p class="text-sm text-gray-500 mt-0.5">Configure store details, tax rules, receipts, and local data.</p>
                </div>

                <form id="settings-form" class="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
                    <div>
                        <h2 class="text-base font-semibold text-gray-800 mb-3">Store Information</h2>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label class="block text-xs font-medium text-gray-700 mb-1">Shop Name *</label>
                                <input type="text" name="shopName" required value="${R(n.shopName)}"
                                    class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                            </div>
                            <div>
                                <label class="block text-xs font-medium text-gray-700 mb-1">Phone</label>
                                <input type="text" name="phone" value="${R(n.phone)}"
                                    class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                            </div>
                            <div>
                                <label class="block text-xs font-medium text-gray-700 mb-1">Address</label>
                                <input type="text" name="address" value="${R(n.address)}"
                                    class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                            </div>
                            <div>
                                <label class="block text-xs font-medium text-gray-700 mb-1">Email</label>
                                <input type="email" name="email" value="${R(n.email)}"
                                    class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                            </div>
                        </div>
                    </div>

                    <div class="pt-5 border-t border-gray-200">
                        <h2 class="text-base font-semibold text-gray-800 mb-3">POS & Register Configuration</h2>
                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <div>
                                <label class="block text-xs font-medium text-gray-700 mb-1">Currency Symbol</label>
                                <input type="text" name="currency" maxlength="4" required value="${R(n.currency)}"
                                    class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                            </div>
                            <div>
                                <label class="block text-xs font-medium text-gray-700 mb-1">Tax Rate (%)</label>
                                <input type="number" name="taxRate" min="0" max="100" step="0.1" required value="${n.taxRate}"
                                    class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                            </div>
                            <div>
                                <label class="block text-xs font-medium text-gray-700 mb-1">Low Stock Threshold</label>
                                <input type="number" name="lowStockThreshold" min="0" step="1" required value="${n.lowStockThreshold}"
                                    class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                            </div>
                            <div>
                                <label class="block text-xs font-medium text-gray-700 mb-1">Register Name</label>
                                <input type="text" name="registerName" value="${R(n.registerName)}"
                                    class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                            </div>
                            <div>
                                <label class="block text-xs font-medium text-gray-700 mb-1">Active Cashier Name</label>
                                <input type="text" name="cashierName" value="${R(n.cashierName)}"
                                    class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">
                            </div>
                        </div>

                        <div class="mt-4">
                            <label class="block text-xs font-medium text-gray-700 mb-1">Receipt Footer Message</label>
                            <textarea name="receiptFooter" rows="2"
                                class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800">${R(n.receiptFooter)}</textarea>
                        </div>
                    </div>

                    <div class="flex justify-end pt-4 border-t border-gray-200">
                        <button type="submit" class="px-5 py-2 text-sm font-semibold text-white bg-blue-800 rounded-lg hover:bg-blue-900 cursor-pointer">
                            Save Settings
                        </button>
                    </div>
                </form>

                <!-- Data Management -->
                <div class="bg-white rounded-xl border border-gray-200 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h2 class="text-base font-semibold text-gray-800">Data Management</h2>
                        <p class="text-xs text-gray-500 mt-0.5">Export a JSON backup, restore a backup, or reset to demo seed data.</p>
                    </div>
                    <div class="flex flex-wrap gap-2">
                        <button type="button" id="backup-export-btn" class="px-3.5 py-2 text-xs font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">
                            Export JSON
                        </button>
                        <label class="px-3.5 py-2 text-xs font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">
                            Import JSON
                            <input type="file" id="backup-import-input" accept=".json,application/json" class="hidden">
                        </label>
                        <button type="button" id="reset-demo-btn" class="px-3.5 py-2 text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 cursor-pointer">
                            Reset Demo Data
                        </button>
                    </div>
                </div>
            </div>
        `,e.querySelector(`#settings-form`)?.addEventListener(`submit`,e=>{e.preventDefault();let n=new FormData(e.target);D({shopName:n.get(`shopName`),phone:n.get(`phone`),address:n.get(`address`),email:n.get(`email`),currency:n.get(`currency`),taxRate:n.get(`taxRate`),lowStockThreshold:n.get(`lowStockThreshold`),registerName:n.get(`registerName`),cashierName:n.get(`cashierName`),receiptFooter:n.get(`receiptFooter`)}),z(`Settings saved`),t()}),e.querySelector(`#backup-export-btn`)?.addEventListener(`click`,()=>{let e=JSON.stringify(i(),null,2),t=new Blob([e],{type:`application/json`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=`clothing-pos-backup-${new Date().toISOString().slice(0,10)}.json`,r.click(),URL.revokeObjectURL(n),z(`Backup JSON exported`)}),e.querySelector(`#backup-import-input`)?.addEventListener(`change`,e=>{let n=e.target.files?.[0];if(!n)return;let r=new FileReader;r.onload=()=>{try{s(JSON.parse(String(r.result))),z(`Backup restored successfully`),t()}catch(e){z(e.message||`Invalid JSON file`,`error`)}},r.readAsText(n)}),e.querySelector(`#reset-demo-btn`)?.addEventListener(`click`,()=>{confirm(`Reset all products, sales, customers, and settings back to initial demo data?`)&&(o(),z(`Demo data restored`),t())})}t()}var se={dashboard:U,pos:Q,products:$,categories:ee,inventory:te,customers:ne,sales:re,refunds:ie,reports:ae,settings:oe};function ce(){let e=document.querySelectorAll(`.nav-link`),t=document.getElementById(`page-title`),n=document.getElementById(`quick-pos-btn`),r=document.getElementById(`main-content`),i=[`bg-blue-800`,`text-white`],a=[`text-gray-600`,`hover:bg-gray-100`,`hover:text-gray-900`];function o(n){let s=se[n];if(!s||!r)return;let c=document.querySelector(`.nav-link[data-page="${n}"]`);c&&(e.forEach(e=>{e.classList.remove(...i),e.classList.add(...a)}),c.classList.remove(...a),c.classList.add(...i),t&&c.dataset.title&&(t.textContent=c.dataset.title)),r.scrollTop=0,s(r,{navigateTo:o})}e.forEach(e=>{e.addEventListener(`click`,t=>{t.preventDefault(),e.dataset.page&&o(e.dataset.page)})}),n?.addEventListener(`click`,()=>{o(`pos`)}),P(),L(),O(),o(`dashboard`)}document.addEventListener(`DOMContentLoaded`,()=>{ce()});