// Applique les événements swipe à un élément <li>
function appliquerSwipe(item) {

    // Swipe DROITE = barrer le texte (toggle)
    $(item).on('swiperight', function() {
        if (this.classList.contains("termine")) {
            this.classList.remove("termine");
        } else {
            this.classList.add("termine");
        }
    });

    // Swipe GAUCHE = déplacer vers la liste "Terminées"
    $(item).on('swipeleft', function() {
        const taskListTermine = document.getElementById('taskListTermine');
        const self = this;
        $(self).hide('slow', function() {
            $(self).show(0);
            taskListTermine.appendChild(self);
            $(taskListTermine).listview('refresh');
        });
    });
}

// Au chargement, appliquer le swipe aux tâches statiques existantes
$(document).ready(function() {
    $('#taskList li').each(function() {
        appliquerSwipe(this);
    });
});

function ajouterTache() {
    const task = document.getElementById('task');
   
    if (task.value) {
        const taskList = document.getElementById('taskList');
        const newItem = document.createElement('li');
        newItem.innerHTML = task.value;

        appliquerSwipe(newItem);

        taskList.appendChild(newItem);
        $(taskList).listview('refresh'); 
        task.select();
    }  
}

function reinitialiser() {
    const task = document.getElementById('task');
    const taskList = document.getElementById('taskList');

    taskList.innerHTML = '';
    task.value = '';
    task.focus();
}