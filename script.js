 // Mobile Menu Toggle
        const menuToggle = document.getElementById('menuToggle');
        const navLinks = document.getElementById('navLinks');

        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Close menu when link clicked
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });

        // Active link on scroll
        window.addEventListener('scroll', () => {
            const sections = document.querySelectorAll('section');
            const navLinks = document.querySelectorAll('.nav-link');
            
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                if (pageYOffset >= sectionTop - 200) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href').slice(1) === current) {
                    link.classList.add('active');
                }
            });
        });

        // Contact form submission
        function handleSubmit(e) {
            e.preventDefault();
            alert('Thank you for reaching out! I will get back to you soon.');
            document.getElementById('contactForm').reset();
        }




        // Contact form submission with custom thank you
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const submitBtn = document.getElementById('submitBtn');
    
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    // Send form to Formspree
    fetch('https://formspree.io/f/xyzlpwzq', {
        method: 'POST',
        body: formData,
        headers: {
            'Accept': 'application/json'
        }
    })
    .then(response => {
        if (response.ok) {
            // Show success message
            showSuccessMessage();
            document.getElementById('contactForm').reset();
        } else {
            alert('Error sending message. Please try again.');
            submitBtn.textContent = 'Send Message';
            submitBtn.disabled = false;
        }
    })
    .catch(error => {
        alert('Error sending message. Please try again.');
        submitBtn.textContent = 'Send Message';
        submitBtn.disabled = false;
    });
});

function showSuccessMessage() {
    const successMessage = document.getElementById('successMessage');
    successMessage.style.display = 'flex';
}

function resetForm() {
    document.getElementById('successMessage').style.display = 'none';
    const submitBtn = document.getElementById('submitBtn');
    submitBtn.textContent = 'Send Message';
    submitBtn.disabled = false;
}