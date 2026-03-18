const myItemList = document.getElementById('groceryList');
const item = document.getElementById('itemInput');
const totalItems = document.getElementById('totalItems');
const itemQuantity = document.getElementById('quantityInput');
let i = 0;
function addItem(){
    
    if (item.value == '') {
        alert("Please Enter an item...");
    } else {
        const newItem = document.createElement('li');
        newItem.innerHTML = `
        <div class = "listbox">
            <div>
            <input type="checkbox">
            <span>${item.value}</span>
            </div>
            <div>
                <h5>${itemQuantity.value}</h5>
            </div>
        </div>
    `;
    i++;
    totalItems.textContent = `(${i})`;
    myItemList.append(newItem);
    item.value = "";
    itemQuantity.value = 1;
    item.autofocus = true;

    }
}

document.addEventListener('keypress' , function(event){
    if(event.key === 'Enter'){
        addItem();
    }
})

function clearAll(){
    myItemList.innerHTML = '';
    totalItems.textContent = 0;
    item.autofocus = true;
}

