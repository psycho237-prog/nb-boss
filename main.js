document.addEventListener('DOMContentLoaded', () => {
    // --- Mobile Menu ---
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        if (navLinks.classList.contains('active')) {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = '#121212';
            navLinks.style.padding = '2rem';
        } else {
            navLinks.style.display = 'none';
        }
    });

    // --- CMS Logic ---
    const toggleEditBtn = document.getElementById('toggle-edit-mode');
    const savePublishedBtn = document.getElementById('save-published-site');
    const body = document.body;
    const cmsImageUpload = document.getElementById('cms-image-upload');
    let currentImageTarget = null;

    // Load content from localStorage
    const loadContent = () => {
        const cmsElements = document.querySelectorAll('[data-cms-id]');
        cmsElements.forEach(el => {
            const id = el.getAttribute('data-cms-id');
            const savedValue = localStorage.getItem(`nb_cms_${id}`);

            if (savedValue) {
                if (el.tagName === 'IMG') {
                    el.src = savedValue;
                } else {
                    el.innerHTML = savedValue;
                }
            }
        });
    };

    // Save specific element to localStorage
    const saveElement = (id, value) => {
        localStorage.setItem(`nb_cms_${id}`, value);
    };

    // Toggle Edit Mode
    toggleEditBtn.addEventListener('click', () => {
        const isEditMode = body.classList.toggle('edit-mode');
        body.classList.toggle('view-mode', !isEditMode);

        const cmsElements = document.querySelectorAll('[data-cms-id]');

        if (isEditMode) {
            toggleEditBtn.textContent = 'Exit Edit Mode';
            toggleEditBtn.classList.replace('btn-primary', 'btn-outline');
            savePublishedBtn.style.display = 'block';

            cmsElements.forEach(el => {
                if (el.tagName !== 'IMG') {
                    el.setAttribute('contenteditable', 'true');
                    // Save on blur
                    el.addEventListener('blur', () => {
                        saveElement(el.getAttribute('data-cms-id'), el.innerHTML);
                    });
                } else {
                    // Image click handler for upload
                    const container = el.closest('.cms-image-container');
                    if (container) {
                        container.onclick = () => {
                            currentImageTarget = el;
                            cmsImageUpload.click();
                        };
                    }
                }
            });
        } else {
            toggleEditBtn.textContent = 'Switch to Edit Mode';
            toggleEditBtn.classList.replace('btn-outline', 'btn-primary');
            savePublishedBtn.style.display = 'none';

            cmsElements.forEach(el => {
                if (el.tagName !== 'IMG') {
                    el.removeAttribute('contenteditable');
                } else {
                    const container = el.closest('.cms-image-container');
                    if (container) container.onclick = null;
                }
            });
            alert('Your changes are saved locally! To publish globally, integrate with a real backend.');
        }
    });

    // Handle Image Upload
    cmsImageUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file && currentImageTarget) {
            const reader = new FileReader();
            reader.onload = (event) => {
                const base64 = event.target.result;
                currentImageTarget.src = base64;
                saveElement(currentImageTarget.getAttribute('data-cms-id'), base64);
            };
            reader.readAsDataURL(file);
        }
    });

    // Publish (Publishing in this mocked CMS just gives a success message)
    savePublishedBtn.addEventListener('click', () => {
        alert('Site published! All local changes are now live (in this demo, they persist in your browser).');
    });

    // --- Contact Form ---
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (body.classList.contains('edit-mode')) {
                alert('Form submission is disabled in edit mode.');
                return;
            }
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }

    // Initialize
    loadContent();
});
