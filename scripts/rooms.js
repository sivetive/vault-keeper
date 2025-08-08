const VaultElements = {
    EMPTY_ROOM: {
        name: 'Empty room',
        type: 'r-empty',
        class: 'vault-room',
        desc: 'Such emptiness!',
        width: 1,
        height: 1,
        text:
        "╔═══════════════╗\n" +
        "║               ║\n" +
        "║               ║\n" +
        "║               ║\n" +
        "╚═══════════════╝",
    },
    GATE_ROOM: {
        name: 'Vault gate',
        type: 'r-gate',
        class: 'vault-room',
        desc: 'No Erebor was built in a day. Better start mining!',
        width: 1,
        height: 1,
        text:
        "╔═══════════════╗\n" +
        "╚══╗            ║\n" +
        "   #            ║\n" +
        "   #     <span class='vault-bg'>[][]</span>   ║\n" +
        "'\"'╚════════════╝",
        altText:
        "╔═════ <b>Gate</b> ════╗\n" +
        "╚══╗            ║\n" +
        "   #            ║\n" +
        "   #     <span class='vault-bg'>[][]</span>   ║\n" +
        "'\"'╚════════════╝"
    },
    SMALL_WORKSHOP: {
        name: 'Small workshop',
        type: 'r-workshop',
        class: 'vault-room',
        desc: 'Some place for your tinkering and rock sharpening.',
        width: 1,
        height: 1,
        cost: { rocks: 25 },
        text:
        "╔═══════════════╗\n" +
        "║       | |     ║\n" +
        "║  ¡    /_\\  ¡  ║\n" +
        "║  <π> //x\\\\    ║\n" +
        "╚═══════════════╝",
        altText:
        "╔ <b>SmallWorkshop</b> ╗\n" +
        "║       | |     ║\n" +
        "║       /_\\     ║\n" +
        "║  <π> //x\\\\    ║\n" +
        "╚═══════════════╝"
    },
    STAIRCASE_TOP: {
        name: 'Staircase',
        type: 'r-staircase',
        class: 'vault-room',
        desc: 'Watch your step!',
        width: 1,
        height: 1,
        cost: { rocks: 100, stones: 10 },
        text:
        "╔═══════════════╗\n" +
        "║               ║\n" +
        "║  ¡         ¡  ║\n" +
        "║               ║\n" +
        "╚═══════════════╝",
    },
    STAIRCASE_RIGHT: {
        name: 'Staircase',
        type: 'r-staircase',
        class: 'vault-room',
        desc: 'Watch your step!',
        width: 1,
        height: 1,
        cost: { rocks: 100, stones: 10 },
        text:
        "╔════╤══════════╗\n" +
        "║    ╘═╕        ║\n" +
        "║  ¡   ╘═╕   ¡  ║\n" +
        "║        ╘═╕    ║\n" +
        "╚══════════╧════╝",
    },
    STAIRCASE_LEFT: {
        name: 'Staircase',
        type: 'r-staircase',
        class: 'vault-room',
        desc: 'Watch your step!',
        width: 1,
        height: 1,
        cost: { rocks: 100, stones: 10 },
        text:
        "╔══════════╤════╗\n" +
        "║        ╒═╛    ║\n" +
        "║  ¡   ╒═╛   ¡  ║\n" +
        "║    ╒═╛        ║\n" +
        "╚════╧══════════╝",
    },
    BTN_START_DIGGING: {
        name: 'Start digging button',
        type: 'btn-start',
        class: 'vault-btn',
        desc: 'Ya think who\'s gonna build all this lot?',
        width: 1,
        height: 1,
        text: "<button type='button'>Start digging!</button>"
    },
    BTN_TEMPLATE: {
        name: '',
        propertyName: '',
        type: 'btn-',
        class: 'vault-btn',
        desc: '',
        width: 1,
        height: 1,
        text: "",
    },
}


/*
    The reason this gotta be this way is because
    while saving/loading to localstorage, you cannot save
    methods. So to work around this there's this lil guy
    that's just a key-pair "map" for assigning click events to correct
    vault grid elements.
*/
const VaultElementsClickEvents = {
    'btn-start': UpgradeManager.unlock_0,
    'btn-buildWorkshop': UpgradeManager.buildWorkshop,
    'btn-buildFirstStaircase': UpgradeManager.buildFirstStaircase
}