'use strict';

document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add scroll header effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(5, 5, 5, 0.95)';
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.5)';
        } else {
            header.style.background = 'rgba(5, 5, 5, 0.8)';
            header.style.boxShadow = 'none';
        }
    });

    // Service Details Data
    const serviceDetails = {
        "CCTV CONFIGURATION": "We offer comprehensive CCTV solutions including strategic camera placement, DVR/NVR configuration, remote monitoring setup on mobile/PC, and maintenance. Perfect for homes and businesses looking to enhance security.",
        "HARDWARE REPAIR": "Expert repair services for all computer hardware issues. We handle motherboard diagnostics, screen replacements, power supply fixes, keyboard replacements, and hard drive upgrades for laptops and desktops of all major brands.",
        "CHIP LEVEL SERVICE": "Specialized chip-level repairs for motherboards, SMPS, and monitors. Our advanced diagnostics equipment allows us to identify and replace faulty ICs and components, saving you the cost of full board replacements.",
        "DATA RECOVERY": "Professional data recovery services for crashed hard drives, accidental deletions, corrupted partitions, and physical damage. We use advanced tools to recover your precious photos, documents, and business data securely.",
        "OS INSTALLATION": "Complete operating system installation and optimization. We install Windows, Linux, or macOS with all necessary drivers, latest updates, and essential software to ensure your system runs smoothly and securely.",
        "ANTI VIRUS": "Robust protection for your computer. We remove existing malware, viruses, and spyware, and install premium anti-virus software to safeguard your system against future threats, ensuring your personal data remains private.",
        "NEW EQUIPMENT SALES": "Looking for a new computer? We provide unbiased advice and sales of high-quality laptops, desktops, and accessories. We can build custom PCs tailored to your gaming, design, or business needs at competitive prices."
    };

    // Modal Elements
    const modal = document.getElementById('service-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-description');
    const closeModal = document.querySelector('.close-modal');

    // Open Modal logic
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('click', () => {
            const titleElement = card.querySelector('h3');
            if (titleElement) {
                const title = titleElement.innerText;
                const details = serviceDetails[title] || "Contact us for more details about this service.";
                
                modalTitle.innerText = title;
                modalDesc.innerText = details;
                modal.style.display = "block";
            }
        });
    });

    // Close Modal logic
    closeModal.addEventListener('click', () => {
        modal.style.display = "none";
    });

    window.addEventListener('click', (event) => {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    });

    console.log('Manikandan Systems Website Loaded Successfully');
});
