document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Header Scroll Effect & Mobile Hamburger ---
    const header = document.querySelector('header');
    const hamburger = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('nav-menu');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when links are clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (hamburger) hamburger.classList.remove('active');
            if (navMenu) navMenu.classList.remove('active');
        });
    });


    // --- 2. Countdown Timer (index.html) ---
    const countdownTimer = document.getElementById('countdown-timer');
    if (countdownTimer) {
        // Set target date: September 27, 2026 (Official Opening Ceremony)
        const targetDate = new Date('September 27, 2026 09:00:00').getTime();

        const updateTimer = () => {
            const now = new Date().getTime();
            const difference = targetDate - now;

            if (difference <= 0) {
                countdownTimer.innerHTML = '<div style="font-weight: 700; color: var(--success); font-size: 1.2rem;">انطلق حفل الافتتاح الرسمي الآن! بالتوفيق لجميع المشاركين.</div>';
                return;
            }

            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);

            document.getElementById('days').innerText = days < 10 ? '0' + days : days;
            document.getElementById('hours').innerText = hours < 10 ? '0' + hours : hours;
            document.getElementById('minutes').innerText = minutes < 10 ? '0' + minutes : minutes;
            document.getElementById('seconds').innerText = seconds < 10 ? '0' + seconds : seconds;
        };

        updateTimer();
        setInterval(updateTimer, 1000);
    }


    // --- 3. Dynamic Team Members Field Toggle (register.html) ---
    const teamSizeSelect = document.getElementById('team-size');
    const additionalSection = document.getElementById('additional-members-section');
    const memberField1 = document.getElementById('member-field-1');
    const memberField2 = document.getElementById('member-field-2');
    const memberField3 = document.getElementById('member-field-3');

    if (teamSizeSelect) {
        const toggleMemberFields = () => {
            const size = parseInt(teamSizeSelect.value);

            if (size === 1) {
                additionalSection.style.display = 'none';
                memberField1.style.display = 'none';
                memberField2.style.display = 'none';
                memberField3.style.display = 'none';
            } else {
                additionalSection.style.display = 'block';
                
                // Toggle subfields based on exact selected size
                if (size === 2) {
                    memberField1.style.display = 'block';
                    memberField2.style.display = 'none';
                    memberField3.style.display = 'none';
                } else if (size === 3) {
                    memberField1.style.display = 'block';
                    memberField2.style.display = 'block';
                    memberField3.style.display = 'none';
                } else if (size >= 4) {
                    memberField1.style.display = 'block';
                    memberField2.style.display = 'block';
                    memberField3.style.display = 'block';
                }
            }
        };

        teamSizeSelect.addEventListener('change', toggleMemberFields);
        // Run once on load to establish correct state
        toggleMemberFields();
    }


    // --- 4. Multi-step Form Handler (register.html) ---
    const regForm = document.getElementById('registration-form');
    if (regForm) {
        let currentStep = 1;
        const totalSteps = 3;
        
        const prevBtn = document.getElementById('btn-prev');
        const nextBtn = document.getElementById('btn-next');
        const submitBtn = document.getElementById('btn-submit');
        const successBox = document.getElementById('success-box');
        
        const progressSteps = document.querySelectorAll('.progress-step');
        const progressLine = document.getElementById('form-progress-line');
        const stepContents = document.querySelectorAll('.form-step-content');

        const updateStepUI = () => {
            // Update active content
            stepContents.forEach(content => {
                content.classList.remove('active');
                if (parseInt(content.dataset.step) === currentStep) {
                    content.classList.add('active');
                }
            });

            // Update Progress Steps UI
            progressSteps.forEach(step => {
                const stepNum = parseInt(step.dataset.step);
                step.classList.remove('active', 'completed');
                if (stepNum === currentStep) {
                    step.classList.add('active');
                } else if (stepNum < currentStep) {
                    step.classList.add('completed');
                }
            });

            // Update line width percentage
            const percentage = ((currentStep - 1) / (totalSteps - 1)) * 100;
            progressLine.style.width = `${percentage}%`;

            // Button controls
            if (currentStep === 1) {
                prevBtn.style.display = 'none';
                nextBtn.style.display = 'inline-flex';
                submitBtn.style.display = 'none';
            } else if (currentStep === totalSteps) {
                prevBtn.style.display = 'inline-flex';
                nextBtn.style.display = 'none';
                submitBtn.style.display = 'inline-flex';
            } else {
                prevBtn.style.display = 'inline-flex';
                nextBtn.style.display = 'inline-flex';
                submitBtn.style.display = 'none';
            }
        };

        const validateCurrentStep = () => {
            const currentStepEl = document.querySelector(`.form-step-content[data-step="${currentStep}"]`);
            const requiredFields = currentStepEl.querySelectorAll('[required]');
            let isValid = true;

            requiredFields.forEach(field => {
                if (!field.value.trim() || (field.type === 'checkbox' && !field.checked)) {
                    field.style.borderColor = 'var(--danger)';
                    isValid = false;
                    
                    field.addEventListener('input', function handleInput() {
                        if (field.value.trim()) {
                            field.style.borderColor = 'var(--border-color)';
                            field.removeEventListener('input', handleInput);
                        }
                    });
                } else {
                    field.style.borderColor = 'var(--border-color)';
                }
            });

            // Custom phone number validation
            if (currentStep === 1 && isValid) {
                const phoneInput = document.getElementById('phone');
                if (phoneInput && !/^[0-9]{10}$/.test(phoneInput.value)) {
                    phoneInput.style.borderColor = 'var(--danger)';
                    alert('الرجاء إدخال رقم هاتف مغربي صحيح مكون من 10 أرقام (مثال: 0612345678)');
                    isValid = false;
                }
            }

            return isValid;
        };

        nextBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (validateCurrentStep()) {
                currentStep++;
                updateStepUI();
                document.querySelector('.form-wrapper').scrollIntoView({ behavior: 'smooth' });
            }
        });

        prevBtn.addEventListener('click', (e) => {
            e.preventDefault();
            currentStep--;
            updateStepUI();
            document.querySelector('.form-wrapper').scrollIntoView({ behavior: 'smooth' });
        });

        regForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (validateCurrentStep()) {
                // Collect optional and dynamic team values safely
                const formData = {
                    fullName: document.getElementById('full-name').value,
                    age: document.getElementById('age').value,
                    city: document.getElementById('city').value,
                    phone: document.getElementById('phone').value,
                    email: document.getElementById('email').value,
                    projectName: document.getElementById('project-name').value,
                    projectCategory: document.getElementById('project-category').value,
                    projectStage: document.getElementById('project-stage').value,
                    projectDesc: document.getElementById('project-desc').value,
                    teamSize: document.getElementById('team-size').value,
                    
                    // Extra optional members
                    member1: {
                        name: document.getElementById('member1-name') ? document.getElementById('member1-name').value : '',
                        role: document.getElementById('member1-role') ? document.getElementById('member1-role').value : ''
                    },
                    member2: {
                        name: document.getElementById('member2-name') ? document.getElementById('member2-name').value : '',
                        role: document.getElementById('member2-role') ? document.getElementById('member2-role').value : ''
                    },
                    member3: {
                        name: document.getElementById('member3-name') ? document.getElementById('member3-name').value : '',
                        role: document.getElementById('member3-role') ? document.getElementById('member3-role').value : ''
                    },
                    
                    pitchDeck: document.getElementById('pitch-deck').value
                };

                localStorage.setItem('sona3_alghad_registration_v2', JSON.stringify(formData));
                
                // Hide Form elements and show Success Message
                regForm.style.display = 'none';
                document.querySelector('.form-progress-bar-container').style.display = 'none';
                successBox.style.display = 'block';
                
                document.querySelector('.form-wrapper').scrollIntoView({ behavior: 'smooth' });
            }
        });

        // Initialize Form UI on load
        updateStepUI();
    }
});
