const tooltip = document.querySelectorAll(".has-tooltip"); 

tooltip.forEach(link => {

    let tooltipElement = document.createElement('div');
    tooltipElement.className = "tooltip";
    tooltipElement.textContent = link.getAttribute("title");

    tooltipElement.style.display = 'none';

    document.body.appendChild(tooltipElement);

    link.addEventListener("click", function(event) {
        event.preventDefault();

        document.querySelectorAll(".tooltip").forEach(element => {
            element.style.display = 'none';
        })

        const linkRect = link.getBoundingClientRect();

        tooltipElement.style.position = 'absolute';
        tooltipElement.style.top = `${linkRect.bottom + window.scrollY}px`;
        tooltipElement.style.left = `${linkRect.left + window.scrollX}px`;

        if(tooltipElement.style.display === 'none' || tooltipElement.classList.contains("tooltip_active")) {
            tooltipElement.classList.toggle("tooltip_active");
            tooltipElement.style.display = (tooltipElement.classList.contains("tooltip_active") ? 'block': 'none');
        } else {
            tooltipElement.classList.add("tooltip_active");
            tooltipElement.display = 'block';
        }
    });

    const handleOutsideClick = (e) => {
        if (!tooltipElement.contains(e.target) && !link.contains(e.target)) {
            tooltipElement.classList.remove("tooltip_active");
            tooltipElement.style.display = 'none';
            document.removeEventListener('click', handleOutsideClick);
        }
    };

    document.addEventListener('click', handleOutsideClick);
});

