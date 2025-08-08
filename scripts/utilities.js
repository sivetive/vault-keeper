const TimeUtilities = {

    formatTime(seconds) {
        const padding = n => n < 10 ? `0${n}` : `${n}`;
        const h = padding(Math.floor(seconds / 3600));
        const m = padding(Math.floor(seconds % 3600 / 60));
        const s = padding(Math.floor(seconds % 60));
        return `${h}:${m}:${s}`;
    }
}

const VaultUtilities = {

    createRoom: function(row, col, room = VaultElements.EMPTY_ROOM) {
        return {
            ...room,
            row: row,
            col: col,
            id: `${row}-${col}`,
        }
    },
    replaceByType: function(oldType, room = VaultElements.EMPTY_ROOM) {
        let oldElem = Vault.rooms.find((r) => r.type === oldType);
        Vault.rooms.push(VaultUtilities.createRoom(oldElem.row, oldElem.col, room));
        Vault.rooms = Vault.rooms.filter((r) => r.type !== oldType);
        console.log(oldElem.row, oldElem.col);
        console.log(Vault.rooms);
        drawVaultGrid();
    },

    createButton: function(row, col, text, type, width = 1, height = 1) {
        return {
            ...VaultElements.BTN_TEMPLATE,
            text: `<button type='button'>${text}</button>`,
            row,
            col,
            width,
            height,
            type: type,
            id: `${row}-${col}`,
        }
    },
}

const ModalUtilities = {

    showModal: function(roomData = VaultElements.EMPTY_ROOM) {

    },

    closeModal: function() {
        
    }
}

const HTMLUtilities = {

    toggleVisibilityByID: function(id) {
        document.getElementById(id).toggleAttribute('hidden');
    },

    updateText: function(targetId, text) {
        document.getElementById(targetId).innerHTML = text;
    }
}