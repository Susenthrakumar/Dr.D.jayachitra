document.addEventListener("DOMContentLoaded", function () {
    const counters = document.querySelectorAll(".counter");

    const options = {
        threshold: 0.5 
    };

    const observer = new IntersectionObserver(function (entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                let counter = entry.target;
                let count = parseInt(counter.getAttribute("data-count"));
                let current = 0;
                let speed = Math.floor(2500 / count); 

                let updateCounter = setInterval(() => {
                    if (current < count) {
                        current++;
                        counter.textContent = current;
                    } else {
                        clearInterval(updateCounter);
                        if (counter.getAttribute("data-count") === "500") { 
                            counter.textContent = "500+";
                        } else if (counter.getAttribute("data-count") === "100") { 
                            counter.textContent = "100+";
                        }
                    }
                }, speed);

                observer.unobserve(counter);
            }
        });
    }, options);

    counters.forEach(counter => {
        observer.observe(counter);
    });
});
