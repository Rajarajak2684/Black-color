  // Slider Code
        const slides = document.querySelectorAll(".square-box img");
        let currentIndex = 0;

        function showSlide(index) {
            slides.forEach(slide => slide.classList.remove("active"));
            slides[index].classList.add("active");
        }

        function nextSlide() {
            currentIndex = (currentIndex + 1) % slides.length;
            showSlide(currentIndex);
        }



        setInterval(nextSlide, 3000);

        // Change color of each "black" word differently
        const colors = ["red", "blue", "green", "orange", "purple", "brown"];
        const blackWords = document.querySelectorAll(".black-word");

        blackWords.forEach((word, index) => {
            word.style.color = colors[index % colors.length];
        });