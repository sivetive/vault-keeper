let ResourceManager = {
    updateResources: function() {
        Vault.resources.forEach((r) => {
            r.count += r.amountPerUpdate;
            HTMLUtilities.updateText(r.htmlTextElement, `[${r.symbol}] ${r.name}s: ${Math.floor(r.count)}.`);
        })
    },

    unlockResource: function(resource = Resources.BASE_RESOURCE) {
        if(Vault.resources.length === 0) {
            HTMLUtilities.toggleVisibilityByID(GameID.INV_LABEL);
        }
        Vault.resources.push(resource);
    },

    gainResource: function(resource, count) {
        const index = Vault.resources.indexOf(Vault.resources.find((x) => x.name === resource.name));
        Vault.resources[index].count += count;
    },

    loseResource: function(resource, count) {
        const index = Vault.resources.indexOf(Vault.resources.find((x) => x.name === resource.name));
        Vault.resources[index].count -= count;
    },

    getResource: function(resource) {
        return Vault.resources.find((r) => r.name === resource.name);
    },

    setResourceProductionRate: function(resource, rate) {
        const index = Vault.resources.indexOf(Vault.resources.find((x) => x.name === resource.name));
        Vault.resources[index].amountPerUpdate = rate;
    }
}

const VaultManager = {

    createRoom: function(row, col, room = VaultElements.EMPTY_ROOM) {
        Vault.rooms.push(VaultUtilities.createRoom(row, col, room));
        drawVaultGrid();
    },

    createButton: function(row, col, text, type, width = 1, height = 1) {
        Vault.rooms.push(VaultUtilities.createButton(row, col, text, type, width, height));
        drawVaultGrid();
    },

    replaceByPosition: function(row, col, room = VaultElements.EMPTY_ROOM) {
        Vault.rooms = Vault.rooms.filter((r) => !(r.row === row && r.col === col));
        VaultManager.createRoom(row, col, room);
        drawVaultGrid();
    }
}

const UpgradeManager = {

    unlock_0: function() {
        // this lil bad boy replaces itself with another element,
        // in this example - empty room.
        VaultManager.replaceByPosition(1, 1, VaultElements.GATE_ROOM);
        ResourceManager.unlockResource(Resources.ROCK);
        UpgradeManager.unlockWorkshop(VaultElements.SMALL_WORKSHOP.cost);
    },

    unlockWorkshop: function(cost) {
        // first unlock - workshop
        VaultManager.createButton(1, 2, 
            `Build workshop\n[R: ${cost.rocks}]`, 
            'btn-buildWorkshop', 
            1, 1);
    },

    buildWorkshop: function() {
        // make some checks if you can actually build this
        VaultManager.replaceByPosition(1, 2, VaultElements.SMALL_WORKSHOP);
        ResourceManager.unlockResource(Resources.STONE);
        ResourceManager.setResourceProductionRate(Resources.ROCK, 1.5);
        UpgradeManager.unlockFirstStaircase();
    },

    unlockFirstStaircase: function() {
        VaultManager.createButton(1, 3,
            'Let\'s go deeper!\n[R: 100, S: 10]',
            'btn-buildFirstStaircase',
            1, 2 
        );
    },

    buildFirstStaircase: function() {
        // make some check if you can actually build this
        VaultManager.replaceByPosition(1, 3, VaultElements.STAIRCASE_TOP);
        VaultManager.createRoom(2, 3, VaultElements.STAIRCASE_RIGHT);
    }
    
}

const UpgradeFunctions = {

    buildWorkshop: function() {
        ResourceManager.loseResource(Resources.ROCK, VaultElements.SMALL_WORKSHOP.cost.rocks);
        VaultManager.replaceByPosition(1, 2, VaultElements.SMALL_WORKSHOP);
        ResourceManager.unlockResource(Resources.STONE);
    }
}