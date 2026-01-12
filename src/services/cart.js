//quais ações meu carrinho pode fazer?

//CASOS DE USO
// -> adicionar item
async function addItem(userCart, item) {
    userCart.push(item);
}

// -> calcular o total
async function calculateTotal(userCart) {
    const result = userCart.reduce((total, item) => total + item.subtotal(), 0);
    console.log("\nShopee Cart total is:");
    console.log("R$ " + result);
}

// -> deletar item
async function deleteItem(userCart, name) {
    const index = userCart.findIndex((item) => item.name === name);

    if(index !== -1) {
        userCart.splice(index, 1)
    }
    // userCart.filter(item => item.name != name);
}

// -> remover um item - diminui um item
async function removeItem(userCart, item) {

    // encontrar o índice do item
    const indexFound = userCart.findIndex((p) => p.name === item.name);

    // caso não encontre o item
    if (indexFound === -1) {
        console.log("Item não encontrado");
        return;
    }

    // se tiver mais que 1 tem, subtrai um item
    if (userCart[indexFound].quantity > 1) {
        userCart[indexFound].quantity -= 1;
        return;
    } 

    // se tiver apenas um item, deleta ele do carrinho
    if (userCart[indexFound].quantity === 1) {
        userCart.splice(indexFound, 1);
    }


    // const deleteIndex = index - 1;

    // if (index >= 1 && index <= userCart.length) {
    //     userCart.splice(deleteIndex, 1);
    // }
}

async function displayCart(userCart) {
    console.log("\nShopee cart list:");
    userCart.forEach((item, index) => {
        console.log(`${index + 1}. ${item.name} - R$ ${item.price} | ${
            item.quantity
        }x | Subtotal = ${item.subtotal()}`);
    });
}

export {
    addItem,
    calculateTotal,
    deleteItem,
    removeItem,
    displayCart
}