const SaveManager = {
    save: function() {
        const dataToSave = {
            Vault,              // track whats built
        };
        localStorage.setItem('vaultkeeper-save', JSON.stringify(dataToSave));
    },

    load: function() {
        const save = JSON.parse(localStorage.getItem('vaultkeeper-save'));
        if(save) {
            Vault = {...save.Vault};
        }
    }
}