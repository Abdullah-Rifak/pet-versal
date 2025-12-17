const services = [
    {
        image_url: "../../assets/dental.png",
        name: "Dental Services"
    },
    {
        image_url: "../../assets/grooming.png",
        name: "Pet grooming"
    },
    {
        image_url: "../../assets/emergency.png",
        name: "24/7 Emergency Service"
    },
    {
        image_url: "../../assets/labs.png",
        name: "Laboratory services"
    },
    {
        image_url: "../../assets/annual.png",
        name: "Annual wellness checkups"
    },
    {
        image_url: "../../assets/surgical.png",
        name: "Surgical procedures"
    },
]

const serviceTiles = services.map((item) => {
    return `
        <div class="service-tile">
            <div class="tile-top" style="background-image: url(${item.image_url});"></div>
            <div class="tile-bottom">
                <div class="tile_name">${item.name}</div>
            </div>
        </div>
    `
});

document.querySelector('.service-tile-box').innerHTML = serviceTiles.join('');