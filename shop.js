
const player = {
    cash: 100,
    inventory: []
};

const shop = {
    inventory: [
        { name: 'Sword', price: 20 },
        { name: 'Shield', price: 15 },
        { name: 'Potion', price: 5 }
    ]
};

function updateUI() {
    const playerCash = document.getElementById('player-cash');
    const playerInventory = document.getElementById('player-inventory');
    const shopInventory = document.getElementById('shop-inventory');

    playerCash.textContent = player.cash;

    playerInventory.innerHTML = '';
    player.inventory.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.name} - $${item.price}`;
        const sellButton = document.createElement('button');
        sellButton.textContent = 'Sell';
        sellButton.addEventListener('click', () => sellItem(item));
        li.appendChild(sellButton);
        playerInventory.appendChild(li);
    });

    shopInventory.innerHTML = '';
    shop.inventory.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.name} - $${item.price}`;
        const buyButton = document.createElement('button');
        buyButton.textContent = 'Buy';
        buyButton.addEventListener('click', () => buyItem(item));
        li.appendChild(buyButton);
        shopInventory.appendChild(li);
    });
}

function buyItem(item) {
    if (player.cash >= item.price) {
        player.cash -= item.price;
        player.inventory.push(item);
        shop.inventory = shop.inventory.filter(i => i !== item);
        updateUI();
    } else {
        alert('Not enough cash!');
    }
}

function sellItem(item) {
    player.cash += item.price;
    shop.inventory.push(item);
    player.inventory = player.inventory.filter(i => i !== item);
    updateUI();
}

updateUI();
