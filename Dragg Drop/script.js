let drags = document.querySelectorAll('.drag');
let drops = document.querySelectorAll('.drop');

drags.forEach(function(drag) {
    drag.addEventListener('dragstart', function(event) {
        event.dataTransfer.setData('text/plain', this.id);
    });
});

drops.forEach(function(drop) {

    drop.addEventListener('dragenter', function(event) {
        event.preventDefault();
    });

    drop.addEventListener('dragover', function(event) {
        event.preventDefault();
    });

    drop.addEventListener('drop', function(event) {
        event.preventDefault();
        let data = event.dataTransfer.getData('text/plain');
        let draggedElement = document.getElementById(data);
        let num = parseInt(draggedElement.id.replace("drag", ""));
        if (this.id === "drop1" && num >= 1 && num <= 3)
        this.appendChild(draggedElement);
            else if (this.id === "drop1" && num >= 1 && num <= 3)
        this.appendChild(draggedElement);
            else if (this.id === "drop2" && num >= 4 && num <= 6)
        this.appendChild(draggedElement);
            else if (this.id === "drop3" && num >= 7 && num <= 9)
        this.appendChild(draggedElement);
            else if (this.id === "drop4" && num >= 10 && num <= 12)
        this.appendChild(draggedElement);
            else alert("You can not drop this element here.");
    });

});