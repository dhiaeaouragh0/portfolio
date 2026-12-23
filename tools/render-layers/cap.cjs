const {chromium}=require('/home/dhiae/gifts/node_modules/playwright');
// The real webdz interface, fed only with invented numbers and the demo store's public products.
(async()=>{
const prods=(await (await fetch('https://saas.dhiae.space/api/products?store=bella-maison&limit=20')).json());const P=(prods.products||prods).map(p=>({id:p._id,name:p.name,price:p.price||p.variants[0].price,image:(p.images?.length?p.images:p.variants[0].images)[0]}));
const top=[4,10,8,3,0].map((i,k)=>({productId:P[i].id,name:P[i].name,image:P[i].image,quantitySold:[64,51,47,39,33][k],revenue:P[i].price*[64,51,47,39,33][k]}));
const trend=[...Array(30)].map((_,i)=>{const d=new Date(Date.UTC(2026,10,23+i));return{_id:d.toISOString().slice(5,10),orders:9,revenue:Math.round((24000+i*1150+9000*Math.sin(i*.9)+5200*Math.sin(i*2.3))/100)*100}});
const month=trend.reduce((a,t)=>a+t.revenue,0);
const sum={totalOrders:412,pendingOrders:7,deliveredOrders:338,cancelledOrders:29,todayOrders:12,cancellationRate:7.0,totalRevenue:2186400,monthlyRevenue:month,lastMonthRevenue:month*.85,revenueGrowthPct:17.6,monthlyOrders:186,lastMonthOrders:161,ordersGrowthPct:15.5,salesTrend:trend,trendRange:'30d',
revenueByStatus:[['pending',37800],['confirmed',96500],['shipped',148200],['delivered',1792000],['cancelled',111900]].map(([_id,total])=>({_id,total})),ordersByDelivery:[],
geographic:[['Alger',142,6],['Blida',58,7],['Oran',47,8]].map(([wilaya,orders,c])=>({wilaya,orders,revenue:orders*5300,cancellationRate:c,avgOrderValue:5300})),
bestSellingProducts:top,bestSellingVariants:[],topRevenueProducts:top,lowStockVariants:[],outOfStockVariants:[],
actionRequired:[{type:'pendingOrders',severity:'critical',label:'commande(s) en attente',count:7},{type:'pendingOver24h',severity:'warning',label:'commande(s) en attente depuis plus de 24h',count:2},{type:'outOfStock',severity:'critical',label:'produit(s) en rupture de stock',count:1},{type:'lowStock',severity:'warning',label:'produit(s) à réapprovisionner bientôt',count:3}]};
const b=await chromium.launch();try{const c=await b.newContext({viewport:{width:1395,height:900},deviceScaleFactor:1.5,locale:'fr-FR',colorScheme:'light'});
await c.addInitScript(()=>{localStorage.setItem('token','demo');localStorage.setItem('theme','light');localStorage.setItem('user',JSON.stringify({email:'demo@exemple.dz',role:'admin'}))});
const p=await c.newPage();await p.route('https://saas.dhiae.space/api/**',r=>r.fulfill({json:r.request().url().includes('summary')?sum:{orders:[],totalOrders:7},headers:{'access-control-allow-origin':'*','access-control-allow-headers':'*'}}));
await p.goto('http://127.0.0.1:4002/',{timeout:15000});await p.waitForTimeout(2800);await p.screenshot({path:'dash.png'});
const q=await b.newPage({viewport:{width:1240,height:800},deviceScaleFactor:1.5,locale:'fr-FR'});await q.goto('https://riha.dhiae.space/',{timeout:20000});await q.waitForTimeout(2500);await q.screenshot({path:'riha.png'});
}finally{await b.close()}})()
