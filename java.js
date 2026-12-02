let products=[]
let cart=[]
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