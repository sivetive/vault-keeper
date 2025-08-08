/*
    gt_<html element> - game text element
    ge_<element> - game element, such as time
    gc_<element> - game clokc
*/

const GT_VAULTGRID = document.getElementById('gt_vaultgrid');

function gc_secondInterval() {

    Vault.gametime += 1;
    ResourceManager.updateResources();
    HTMLUtilities.updateText(GameID.GAMETIME_CLOCK, `Game time: ${TimeUtilities.formatTime(Vault.gametime)}`);
}

function autosaveInterval() {
    SaveManager.save();
}

let Vault = {

    /* Resource management checks */
    rocksUnlocked: false,       
    stonesUnlocked: false,
    marblesUnlocked: false,
    pebblesUnlocked: false,

    /* Vault grid management */
    rooms: [],
    resources: [],
    eventListenerQueue: [],
    quartersUnlocked: false, quartersAmountToUnlock: {rocks: 25, stones: 0, marbles: 0, pebbles: 0},

    /* Time management */
    gametime: 0,
    autosaveLimit: 60,
    timeToAutosave: 60,
}


function drawVaultGrid() {
    GT_VAULTGRID.innerHTML = '';
    Vault.rooms.forEach((room, index) => {
        const elem = document.createElement('pre');
        elem.innerHTML = room.text;
        elem.classList.add(room.class);
        elem.style.gridRow = room.row;
        elem.style.gridColumn = room.col;
        elem.id = room.id;
        elem.title = room.name;
        GT_VAULTGRID.appendChild(elem);
        document.getElementById(elem.id).addEventListener('click', VaultElementsClickEvents[room.type]);
        console.log(VaultElementsClickEvents[room.type]);

        if(room.altText) {
            document.getElementById(room.id).addEventListener('mouseenter', () => {
                document.getElementById(room.id).innerHTML = room.altText;
            })
            document.getElementById(room.id).addEventListener('mouseleave', () => {
                document.getElementById(room.id).innerHTML = room.text;
            })
        }
        
    })   
     
}

/* Try to load data from previous save */
SaveManager.load();
if(Vault.rooms.length === 0) {
    VaultManager.createButton(1, 1, 'Start digging!', 'btn-start',
        UpgradeManager.unlock_0, 1, 1
    );
}
console.log(Vault.rooms);

drawVaultGrid();
window.setInterval(gc_secondInterval, 1000);
window.setInterval(autosaveInterval, 10 * 1000);

window.addEventListener('keypress', (e) => {
    if(e.key === 'z') ResourceManager.gainResource(Resources.ROCK, 100);
})