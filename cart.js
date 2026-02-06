function getCart(){return JSON.parse(localStorage.getItem("cart"))||[]}
function saveCart(c){localStorage.setItem("cart",JSON.stringify(c))}

function updateCartCount(){
    const el=document.getElementById("cart-count");
    if(el)el.textContent=getCart().reduce((s,i)=>s+i.quantity,0)
}

function showToast(t){
    const e=document.getElementById("toast");
    if(!e)return;
    e.textContent=t;
    e.classList.add("show");
    setTimeout(()=>e.classList.remove("show"),2000)
}

function addToCart(n,p,i){
    let c=getCart();
    let it=c.find(x=>x.name===n);
    it?it.quantity++:c.push({name:n,price:p,image:i,quantity:1});
    saveCart(c);updateCartCount();showToast("🌸 Добавлено в корзину")
}

function renderCart(){
    const box=document.getElementById("cart-items");
    if(!box)return;
    let c=getCart();box.innerHTML="";
    if(!c.length){box.innerHTML="<p>Корзина пуста 🌸</p>";return}
    let total=0;
    c.forEach((i,idx)=>{
        total+=i.price*i.quantity;
        box.innerHTML+=`
        <div class="cart-item">
            <img src="${i.image}">
            <h3>${i.name}</h3>
            <p>${i.price} ₽</p>
            <div class="cart-controls">
                <button onclick="changeQty(${idx},-1)">−</button>
                <span>${i.quantity}</span>
                <button onclick="changeQty(${idx},1)">+</button>
            </div>
            <button class="remove-btn" onclick="removeItem(${idx})">Удалить</button>
        </div>`
    })
    const d=document.getElementById("delivery");
    let del=d&&d.value==="courier"?300:0;
    box.innerHTML+=`<div class="cart-total"><h2>Итого: ${total+del} ₽</h2></div>`
}

function changeQty(i,d){
    let c=getCart();
    c[i].quantity=Math.max(1,c[i].quantity+d);
    saveCart(c);renderCart();updateCartCount()
}

function removeItem(i){
    let c=getCart();
    c.splice(i,1);
    saveCart(c);renderCart();updateCartCount()
}

function validateForm() {
    let valid = true;
    const formGroups = document.querySelectorAll(".form-group");

    formGroups.forEach(group => {
        const input = group.querySelector("input, select");
        group.classList.remove("show-tooltip");
        input.classList.remove("error");
        const tooltip = group.querySelector(".tooltip");
        if (tooltip) tooltip.remove();

        if (!input.value.trim()) {
            valid = false;
            input.classList.add("error");
            const msg = document.createElement("div");
            msg.className = "tooltip";
            msg.textContent = "Поле обязательно";
            group.appendChild(msg);
            group.classList.add("show-tooltip");
        }
    });

    return valid;
}

const f=document.getElementById("order-form");
if(f){
    f.addEventListener("submit",e=>{
        e.preventDefault();
        if(!validateForm())return;
        localStorage.removeItem("cart");
        renderCart();updateCartCount();
        showToast("✅ Заказ оформлен!");
        document.getElementById("order-message").textContent="Спасибо за заказ 🌸";
        f.reset()
    })
}

const t=document.getElementById("theme-toggle");
if(localStorage.getItem("theme")==="light")document.body.classList.add("light");
if(t)t.onclick=()=>{
    document.body.classList.toggle("light");
    localStorage.setItem("theme",document.body.classList.contains("light")?"light":"dark")
}

window.addEventListener("scroll",()=>{
    document.querySelectorAll(".parallax").forEach(e=>{
        e.style.transform=`translateY(${window.scrollY*0.15}px)`
    })
})

updateCartCount();renderCart();
