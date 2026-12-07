let products=[]
let cart=[]
let grandTotal =0;
document.getElementById("addProduct").addEventListener("click",function(){
    let name=document.getElementById("productName").value;
    if (name ===""){
        alert("Please enter a product name");
        return;
    }
    products.push({name:name,price:0});
    let option =new Option(name,name);
    document.getElementById("adminProducts").add(option);
    document.getElementById("productName").value ="";

});
document.getElementById("addPrice").addEventListener("click",function(){
    let index =document.getElementById("adminProducts").selectedIndex;
    let price =Number(document.getElementById("productPrice").value);
    if (index === -1 || price <=0 || !Number.isFinite(price)){
        alert("Please select a price and value price");
        return;
    }
    products[index].price =price;
    let dropdown = document.getElementById("checkoutProducts");
    dropdown.innerHTML ="";
    for (let i=0;i<products.length; i++){
        let option = new Option(
            products[i].name + "$" + products[i].price.toFixed(2), i
        );
        dropdown.add(option);
    }
    document.getElementById("productPrice").value ="";
});
let button =document.querySelectorAll("#keypad button");
for (let i=0; i< button.length;i++){
    button[i].addEventListener("click", function(){
     document.getElementById("units").value = button[i].textContent;
    });
}
document.getElementById("addToCart").addEventListener("click", function(){
    let index =document.getElementById("checkoutProducts").value;
    let units = Number(document.getElementById("units").value);
    let product = products[index];
    if (! product || product.price <= 0){
        alert("please select a product with a valid price");
        return;
    }
    if(!Number.isInteger(units) || units<1 ||units> 9){
        alert ("Please enter number between 1 and 9 units");
        return;
    }
    let total = product.price * units;
    grandTotal += total;
    console.log(grandTotal);
    cart.push ({
        name: product.name,
        price: product.price,
        units: units,
        total: total
    });
});
document.getElementById("pay").addEventListener("click", function(){
     let date = new Date();
     document.getElementById("receiptContent").innerText = date.toLocaleString() +"\n\n";
     for (let i =0; i <cart.length; i++){
        document.getElementById("receiptContent").innerText += cart[i].name + "$" + cart [i].price.toFixed(2) +"x" +cart[i].units + "=$"
        + cart[i].total.toFixed(2) + "\n";
     }
     let tax =grandTotal * 0.05;
     let finalTotal = grandTotal +tax;
     document.getElementById("receiptContent").innerText += "\nSubTotal:$" + grandTotal.toFixed(2) + "\nTax (5%):$" +tax.toFixed(2) + ":\nGrand Total:$" + finalTotal.toFixed(2);
     document.getElementById("pay").disabled =true;
    });

document.getElementById("newTransaction").addEventListener("click", function(){
    grandTotal =0;
    cart =[];
    document.getElementById("receiptContent").innerText ="";
    document.getElementById("units").value=1;
    document.getElementById("pay").disabled =false;
});