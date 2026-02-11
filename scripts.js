// scripts.js - Complete with Fixed Login Functionality and Form 1 Support

document.addEventListener("DOMContentLoaded", function() {
    console.log("DOM Loaded - Starting initialization");
    
    // 1. LOGIN FUNCTIONALITY - FIXED VERSION
    const loginForm = document.getElementById("loginForm");
    
    if (loginForm) {
        console.log("Login form found, adding event listener");
        loginForm.addEventListener("submit", function(e) {
            e.preventDefault();
            console.log("Login form submitted");
            
            const username = document.getElementById("username").value;
            const password = document.getElementById("password").value;
            const role = document.querySelector('input[name="role"]:checked').value;
            
            console.log("Login attempt:", { username, password, role });
            
            // Store user info in sessionStorage
            sessionStorage.setItem("currentUser", username);
            sessionStorage.setItem("userRole", role);
            sessionStorage.setItem("isLoggedIn", "true");
            
            // Redirect based on role
            if (role === "admin") {
                window.location.href = "admin.html";
            } else if (role === "user") {
                window.location.href = "user.html";
            }
        });
    }
    
    // 2. CHECK IF USER IS ALREADY LOGGED IN (For dashboard pages)
    const isLoggedIn = sessionStorage.getItem("isLoggedIn");
    const userRole = sessionStorage.getItem("userRole");
    const currentUser = sessionStorage.getItem("currentUser");
    
    if (isLoggedIn === "true" && currentUser) {
        console.log("User already logged in:", { currentUser, userRole });
        
        // Update username display on all pages
        const adminUsername = document.getElementById("adminUsername");
        const userUsername = document.getElementById("userUsername");
        
        if (adminUsername) {
            adminUsername.textContent = currentUser;
        }
        
        if (userUsername) {
            userUsername.textContent = currentUser;
        }
        
        // Add logout functionality
        const adminLogoutBtn = document.getElementById("adminLogout");
        const userLogoutBtn = document.getElementById("userLogout");
        
        if (adminLogoutBtn) {
            adminLogoutBtn.addEventListener("click", function() {
                sessionStorage.clear();
                window.location.href = "index.html";
            });
        }
        
        if (userLogoutBtn) {
            userLogoutBtn.addEventListener("click", function() {
                sessionStorage.clear();
                window.location.href = "index.html";
            });
        }
    } else {
        // If not logged in and on a dashboard page, redirect to login
        const isDashboardPage = document.getElementById("adminDashboard") || document.getElementById("userDashboard");
        if (isDashboardPage && window.location.pathname !== "/index.html") {
            window.location.href = "index.html";
        }
    }
    
    // 3. SIDEBAR NAVIGATION (for dashboard pages)
    const sidebarButtons = document.querySelectorAll(".sidebar-btn");
    
    function showSection(sectionId) {
        console.log("Showing section:", sectionId);
        
        const sections = document.querySelectorAll(".content-area .section");
        sections.forEach(section => {
            section.style.display = "none";
            section.classList.remove("active");
        });
        
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.style.display = "block";
            targetSection.classList.add("active");
        }
        
        sidebarButtons.forEach(button => {
            button.classList.remove("active");
            const buttonSection = button.dataset.section;
            if (buttonSection && sectionId.includes(buttonSection.replace("user-", ""))) {
                button.classList.add("active");
            }
        });
    }
    
    if (sidebarButtons.length > 0) {
        sidebarButtons.forEach(button => {
            button.addEventListener("click", function() {
                const targetId = button.dataset.section;
                console.log("Sidebar button clicked:", targetId);
                
                switch(targetId) {
                    case "user-notifications":
                        showSection("userNotificationsSection");
                        break;
                    case "user-documents":
                        showSection("userDocumentsSection");
                        break;
                    case "user-forms":
                        showSection("userFormsSection");
                        // Show Form 1 by default when entering forms section
                        if (typeof showForm === 'function') {
                            showForm('form1');
                        }
                        break;
                    case "user-chat":
                        showSection("userChatSection");
                        break;
                    case "notifications":
                        showSection("notificationsSection");
                        break;
                    case "documents":
                        showSection("documentsSection");
                        break;
                    case "chat":
                        showSection("chatSection");
                        break;
                    case "users":
                        showSection("usersSection");
                        break;
                }
            });
        });
        
        // Initialize with first section
        if (document.querySelector(".sidebar-btn.active")) {
            const activeButton = document.querySelector(".sidebar-btn.active");
            const targetId = activeButton.dataset.section;
            
            if (targetId === "user-notifications") {
                showSection("userNotificationsSection");
            } else if (targetId === "notifications") {
                showSection("notificationsSection");
            }
        }
    }
    
    // 4. FORM TABS FUNCTIONALITY (UPDATED WITH FORM 1, 2, 3)
    const formTabs = document.querySelectorAll('.form-tab');
    const formContents = document.querySelectorAll('.form-content');
    
    function showForm(formId) {
        console.log("Switching to form:", formId);
        
        // Hide all form contents
        formContents.forEach(content => {
            content.style.display = 'none';
            content.classList.remove('active');
        });
        
        // Show selected form content
        const targetForm = document.getElementById(`${formId}Content`);
        if (targetForm) {
            targetForm.style.display = 'block';
            targetForm.classList.add('active');
        }
        
        // Update active tab
        formTabs.forEach(tab => {
            tab.classList.remove('active');
            if (tab.dataset.form === formId) {
                tab.classList.add('active');
            }
        });
    }
    
    // Add click event listeners to form tabs
    if (formTabs.length > 0) {
        formTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                const formId = this.dataset.form;
                showForm(formId);
            });
        });
        
        // Show Form 1 by default
        showForm('form1');
    }
    
    // 5. FORM 1 SPECIFIC FUNCTIONALITY
    const form1 = document.getElementById('form1');
    if (form1) {
        // A13: Feeding today radio buttons toggle
        const feedingRadios = document.querySelectorAll('input[name="form1_feeding_today"]');
        const feedingTimeSection = document.getElementById('feedingTimeSection');
        
        feedingRadios.forEach(radio => {
            radio.addEventListener('change', function() {
                if (this.value === 'Yes') {
                    feedingTimeSection.style.display = 'block';
                } else {
                    feedingTimeSection.style.display = 'none';
                    // Clear feeding time selections
                    document.querySelectorAll('input[name="form1_feeding_time"]').forEach(radio => {
                        radio.checked = false;
                    });
                }
            });
        });
        
        // E1: Garden radio buttons toggle
        const e1Radios = document.querySelectorAll('input[name="form1_e1"]');
        const e1YesSection = document.getElementById('e1YesSection');
        const e1NoSection = document.getElementById('e1NoSection');
        
        e1Radios.forEach(radio => {
            radio.addEventListener('change', function() {
                if (this.value === 'Yes') {
                    e1YesSection.style.display = 'block';
                    e1NoSection.style.display = 'none';
                } else {
                    e1YesSection.style.display = 'none';
                    e1NoSection.style.display = 'block';
                }
            });
        });
        
        // BF1: Breakfast radio buttons toggle
        const breakfastRadios = document.querySelectorAll('input[name="form1_breakfast_served"]');
        const breakfastYesSection = document.getElementById('breakfastYesSection');
        const breakfastNoSection = document.getElementById('breakfastNoSection');
        
        breakfastRadios.forEach(radio => {
            radio.addEventListener('change', function() {
                if (this.value === 'Yes') {
                    breakfastYesSection.style.display = 'block';
                    breakfastNoSection.style.display = 'none';
                    document.querySelector('textarea[name="form1_breakfast_reasons"]').value = '';
                } else {
                    breakfastYesSection.style.display = 'none';
                    breakfastNoSection.style.display = 'block';
                    document.querySelectorAll('input[name="form1_breakfast_time"]').forEach(radio => {
                        radio.checked = false;
                    });
                    document.querySelector('input[name="form1_breakfast_percentage"]').value = '';
                }
            });
        });
        
        // SECTION B: Calculate Record Keeping & Management Practices Score
        function calculateSectionBScore() {
            let score = 0;
            const bQuestions = ['form1_b1', 'form1_b2', 'form1_b3', 'form1_b4', 'form1_b5', 
                               'form1_b6', 'form1_b7', 'form1_b8', 'form1_b9', 'form1_b10'];
            
            bQuestions.forEach(questionName => {
                const selectedRadio = document.querySelector(`input[name="${questionName}"]:checked`);
                if (selectedRadio && selectedRadio.value === '1') {
                    score += 1;
                }
            });
            
            const scoreElement = document.getElementById('form1SectionBScore');
            if (scoreElement) {
                scoreElement.textContent = score + ' / 10';
            }
            
            return score;
        }
        
        // SECTION D: Calculate Nutrition Education, Health & Safety Score
        function calculateSectionDScore() {
            let score = 0;
            
            // D1: Display posters (1 point)
            const d1 = document.querySelector('input[name="form1_d1"]:checked');
            if (d1 && d1.value === '1') score += 1;
            
            // D2: Food Handlers clean (2 points)
            const d2 = document.querySelector('input[name="form1_d2"]:checked');
            if (d2 && d2.value === '2') score += 2;
            
            // D3: Hand washing (1 point)
            const d3 = document.querySelector('input[name="form1_d3"]:checked');
            if (d3 && d3.value === '1') score += 1;
            
            // D4: Preparation area clean (1 point)
            const d4 = document.querySelector('input[name="form1_d4"]:checked');
            if (d4 && d4.value === '1') score += 1;
            
            // D5: Ventilation (2 points)
            const d5 = document.querySelector('input[name="form1_d5"]:checked');
            if (d5 && d5.value === '2') score += 2;
            
            // D6: Utensils cleaning (1 point)
            const d6 = document.querySelector('input[name="form1_d6"]:checked');
            if (d6 && d6.value === '1') score += 1;
            
            // D7: Fire extinguisher (1 point)
            const d7 = document.querySelector('input[name="form1_d7"]:checked');
            if (d7 && d7.value === '1') score += 1;
            
            // D8: Gas safety (1 point)
            const d8 = document.querySelector('input[name="form1_d8"]:checked');
            if (d8 && d8.value === '1') score += 1;
            
            // D9: Flammable liquids (1 point)
            const d9 = document.querySelector('input[name="form1_d9"]:checked');
            if (d9 && d9.value === '1') score += 1;
            
            // D10: First Aid Kit (1 point)
            const d10 = document.querySelector('input[name="form1_d10"]:checked');
            if (d10 && d10.value === '1') score += 1;
            
            // D11: Waste management (1 point)
            const d11 = document.querySelector('input[name="form1_d11"]:checked');
            if (d11 && d11.value === '1') score += 1;
            
            // D12: Storage area (2 points)
            const d12 = document.querySelector('input[name="form1_d12"]:checked');
            if (d12 && d12.value === '2') score += 2;
            
            // D13: Food expiry dates (1 point)
            const d13 = document.querySelector('input[name="form1_d13"]:checked');
            if (d13 && d13.value === '1') score += 1;
            
            // D14: Learners hand washing (1 point)
            const d14 = document.querySelector('input[name="form1_d14"]:checked');
            if (d14 && d14.value === '1') score += 1;
            
            // D15: Supervision while eating (1 point)
            const d15 = document.querySelector('input[name="form1_d15"]:checked');
            if (d15 && d15.value === '1') score += 1;
            
            // D16: Food covered (1 point)
            const d16 = document.querySelector('input[name="form1_d16"]:checked');
            if (d16 && d16.value === '1') score += 1;
            
            // D17: Ghost plate (1 point)
            const d17 = document.querySelector('input[name="form1_d17"]:checked');
            if (d17 && d17.value === '1') score += 1;
            
            // Note: D18 (Food Handler Training) is Y/N only, not included in score
            
            const scoreElement = document.getElementById('form1SectionDScore');
            if (scoreElement) {
                scoreElement.textContent = score + ' / 20';
            }
            
            return score;
        }
        
        // SECTION E: Calculate School Food Gardens Score
        function calculateSectionEScore() {
            let score = 0;
            
            // E1: Has garden?
            const e1 = document.querySelector('input[name="form1_e1"]:checked');
            if (e1 && e1.value === 'Yes') {
                score += 2;
                
                // E2: Garden condition
                const e2 = document.querySelector('input[name="form1_e2"]:checked');
                if (e2) {
                    if (e2.value === 'Good') score += 4;
                    else if (e2.value === 'Average') score += 2;
                    // Neglected gets 0
                }
                
                // E3: Garden involvement
                const e3 = document.querySelector('input[name="form1_e3"]:checked');
                if (e3) {
                    if (e3.value === 'Learners') score += 2;
                    else if (e3.value === 'Community') score += 1;
                }
                
                // E4: Produce use
                const e4 = document.querySelector('input[name="form1_e4"]:checked');
                if (e4 && e4.value === 'Supplement feeding') {
                    score += 2;
                }
            }
            // If No to E1, score is 0
            
            const scoreElement = document.getElementById('form1SectionEScore');
            if (scoreElement) {
                scoreElement.textContent = score + ' / 10';
            }
            
            return score;
        }
        
        // Attach score calculation to radio button changes in Section B
        const sectionBRadios = document.querySelectorAll('.form1-section:nth-child(3) input[type="radio"]');
        sectionBRadios.forEach(radio => {
            radio.addEventListener('change', calculateSectionBScore);
        });
        
        // Attach score calculation to radio button changes in Section D
        const sectionDRadios = document.querySelectorAll('.form1-section:nth-child(4) input[type="radio"]');
        sectionDRadios.forEach(radio => {
            radio.addEventListener('change', calculateSectionDScore);
        });
        
        // Attach score calculation to radio button changes in Section E
        const sectionERadios = document.querySelectorAll('.form1-section:nth-child(5) input[type="radio"]');
        sectionERadios.forEach(radio => {
            radio.addEventListener('change', calculateSectionEScore);
        });
        
        // Calculation table auto-calculation
        const calculationInputs = document.querySelectorAll('.form1-table input[type="number"]');
        calculationInputs.forEach(input => {
            input.addEventListener('input', function() {
                const row = this.closest('tr');
                const prepared = row.querySelector('input[name$="_prepared"]');
                const should = row.querySelector('input[name$="_should"]');
                const percentage = row.querySelector('input[name$="_percentage"]');
                
                if (prepared && should && percentage) {
                    const preparedVal = parseFloat(prepared.value) || 0;
                    const shouldVal = parseFloat(should.value) || 0;
                    
                    if (shouldVal > 0) {
                        const calcPercentage = (preparedVal / shouldVal) * 100;
                        percentage.value = Math.min(100, Math.round(calcPercentage));
                    } else {
                        percentage.value = 0;
                    }
                }
            });
        });
        
        // Form 1 submission
        form1.addEventListener('submit', function(e) {
            e.preventDefault();
            console.log('Form 1 submitted');
            
            // Basic validation
            const requiredFields = form1.querySelectorAll('[required]');
            let isValid = true;
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.style.borderColor = '#ef4444';
                } else {
                    field.style.borderColor = '#d1d5db';
                }
            });
            
            if (!isValid) {
                showFormStatus('form1', 'Please fill in all required fields', 'error');
                return;
            }
            
            // Collect form data
            const formData = new FormData(form1);
            const data = {};
            formData.forEach((value, key) => {
                data[key] = value;
            });
            
            // Calculate scores
            data.sectionBScore = calculateSectionBScore();
            data.sectionDScore = calculateSectionDScore();
            data.sectionEScore = calculateSectionEScore();
            
            // Save to localStorage/sessionStorage
            const form1Submissions = JSON.parse(localStorage.getItem('form1Submissions') || '[]');
            data.id = Date.now();
            data.timestamp = new Date().toISOString();
            data.user = sessionStorage.getItem('currentUser');
            form1Submissions.push(data);
            localStorage.setItem('form1Submissions', JSON.stringify(form1Submissions));
            
            // Show success message
            showFormStatus('form1', 'Form 1 submitted successfully!', 'success');
            
            // Reset form after 3 seconds
            setTimeout(() => {
                form1.reset();
                feedingTimeSection.style.display = 'none';
                e1YesSection.style.display = 'none';
                e1NoSection.style.display = 'none';
                breakfastYesSection.style.display = 'none';
                breakfastNoSection.style.display = 'none';
                calculateSectionBScore();
                calculateSectionDScore();
                calculateSectionEScore();
                showFormStatus('form1', '', '');
            }, 3000);
        });
    }
    
    function showFormStatus(formId, message, type) {
        const statusElement = document.getElementById(`${formId}Status`);
        if (statusElement) {
            statusElement.textContent = message;
            statusElement.className = `${formId}Status form1-status ${type}`;
        }
    }
    
    // 6. EMPTY STATES
    const userNotifList = document.getElementById("userNotifList");
    const userDocList = document.getElementById("userDocList");
    const userChatMessages = document.getElementById("userChatMessages");
    
    if (userNotifList && !userNotifList.innerHTML.trim()) {
        userNotifList.innerHTML = '<div class="empty-state">No new notifications</div>';
    }
    
    if (userDocList && !userDocList.innerHTML.trim()) {
        userDocList.innerHTML = '<div class="empty-state">No documents available</div>';
    }
    
    if (userChatMessages && !userChatMessages.innerHTML.trim()) {
        userChatMessages.innerHTML = '<div class="empty-state">Start a conversation with admin</div>';
    }
    
    // 7. CHAT FUNCTIONALITY
    const userChatInput = document.getElementById("userChatInput");
    const userSendMsg = document.getElementById("userSendMsg");
    
    if (userSendMsg && userChatInput) {
        userSendMsg.addEventListener("click", sendMessage);
        userChatInput.addEventListener("keypress", function(e) {
            if (e.key === "Enter") sendMessage();
        });
        
        function sendMessage() {
            const message = userChatInput.value.trim();
            if (message) {
                const chatMessages = document.getElementById("userChatMessages");
                const messageDiv = document.createElement("div");
                messageDiv.className = "message user";
                messageDiv.innerHTML = `
                    <div>${message}</div>
                    <div class="message-time">${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
                `;
                chatMessages.appendChild(messageDiv);
                userChatInput.value = "";
                chatMessages.scrollTop = chatMessages.scrollHeight;
                
                const emptyText = chatMessages.querySelector('.empty-state');
                if (emptyText) {
                    emptyText.remove();
                }
                
                setTimeout(() => {
                    const replyDiv = document.createElement("div");
                    replyDiv.className = "message admin";
                    replyDiv.innerHTML = `
                        <div>Thank you for your message. We'll get back to you shortly.</div>
                        <div class="message-time">${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
                    `;
                    chatMessages.appendChild(replyDiv);
                    chatMessages.scrollTop = chatMessages.scrollHeight;
                }, 1000);
            }
        }
    }
    
    // 8. ADMIN CHAT FUNCTIONALITY
    const adminChatInput = document.getElementById("adminChatInput");
    const adminSendMsg = document.getElementById("adminSendMsg");
    
    if (adminSendMsg && adminChatInput) {
        adminSendMsg.addEventListener("click", sendAdminMessage);
        adminChatInput.addEventListener("keypress", function(e) {
            if (e.key === "Enter") sendAdminMessage();
        });
        
        function sendAdminMessage() {
            const message = adminChatInput.value.trim();
            if (message) {
                const chatMessages = document.getElementById("adminChatMessages");
                const messageDiv = document.createElement("div");
                messageDiv.className = "message admin";
                messageDiv.innerHTML = `
                    <div>${message}</div>
                    <div class="message-time">${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
                `;
                chatMessages.appendChild(messageDiv);
                adminChatInput.value = "";
                chatMessages.scrollTop = chatMessages.scrollHeight;
                
                const emptyText = chatMessages.querySelector('.empty-state');
                if (emptyText) {
                    emptyText.remove();
                }
            }
        }
    }
    
    console.log("Initialization complete - All forms including Form 1 are working");
});

// E1: Garden radio buttons toggle - MODIFIED VERSION
const e1Radios = document.querySelectorAll('input[name="form1_e1"]');
const e1YesSection = document.getElementById('e1YesSection');
const e1NoSection = document.getElementById('e1NoSection');

e1Radios.forEach(radio => {
    radio.addEventListener('change', function() {
        if (this.value === 'Yes') {
            e1YesSection.style.display = 'block';
            e1NoSection.style.display = 'none';
            // Clear the "No" explanation textarea
            document.querySelector('textarea[name="form1_e1_reason"]').value = '';
        } else {
            e1YesSection.style.display = 'none';
            e1NoSection.style.display = 'block';
            // Clear E2-E4 selections when No is chosen
            document.querySelectorAll('input[name="form1_e2"]').forEach(radio => {
                radio.checked = false;
            });
            document.querySelectorAll('input[name="form1_e3"]').forEach(radio => {
                radio.checked = false;
            });
            document.querySelectorAll('input[name="form1_e4"]').forEach(radio => {
                radio.checked = false;
            });
            document.querySelector('textarea[name="form1_e3_explain"]').value = '';
        }
        // Recalculate score whenever E1 changes
        calculateSectionEScore();
    });
});

// SECTION E: Calculate School Food Gardens Score - UPDATED VERSION
function calculateSectionEScore() {
    let score = 0;
    
    // E1: Has garden? (2 points for Yes, 0 for No)
    const e1 = document.querySelector('input[name="form1_e1"]:checked');
    if (e1 && e1.value === 'Yes') {
        score += 2;
        
        // E2: Garden condition (only if E1 is Yes)
        const e2 = document.querySelector('input[name="form1_e2"]:checked');
        if (e2) {
            if (e2.value === 'Good') score += 4;
            else if (e2.value === 'Average') score += 2;
            // Neglected gets 0
        }
        
        // E3: Garden involvement (only if E1 is Yes)
        const e3 = document.querySelector('input[name="form1_e3"]:checked');
        if (e3) {
            if (e3.value === 'Learners') score += 2;
            else if (e3.value === 'Community') score += 1;
        }
        
        // E4: Produce use (only if E1 is Yes)
        const e4 = document.querySelector('input[name="form1_e4"]:checked');
        if (e4 && e4.value === 'Supplement feeding') {
            score += 2;
        }
        // Fundraising gets 0 points
    }
    // If No to E1, score is 0 (already accounted for)
    
    const scoreElement = document.getElementById('form1SectionEScore');
    if (scoreElement) {
        scoreElement.textContent = score + ' / 10';
        
        // Color code based on score
        scoreElement.classList.remove('score-excellent', 'score-good', 'score-warning', 'score-danger');
        if (score >= 8) {
            scoreElement.classList.add('score-excellent');
        } else if (score >= 6) {
            scoreElement.classList.add('score-good');
        } else if (score >= 3) {
            scoreElement.classList.add('score-warning');
        } else {
            scoreElement.classList.add('score-danger');
        }
    }
    
    return score;
}

// Add event listeners for E2, E3, E4 changes to recalculate score
const e2Radios = document.querySelectorAll('input[name="form1_e2"]');
e2Radios.forEach(radio => {
    radio.addEventListener('change', calculateSectionEScore);
});

const e3Radios = document.querySelectorAll('input[name="form1_e3"]');
e3Radios.forEach(radio => {
    radio.addEventListener('change', calculateSectionEScore);
});

const e4Radios = document.querySelectorAll('input[name="form1_e4"]');
e4Radios.forEach(radio => {
    radio.addEventListener('change', calculateSectionEScore);
});

// E3 explanation textarea also triggers score calculation (in case it's needed for validation)
const e3ExplainTextarea = document.querySelector('textarea[name="form1_e3_explain"]');
if (e3ExplainTextarea) {
    e3ExplainTextarea.addEventListener('input', calculateSectionEScore);
}

// NSNP SCHOOL MONITORING FEEDBACK FORM functionality
function calculateKPIScores() {
    let totalKPI = 0;
    
    // 1. Feeding Today KPI (0 if No)
    const feedingToday = document.querySelector('input[name="form1_feeding_today_feedback"]:checked');
    let feedingKPI = 0;
    if (feedingToday && feedingToday.value === 'N') {
        feedingKPI = 0;
        // Disable other KPI selections if feeding is not happening
        document.querySelectorAll('input[name="form1_feeding_time_feedback"]').forEach(radio => {
            radio.disabled = true;
        });
        document.querySelectorAll('input[name="form1_food_balance"]').forEach(radio => {
            radio.disabled = true;
        });
        document.querySelectorAll('input[name^="form1_"]').forEach(radio => {
            if (radio.name.includes('quantity') && radio.type === 'radio') {
                radio.disabled = true;
            }
        });
    } else if (feedingToday && feedingToday.value === 'Y') {
        feedingKPI = 100; // Base score when feeding is happening
        // Enable other KPI selections
        document.querySelectorAll('input[name="form1_feeding_time_feedback"]').forEach(radio => {
            radio.disabled = false;
        });
        document.querySelectorAll('input[name="form1_food_balance"]').forEach(radio => {
            radio.disabled = false;
        });
        document.querySelectorAll('input[name^="form1_"]').forEach(radio => {
            if (radio.name.includes('quantity') && radio.type === 'radio') {
                radio.disabled = false;
            }
        });
        
        // 2. Time KPI
        const feedingTime = document.querySelector('input[name="form1_feeding_time_feedback"]:checked');
        if (feedingTime) {
            feedingKPI = parseInt(feedingTime.value) || 0;
        }
        
        // 3. Balance KPI
        const foodBalance = document.querySelector('input[name="form1_food_balance"]:checked');
        if (foodBalance) {
            feedingKPI += parseInt(foodBalance.value) || 0;
        }
        
        // 4. Quantity KPIs
        let quantityTotal = 0;
        
        // Starch quantity
        const starchQuantity = document.querySelector('input[name="form1_starch_quantity"]:checked');
        let starchScore = 0;
        if (starchQuantity) {
            starchScore = parseInt(starchQuantity.value) || 0;
            quantityTotal += starchScore;
        }
        document.getElementById('starchKpiScore').textContent = starchScore;
        
        // Protein quantity
        const proteinQuantity = document.querySelector('input[name="form1_protein_quantity"]:checked');
        let proteinScore = 0;
        if (proteinQuantity) {
            proteinScore = parseInt(proteinQuantity.value) || 0;
            quantityTotal += proteinScore;
        }
        document.getElementById('proteinKpiScore').textContent = proteinScore;
        
        // Veg/Fruit quantity
        const vegQuantity = document.querySelector('input[name="form1_veg_quantity"]:checked');
        let vegScore = 0;
        if (vegQuantity) {
            vegScore = parseInt(vegQuantity.value) || 0;
            quantityTotal += vegScore;
        }
        document.getElementById('vegKpiScore').textContent = vegScore;
        
        document.getElementById('quantityKpiScore').textContent = quantityTotal;
        feedingKPI += quantityTotal;
    }
    
    // Update display scores
    document.getElementById('feedingKpiScore').textContent = (feedingToday && feedingToday.value === 'N') ? '0' : '';
    
    // Time KPI score display
    const feedingTime = document.querySelector('input[name="form1_feeding_time_feedback"]:checked');
    document.getElementById('timeKpiScore').textContent = feedingTime ? feedingTime.value : '0';
    
    // Balance KPI score display
    const foodBalance = document.querySelector('input[name="form1_food_balance"]:checked');
    document.getElementById('balanceKpiScore').textContent = foodBalance ? foodBalance.value : '0';
    
    // Calculate total KPI
    totalKPI = feedingKPI;
    document.getElementById('totalKpiScore').textContent = totalKPI;
    
    // Update color based on score
    const totalKpiElement = document.getElementById('totalKpiScore');
    totalKpiElement.style.color = totalKPI >= 80 ? '#10b981' : totalKPI >= 60 ? '#f59e0b' : '#ef4444';
    
    return totalKPI;
}

// Populate scores from previous sections
function populateFeedbackScores() {
    // Get scores from previous sections
    const sectionBScore = calculateSectionBScore();
    const sectionDScore = calculateSectionDScore();
    const sectionEScore = calculateSectionEScore();
    
    // Update feedback form scores
    document.getElementById('recordKeepingScore').textContent = sectionBScore + ' /10';
    document.getElementById('nutritionSafetyScore').textContent = sectionDScore + ' /20';
    document.getElementById('schoolGardensScore').textContent = sectionEScore + ' /10';
}

// Add event listeners for feedback form
document.addEventListener('DOMContentLoaded', function() {
    // Add event listeners for feedback form radios
    const feedbackRadios = document.querySelectorAll('#form1 input[type="radio"][name^="form1_"]');
    feedbackRadios.forEach(radio => {
        if (radio.name.includes('feedback') || radio.name.includes('quantity') || 
            radio.name.includes('balance') || radio.name.includes('feeding_today_feedback')) {
            radio.addEventListener('change', function() {
                calculateKPIScores();
            });
        }
    });
    
    // Initial calculation
    setTimeout(() => {
        populateFeedbackScores();
        calculateKPIScores();
    }, 500);
    
    // Also update when section scores change
    const sectionBRadios = document.querySelectorAll('input[name^="form1_b"]');
    sectionBRadios.forEach(radio => {
        radio.addEventListener('change', populateFeedbackScores);
    });
    
    const sectionDRadios = document.querySelectorAll('input[name^="form1_d"]');
    sectionDRadios.forEach(radio => {
        radio.addEventListener('change', populateFeedbackScores);
    });
    
    const sectionERadios = document.querySelectorAll('input[name^="form1_e"]');
    sectionERadios.forEach(radio => {
        radio.addEventListener('change', populateFeedbackScores);
    });
});

// NSNP SCHOOL MONITORING FEEDBACK FORM functionality
function calculateKPIScores() {
    let totalKPI = 0;
    
    // 1. Check if feeding is taking place
    const feedingToday = document.querySelector('input[name="form1_feeding_today_feedback"]:checked');
    
    // If "No" is selected for feeding today, total KPI is 0 and disable other inputs
    if (feedingToday && feedingToday.value === 'N') {
        // Disable all other KPI inputs
        const allKpiInputs = document.querySelectorAll('#form1 input[type="radio"]');
        allKpiInputs.forEach(input => {
            if (!input.name.includes('feeding_today_feedback') && !input.name.includes('feedback_recommendation')) {
                input.disabled = true;
                input.checked = false;
            }
        });
        
        // Reset all scores to 0
        document.getElementById('timeKpiScore').textContent = '0';
        document.getElementById('balanceKpiScore').textContent = '0';
        document.getElementById('starchKpiScore').textContent = '0';
        document.getElementById('proteinKpiScore').textContent = '0';
        document.getElementById('vegKpiScore').textContent = '0';
        document.getElementById('quantityKpiScore').textContent = '0';
        document.getElementById('totalKpiScore').textContent = '0';
        document.getElementById('totalKpiScore').style.color = '#ef4444';
        
        return 0;
    }
    
    // If "Yes" is selected or nothing selected yet, enable inputs
    if (!feedingToday || feedingToday.value === 'Y') {
        const allKpiInputs = document.querySelectorAll('#form1 input[type="radio"]');
        allKpiInputs.forEach(input => {
            input.disabled = false;
        });
    }
    
    // Calculate Time KPI
    let timeScore = 0;
    const feedingTime = document.querySelector('input[name="form1_feeding_time_feedback"]:checked');
    if (feedingTime) {
        timeScore = parseInt(feedingTime.value) || 0;
    }
    document.getElementById('timeKpiScore').textContent = timeScore;
    totalKPI += timeScore;
    
    // Calculate Balance KPI
    let balanceScore = 0;
    const foodBalance = document.querySelector('input[name="form1_food_balance"]:checked');
    if (foodBalance) {
        balanceScore = parseInt(foodBalance.value) || 0;
    }
    document.getElementById('balanceKpiScore').textContent = balanceScore;
    totalKPI += balanceScore;
    
    // Calculate Quantity KPIs
    let quantityTotal = 0;
    
    // Starch quantity
    const starchQuantity = document.querySelector('input[name="form1_starch_quantity"]:checked');
    let starchScore = 0;
    if (starchQuantity) {
        starchScore = parseInt(starchQuantity.value) || 0;
        quantityTotal += starchScore;
    }
    document.getElementById('starchKpiScore').textContent = starchScore;
    
    // Protein quantity
    const proteinQuantity = document.querySelector('input[name="form1_protein_quantity"]:checked');
    let proteinScore = 0;
    if (proteinQuantity) {
        proteinScore = parseInt(proteinQuantity.value) || 0;
        quantityTotal += proteinScore;
    }
    document.getElementById('proteinKpiScore').textContent = proteinScore;
    
    // Veg/Fruit quantity
    const vegQuantity = document.querySelector('input[name="form1_veg_quantity"]:checked');
    let vegScore = 0;
    if (vegQuantity) {
        vegScore = parseInt(vegQuantity.value) || 0;
        quantityTotal += vegScore;
    }
    document.getElementById('vegKpiScore').textContent = vegScore;
    
    document.getElementById('quantityKpiScore').textContent = quantityTotal;
    totalKPI += quantityTotal;
    
    // Update total KPI display
    document.getElementById('totalKpiScore').textContent = totalKPI;
    
    // Color code total score
    const totalKpiElement = document.getElementById('totalKpiScore');
    if (totalKPI >= 80) {
        totalKpiElement.style.color = '#10b981';
    } else if (totalKPI >= 60) {
        totalKpiElement.style.color = '#f59e0b';
    } else {
        totalKpiElement.style.color = '#ef4444';
    }
    
    return totalKPI;
}

// Populate scores from previous sections
function populateFeedbackScores() {
    // Get scores from previous sections
    const sectionBScore = calculateSectionBScore();
    const sectionDScore = calculateSectionDScore();
    const sectionEScore = calculateSectionEScore();
    
    // Update feedback form scores
    document.getElementById('recordKeepingScore').textContent = sectionBScore + ' /10';
    document.getElementById('nutritionSafetyScore').textContent = sectionDScore + ' /20';
    document.getElementById('schoolGardensScore').textContent = sectionEScore + ' /10';
}

// Add event listeners for feedback form
document.addEventListener('DOMContentLoaded', function() {
    // Add event listeners for feedback form radios
    const feedbackRadios = document.querySelectorAll('#form1 input[type="radio"]');
    feedbackRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            // If feeding today radio changes, recalculate all
            if (this.name === 'form1_feeding_today_feedback') {
                calculateKPIScores();
            }
            // For other KPIs, only recalculate if feeding is Yes or not selected
            else {
                const feedingToday = document.querySelector('input[name="form1_feeding_today_feedback"]:checked');
                if (!feedingToday || feedingToday.value === 'Y') {
                    calculateKPIScores();
                }
            }
        });
    });
    
    // Initial calculations
    setTimeout(() => {
        populateFeedbackScores();
        calculateKPIScores();
    }, 500);
    
    // Update feedback scores when section scores change
    const sectionBRadios = document.querySelectorAll('input[name^="form1_b"]');
    sectionBRadios.forEach(radio => {
        radio.addEventListener('change', populateFeedbackScores);
    });
    
    const sectionDRadios = document.querySelectorAll('input[name^="form1_d"]');
    sectionDRadios.forEach(radio => {
        radio.addEventListener('change', populateFeedbackScores);
    });
    
    const sectionERadios = document.querySelectorAll('input[name^="form1_e"]');
    sectionERadios.forEach(radio => {
        radio.addEventListener('change', populateFeedbackScores);
    });
});

// Also add to form submission to include feedback data
const form1 = document.getElementById('form1');
if (form1) {
    // Store the original submit event listener
    const originalSubmit = form1.onsubmit;
    
    form1.addEventListener('submit', function(e) {
        // Calculate final KPI score before submission
        const finalKPIScore = calculateKPIScores();
        
        // Add KPI score to form data
        const kpiInput = document.createElement('input');
        kpiInput.type = 'hidden';
        kpiInput.name = 'form1_kpi_score';
        kpiInput.value = finalKPIScore;
        form1.appendChild(kpiInput);
        
        // Call original submit handler if it exists
        if (originalSubmit) {
            return originalSubmit.call(this, e);
        }
    });
}

// NSNP BREAKFAST FORM functionality
function setupBreakfastForm() {
    const bf1Radios = document.querySelectorAll('input[name="form1_breakfast_served_feedback"]');
    const bfYesSection = document.getElementById('bfYesSection');
    const bfNoSection = document.getElementById('bfNoSection');
    
    // Get the NSNP approved learners from Section A (for calculation)
    function getNsnpLearners() {
        const nsnpLearnersInput = document.querySelector('input[name="form1_nsnp_beneficiaries"]');
        return nsnpLearnersInput ? parseInt(nsnpLearnersInput.value) || 0 : 0;
    }
    
    // Calculate breakfast percentage
    function calculateBreakfastPercentage() {
        const learnersEatingInput = document.querySelector('input[name="form1_learners_eating_breakfast"]');
        const percentageInput = document.querySelector('input[name="form1_percentage_eating_breakfast"]');
        const calculationDiv = document.getElementById('breakfastCalculation');
        
        if (!learnersEatingInput || !percentageInput) return;
        
        const learnersEating = parseInt(learnersEatingInput.value) || 0;
        const nsnpLearners = getNsnpLearners();
        
        let percentage = 0;
        if (nsnpLearners > 0) {
            percentage = (learnersEating / nsnpLearners) * 100;
            percentage = Math.round(percentage); // Round to nearest whole number
        }
        
        // Update the percentage field
        percentageInput.value = percentage;
        
        // Show calculation if both values exist
        if (learnersEating > 0 && nsnpLearners > 0) {
            calculationDiv.style.display = 'block';
            document.getElementById('learnersEatingValue').textContent = learnersEating;
            document.getElementById('nsnpLearnersValue').textContent = nsnpLearners;
            document.getElementById('percentageResult').textContent = percentage;
        } else {
            calculationDiv.style.display = 'none';
        }
    }
    
    // BF1: Breakfast served radio buttons toggle
    bf1Radios.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.value === 'Yes') {
                bfYesSection.style.display = 'block';
                bfNoSection.style.display = 'none';
                // Clear the BF4 reason textarea
                document.querySelector('textarea[name="form1_breakfast_reason"]').value = '';
            } else {
                bfYesSection.style.display = 'none';
                bfNoSection.style.display = 'block';
                // Clear BF2 and BF3 selections
                document.querySelectorAll('input[name="form1_breakfast_time_feedback"]').forEach(radio => {
                    radio.checked = false;
                });
                document.querySelector('input[name="form1_learners_eating_breakfast"]').value = '';
                document.querySelector('input[name="form1_percentage_eating_breakfast"]').value = '';
                document.getElementById('breakfastCalculation').style.display = 'none';
            }
        });
    });
    
    // Calculate percentage when learners eating breakfast changes
    const learnersEatingInput = document.querySelector('input[name="form1_learners_eating_breakfast"]');
    if (learnersEatingInput) {
        learnersEatingInput.addEventListener('input', calculateBreakfastPercentage);
    }
    
    // Also calculate if NSNP learners changes (from Section A)
    const nsnpLearnersInput = document.querySelector('input[name="form1_nsnp_beneficiaries"]');
    if (nsnpLearnersInput) {
        nsnpLearnersInput.addEventListener('input', function() {
            // Only calculate if breakfast section is active
            const breakfastServed = document.querySelector('input[name="form1_breakfast_served_feedback"]:checked');
            if (breakfastServed && breakfastServed.value === 'Yes') {
                calculateBreakfastPercentage();
            }
        });
    }
    
    // BF2: Breakfast time selection
    const bf2Radios = document.querySelectorAll('input[name="form1_breakfast_time_feedback"]');
    bf2Radios.forEach(radio => {
        radio.addEventListener('change', function() {
            // You can add any additional logic here if needed
            console.log('Breakfast time selected:', this.value);
        });
    });
}

// Initialize breakfast form when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    setupBreakfastForm();
    
    // Also add breakfast data to form submission
    const form1 = document.getElementById('form1');
    if (form1) {
        const originalSubmit = form1.onsubmit;
        
        form1.addEventListener('submit', function(e) {
            // Calculate breakfast percentage before submission
            const breakfastServed = document.querySelector('input[name="form1_breakfast_served_feedback"]:checked');
            if (breakfastServed && breakfastServed.value === 'Yes') {
                const learnersEatingInput = document.querySelector('input[name="form1_learners_eating_breakfast"]');
                const nsnpLearners = getNsnpLearners();
                
                if (learnersEatingInput && nsnpLearners > 0) {
                    const learnersEating = parseInt(learnersEatingInput.value) || 0;
                    const percentage = Math.round((learnersEating / nsnpLearners) * 100);
                    
                    // Update the hidden percentage field
                    const percentageInput = document.querySelector('input[name="form1_percentage_eating_breakfast"]');
                    if (percentageInput) {
                        percentageInput.value = percentage;
                    }
                }
            }
            
            if (originalSubmit) {
                return originalSubmit.call(this, e);
            }
        });
    }
    
    // Helper function to get NSNP learners
    function getNsnpLearners() {
        const nsnpLearnersInput = document.querySelector('input[name="form1_nsnp_beneficiaries"]');
        return nsnpLearnersInput ? parseInt(nsnpLearnersInput.value) || 0 : 0;
    }
});

// FEEDBACK FORM AUTOMATION
function setupFeedbackAutomation() {
    // Get references to checkboxes
    const breakfastNotServedCheckbox = document.getElementById('challenge_breakfast_not_served');
    const breakfastServedCheckbox = document.getElementById('challenge_breakfast_served');
    const breakfastTimeCheckbox = document.getElementById('challenge_breakfast_time');
    
    // Get references to previous breakfast answers
    const breakfastServedRadio = document.querySelector('input[name="form1_breakfast_served_feedback"]:checked');
    const breakfastTimeRadio = document.querySelector('input[name="form1_breakfast_time_feedback"]:checked');
    
    // Function to update checkboxes based on breakfast answers
    function updateFeedbackCheckboxes() {
        const breakfastServed = document.querySelector('input[name="form1_breakfast_served_feedback"]:checked');
        const breakfastTime = document.querySelector('input[name="form1_breakfast_time_feedback"]:checked');
        
        // Auto-check "Breakfast Not Served" if BF1 is "No"
        if (breakfastServed && breakfastServed.value === 'No') {
            if (breakfastNotServedCheckbox) {
                breakfastNotServedCheckbox.checked = true;
                // Focus the corresponding action textarea
                const actionTextarea = document.querySelector('textarea[name="form1_action_breakfast_not_served"]');
                if (actionTextarea) {
                    actionTextarea.focus();
                }
            }
            // Uncheck other breakfast-related checkboxes
            if (breakfastServedCheckbox) breakfastServedCheckbox.checked = false;
            if (breakfastTimeCheckbox) breakfastTimeCheckbox.checked = false;
        }
        
        // Auto-check "Breakfast Served" if BF1 is "Yes"
        if (breakfastServed && breakfastServed.value === 'Yes') {
            if (breakfastServedCheckbox) {
                breakfastServedCheckbox.checked = true;
            }
            // Uncheck "Breakfast Not Served"
            if (breakfastNotServedCheckbox) breakfastNotServedCheckbox.checked = false;
        }
        
        // Auto-check "Time Serving of Breakfast" if BF2 is "After 8:00am"
        if (breakfastTime && breakfastTime.value === 'After 8:00am') {
            if (breakfastTimeCheckbox) {
                breakfastTimeCheckbox.checked = true;
                // Focus the corresponding action textarea
                const actionTextarea = document.querySelector('textarea[name="form1_action_breakfast_time"]');
                if (actionTextarea) {
                    actionTextarea.focus();
                }
            }
        }
    }
    
    // Listen for changes in breakfast form
    const breakfastRadios = document.querySelectorAll('input[name="form1_breakfast_served_feedback"], input[name="form1_breakfast_time_feedback"]');
    breakfastRadios.forEach(radio => {
        radio.addEventListener('change', updateFeedbackCheckboxes);
    });
    
    // Initial update
    setTimeout(updateFeedbackCheckboxes, 500);
    
    // Also listen for form submission to ensure all feedback is captured
    const form1 = document.getElementById('form1');
    if (form1) {
        form1.addEventListener('submit', function(e) {
            // Update checkboxes one final time before submission
            updateFeedbackCheckboxes();
            
            // Validate that if checkboxes are checked, corresponding actions are filled
            const checkboxes = [
                { checkbox: breakfastNotServedCheckbox, textarea: 'form1_action_breakfast_not_served' },
                { checkbox: breakfastServedCheckbox, textarea: 'form1_action_breakfast_served' },
                { checkbox: breakfastTimeCheckbox, textarea: 'form1_action_breakfast_time' }
            ];
            
            let hasError = false;
            checkboxes.forEach(item => {
                if (item.checkbox && item.checkbox.checked) {
                    const textarea = document.querySelector(`textarea[name="${item.textarea}"]`);
                    if (textarea && !textarea.value.trim()) {
                        textarea.style.borderColor = '#ef4444';
                        hasError = true;
                        
                        // Show error message
                        const statusElement = document.getElementById('form1Status');
                        if (statusElement) {
                            statusElement.textContent = 'Please fill in corrective actions for checked challenges';
                            statusElement.className = 'form1-status error';
                        }
                    } else if (textarea) {
                        textarea.style.borderColor = '#d1d5db';
                    }
                }
            });
            
            // Check other comments (not required but good to have)
            const otherComments = document.querySelector('textarea[name="form1_other_comments"]');
            if (otherComments && otherComments.value.trim()) {
                otherComments.style.borderColor = '#d1d5db';
            }
            
            if (hasError) {
                e.preventDefault();
                return false;
            }
        });
    }
}

// Initialize feedback automation when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    setupFeedbackAutomation();
});

// Form 2 specific JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Form 2 calculation functionality
    const form2Table = document.querySelector('#form2 .form-table');
    if (form2Table) {
        form2Table.addEventListener('input', function(e) {
            if (e.target.type === 'number') {
                updateForm2Totals();
            }
        });
    }
    
    // Add row button for Form 2
    const addRowBtn = document.querySelector('#form2 .btn-add-row');
    if (addRowBtn) {
        addRowBtn.addEventListener('click', function() {
            addForm2TableRow();
        });
    }
    
    // Form 2 clear button
    const clearForm2Btn = document.querySelector('#form2 .btn-clear');
    if (clearForm2Btn) {
        clearForm2Btn.addEventListener('click', function() {
            if (confirm('Are you sure you want to clear all form data?')) {
                document.getElementById('form2').reset();
                updateForm2Totals();
            }
        });
    }
    
    // Form 2 submission
    const form2 = document.getElementById('form2');
    if (form2) {
        form2.addEventListener('submit', function(e) {
            e.preventDefault();
            submitForm2();
        });
    }
});

function updateForm2Totals() {
    const rows = document.querySelectorAll('#form2 .form-table tbody tr');
    let grandTotal = 0;
    
    rows.forEach((row, index) => {
        const qty = parseFloat(row.querySelector('input[name$="_qty"]').value) || 0;
        const price = parseFloat(row.querySelector('input[name$="_price"]').value) || 0;
        const total = qty * price;
        
        const totalCell = row.querySelector('.calculated-total');
        if (totalCell) {
            totalCell.textContent = total.toFixed(2);
        }
        
        grandTotal += total;
    });
    
    const grandTotalElement = document.getElementById('grand-total');
    if (grandTotalElement) {
        grandTotalElement.textContent = grandTotal.toFixed(2);
    }
}

function addForm2TableRow() {
    const tbody = document.querySelector('#form2 .form-table tbody');
    const rowCount = tbody.querySelectorAll('tr').length + 1;
    
    const newRow = document.createElement('tr');
    newRow.innerHTML = `
        <td>${rowCount}</td>
        <td><input type="text" name="item${rowCount}_desc" placeholder="Item description"></td>
        <td><input type="number" name="item${rowCount}_qty" min="1" value="1"></td>
        <td><input type="number" name="item${rowCount}_price" min="0" step="0.01"></td>
        <td><span class="calculated-total">0.00</span></td>
    `;
    
    tbody.appendChild(newRow);
}

function submitForm2() {
    // Add your form submission logic here
    console.log('Form 2 submitted');
    alert('Form 2 submitted successfully!');
    // You can add AJAX submission here
}

// Form 1 functionality
document.addEventListener('DOMContentLoaded', function() {
    // Show/hide feeding time section based on A13
    const feedingTodayRadios = document.querySelectorAll('input[name="form1_feeding_today"]');
    const feedingTimeSection = document.getElementById('feedingTimeSection');
    
    feedingTodayRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.value === 'Yes') {
                feedingTimeSection.style.display = 'block';
            } else {
                feedingTimeSection.style.display = 'none';
                // Clear feeding time selection
                document.querySelectorAll('input[name="form1_feeding_time"]').forEach(r => r.checked = false);
            }
        });
    });
    
    // Show/hide garden sections based on E1
    const gardenRadios = document.querySelectorAll('input[name="form1_e1"]');
    const e1NoSection = document.getElementById('e1NoSection');
    const e1YesSection = document.getElementById('e1YesSection');
    
    gardenRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.value === 'Yes') {
                e1YesSection.style.display = 'block';
                e1NoSection.style.display = 'none';
            } else {
                e1YesSection.style.display = 'none';
                e1NoSection.style.display = 'block';
                // Clear E2-E4 selections
                document.querySelectorAll('input[name="form1_e2"], input[name="form1_e3"], input[name="form1_e4"]').forEach(r => r.checked = false);
            }
        });
    });
    
    // Show/hide breakfast sections
    const breakfastRadios = document.querySelectorAll('input[name="form1_breakfast_served_feedback"]');
    const bfYesSection = document.getElementById('bfYesSection');
    const bfNoSection = document.getElementById('bfNoSection');
    
    breakfastRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.value === 'Yes') {
                bfYesSection.style.display = 'block';
                bfNoSection.style.display = 'none';
            } else {
                bfYesSection.style.display = 'none';
                bfNoSection.style.display = 'block';
                // Clear breakfast time selection
                document.querySelectorAll('input[name="form1_breakfast_time_feedback"]').forEach(r => r.checked = false);
            }
        });
    });
    
    // Calculate percentage for food groups
    const foodGroupInputs = document.querySelectorAll('input[name$="_prepared"], input[name$="_should"]');
    foodGroupInputs.forEach(input => {
        input.addEventListener('input', calculateFoodGroupPercentage);
    });
    
    // Calculate breakfast percentage
    const breakfastInputs = document.querySelectorAll('input[name="form1_learners_eating_breakfast"], input[name="form1_nsnp_beneficiaries"]');
    breakfastInputs.forEach(input => {
        input.addEventListener('input', calculateBreakfastPercentage);
    });
    
    // KPI calculations
    setupKpiCalculations();
    
    // Form 1 buttons
    document.getElementById('previewForm1')?.addEventListener('click', previewForm1);
    document.getElementById('submitForm1')?.addEventListener('click', submitForm1);
    document.getElementById('clearForm1')?.addEventListener('click', clearForm1);
});

function calculateFoodGroupPercentage() {
    const groups = ['starch', 'protein', 'veg'];
    
    groups.forEach(group => {
        const preparedInput = document.querySelector(`input[name="form1_${group}_prepared"]`);
        const shouldInput = document.querySelector(`input[name="form1_${group}_should"]`);
        const percentageInput = document.querySelector(`input[name="form1_${group}_percentage"]`);
        
        if (preparedInput && shouldInput && percentageInput) {
            const prepared = parseFloat(preparedInput.value) || 0;
            const should = parseFloat(shouldInput.value) || 0;
            
            if (should > 0) {
                const percentage = (prepared / should) * 100;
                percentageInput.value = Math.min(100, Math.round(percentage * 100) / 100);
            } else {
                percentageInput.value = 0;
            }
        }
    });
}

function calculateBreakfastPercentage() {
    const learnersEating = parseFloat(document.querySelector('input[name="form1_learners_eating_breakfast"]').value) || 0;
    const nsnpLearners = parseFloat(document.querySelector('input[name="form1_nsnp_beneficiaries"]').value) || 0;
    const percentageInput = document.querySelector('input[name="form1_percentage_eating_breakfast"]');
    const calculationDiv = document.getElementById('breakfastCalculation');
    
    if (nsnpLearners > 0) {
        const percentage = (learnersEating / nsnpLearners) * 100;
        percentageInput.value = Math.min(100, Math.round(percentage * 10) / 10);
        
        // Show calculation
        calculationDiv.style.display = 'block';
        document.getElementById('learnersEatingValue').textContent = learnersEating;
        document.getElementById('nsnpLearnersValue').textContent = nsnpLearners;
        document.getElementById('percentageResult').textContent = Math.round(percentage * 10) / 10;
    } else {
        percentageInput.value = 0;
        calculationDiv.style.display = 'none';
    }
}

function setupKpiCalculations() {
    // Calculate section scores
    const sectionBRadios = document.querySelectorAll('input[name^="form1_b"]');
    sectionBRadios.forEach(radio => {
        radio.addEventListener('change', calculateSectionBScores);
    });
    
    const sectionDRadios = document.querySelectorAll('input[name^="form1_d"]');
    sectionDRadios.forEach(radio => {
        radio.addEventListener('change', calculateSectionDScores);
    });
    
    const sectionERadios = document.querySelectorAll('input[name^="form1_e"]');
    sectionERadios.forEach(radio => {
        radio.addEventListener('change', calculateSectionEScores);
    });
    
    // KPI calculations
    const kpiRadios = document.querySelectorAll('input[name^="form1_"]:not([name*="notes"]):not([name*="reason"]):not([name*="explain"]):not([name*="textarea"])');
    kpiRadios.forEach(radio => {
        radio.addEventListener('change', updateKpiScores);
    });
}

function calculateSectionBScores() {
    let score = 0;
    const questions = ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8', 'b9', 'b10'];
    
    questions.forEach(q => {
        const radio = document.querySelector(`input[name="form1_${q}"]:checked`);
        if (radio && radio.value === '1') {
            score++;
        }
    });
    
    document.getElementById('form1SectionBScore').textContent = `${score}/10`;
    document.getElementById('recordKeepingScore').textContent = `${score}/10`;
}

function calculateSectionDScores() {
    let score = 0;
    const questions = Array.from({length: 18}, (_, i) => `d${i + 1}`);
    
    questions.forEach(q => {
        const radio = document.querySelector(`input[name="form1_${q}"]:checked`);
        if (radio) {
            score += parseInt(radio.value) || 0;
        }
    });
    
    document.getElementById('form1SectionDScore').textContent = `${score}/20`;
    document.getElementById('nutritionSafetyScore').textContent = `${score}/20`;
}

function calculateSectionEScores() {
    let score = 0;
    
    // E1
    const e1Radio = document.querySelector('input[name="form1_e1"]:checked');
    if (e1Radio && e1Radio.value === 'Yes') score += 2;
    
    // E2
    const e2Radio = document.querySelector('input[name="form1_e2"]:checked');
    if (e2Radio) {
        if (e2Radio.value === 'Good') score += 4;
        else if (e2Radio.value === 'Average') score += 2;
    }
    
    // E3
    const e3Radio = document.querySelector('input[name="form1_e3"]:checked');
    if (e3Radio) {
        if (e3Radio.value === 'Learners') score += 2;
        else if (e3Radio.value === 'Community') score += 1;
    }
    
    // E4
    const e4Radio = document.querySelector('input[name="form1_e4"]:checked');
    if (e4Radio && e4Radio.value === 'Supplement feeding') score += 2;
    
    document.getElementById('form1SectionEScore').textContent = `${score}/10`;
    document.getElementById('schoolGardensScore').textContent = `${score}/10`;
}

function updateKpiScores() {
    // Time KPI
    const timeRadio = document.querySelector('input[name="form1_feeding_time_feedback"]:checked');
    const timeScore = timeRadio ? parseInt(timeRadio.value) : 0;
    document.getElementById('timeKpiScore').textContent = timeScore;
    
    // Balance KPI
    const balanceRadio = document.querySelector('input[name="form1_food_balance"]:checked');
    const balanceScore = balanceRadio ? parseInt(balanceRadio.value) : 0;
    document.getElementById('balanceKpiScore').textContent = balanceScore;
    
    // Quantity KPIs
    const starchRadio = document.querySelector('input[name="form1_starch_quantity"]:checked');
    const proteinRadio = document.querySelector('input[name="form1_protein_quantity"]:checked');
    const vegRadio = document.querySelector('input[name="form1_veg_quantity"]:checked');
    
    const starchScore = starchRadio ? parseInt(starchRadio.value) : 0;
    const proteinScore = proteinRadio ? parseInt(proteinRadio.value) : 0;
    const vegScore = vegRadio ? parseInt(vegRadio.value) : 0;
    const quantityTotal = starchScore + proteinScore + vegScore;
    
    document.getElementById('starchKpiScore').textContent = starchScore;
    document.getElementById('proteinKpiScore').textContent = proteinScore;
    document.getElementById('vegKpiScore').textContent = vegScore;
    document.getElementById('quantityKpiScore').textContent = quantityTotal;
    
    // Feeding today
    const feedingTodayRadio = document.querySelector('input[name="form1_feeding_today_feedback"]:checked');
    const feedingScore = (feedingTodayRadio && feedingTodayRadio.value === 'Y') ? 1 : 0;
    
    // Calculate total KPI (max 100)
    const totalKpi = (feedingScore > 0 ? timeScore : 0) + balanceScore + quantityTotal;
    document.getElementById('totalKpiScore').textContent = totalKpi;
}

function previewForm1() {
    if (validateForm1()) {
        alert('Form 1 preview generated successfully! All fields are valid.');
        // Here you could implement actual preview functionality
        console.log('Form 1 Data:', collectForm1Data());
    }
}

function submitForm1() {
    if (validateForm1()) {
        const formData = collectForm1Data();
        console.log('Form 1 Data Submitted:', formData);
        alert('Form 1 submitted successfully! Check console for submitted data.');
        // Here you would typically send data to server
    }
}

function clearForm1() {
    if (confirm('Are you sure you want to clear all data in Form 1? This cannot be undone.')) {
        document.getElementById('form1').reset();
        // Reset all calculated fields
        document.querySelectorAll('.score-value').forEach(el => {
            if (el.id.includes('Score')) {
                el.textContent = el.textContent.replace(/\d+/, '0');
            }
        });
        alert('Form 1 has been cleared.');
    }
}

function validateForm1() {
    const requiredFields = document.querySelectorAll('#form1 [required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim() && field.type !== 'radio' && field.type !== 'checkbox') {
            field.style.borderColor = '#ef4444';
            isValid = false;
            
            // Scroll to first error
            if (isValid === false) {
                field.scrollIntoView({ behavior: 'smooth', block: 'center' });
                field.focus();
            }
        } else {
            field.style.borderColor = '#e5e7eb';
        }
    });
    
    // Validate radio groups
    const requiredRadioGroups = ['form1_feeding_today', 'form1_e1'];
    requiredRadioGroups.forEach(groupName => {
        const radios = document.querySelectorAll(`input[name="${groupName}"]`);
        const isChecked = Array.from(radios).some(radio => radio.checked);
        if (!isChecked) {
            isValid = false;
            alert(`Please select an option for ${groupName.replace('form1_', '').toUpperCase()}`);
        }
    });
    
    if (!isValid) {
        alert('Please fill in all required fields marked with *.');
        return false;
    }
    
    return true;
}

function collectForm1Data() {
    const formData = {};
    const form = document.getElementById('form1');
    const formElements = form.elements;
    
    for (let i = 0; i < formElements.length; i++) {
        const element = formElements[i];
        if (element.name) {
            if (element.type === 'radio') {
                if (element.checked) {
                    formData[element.name] = element.value;
                }
            } else if (element.type === 'checkbox') {
                formData[element.name] = element.checked;
            } else {
                formData[element.name] = element.value;
            }
        }
    }
    
    return formData;
}

// Form 2 specific functionality for NSNP Verification Form
function setupForm2Verification() {
    // Calculate totals for grade inputs
    const gradeInputs = document.querySelectorAll('.grade-input');
    
    gradeInputs.forEach(input => {
        input.addEventListener('input', calculateGradeTotals);
    });
    
    // Initial calculation
    calculateGradeTotals();
    
    // Form 2 preview
    document.getElementById('previewForm2')?.addEventListener('click', function() {
        if(validateForm2Verification()) {
            alert('Form 2 preview generated successfully! All fields are valid.');
        }
    });
    
    // Form 2 submission
    document.getElementById('submitForm2')?.addEventListener('click', function() {
        if(validateForm2Verification()) {
            const formData = collectForm2VerificationData();
            console.log('Form 2 Data:', formData);
            alert('NSNP Verification Form submitted successfully! Check console for submitted data.');
        }
    });
    
    // Form 2 clear
    document.getElementById('clearForm2')?.addEventListener('click', function() {
        if(confirm('Are you sure you want to clear all data in Form 2?')) {
            const form = document.querySelector('#form2-content');
            const inputs = form.querySelectorAll('input, textarea, select');
            inputs.forEach(input => {
                if(input.type === 'checkbox' || input.type === 'radio') {
                    input.checked = false;
                } else if(input.type === 'number') {
                    input.value = '0';
                } else {
                    input.value = '';
                }
            });
            calculateGradeTotals();
            alert('Form 2 has been cleared.');
        }
    });
}

function calculateGradeTotals() {
    let totalFemale = 0;
    let totalMale = 0;
    let grandTotal = 0;
    
    // Calculate grade totals
    const grades = ['r', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];
    
    grades.forEach(grade => {
        const femaleInput = document.querySelector(`input[name="form2_gr_${grade}_f"]`);
        const maleInput = document.querySelector(`input[name="form2_gr_${grade}_m"]`);
        
        if(femaleInput && maleInput) {
            const femaleVal = parseInt(femaleInput.value) || 0;
            const maleVal = parseInt(maleInput.value) || 0;
            const gradeTotal = femaleVal + maleVal;
            
            // Update grade total display
            const gradeTotalElement = document.getElementById(`gr_${grade}_total`);
            if(gradeTotalElement) {
                gradeTotalElement.textContent = gradeTotal;
            }
            
            totalFemale += femaleVal;
            totalMale += maleVal;
        }
    });
    
    // Calculate LSEN total
    const lsenFemaleInput = document.querySelector('input[name="form2_lsen_f"]');
    const lsenMaleInput = document.querySelector('input[name="form2_lsen_m"]');
    
    if(lsenFemaleInput && lsenMaleInput) {
        const lsenFemale = parseInt(lsenFemaleInput.value) || 0;
        const lsenMale = parseInt(lsenMaleInput.value) || 0;
        const lsenTotal = lsenFemale + lsenMale;
        
        document.getElementById('lsen_total').textContent = lsenTotal;
        
        totalFemale += lsenFemale;
        totalMale += lsenMale;
    }
    
    // Update totals
    grandTotal = totalFemale + totalMale;
    
    document.getElementById('total_female').textContent = totalFemale;
    document.getElementById('total_male').textContent = totalMale;
    document.getElementById('grand_total').textContent = grandTotal;
}

function validateForm2Verification() {
    const requiredFields = document.querySelectorAll('#form2-content [required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if(!field.value.trim()) {
            field.style.borderColor = '#ef4444';
            isValid = false;
            
            // Scroll to first error
            if(isValid === false) {
                field.scrollIntoView({ behavior: 'smooth', block: 'center' });
                field.focus();
            }
        } else {
            field.style.borderColor = '#e2e8f0';
        }
    });
    
    // Check quintile selection
    const quintileSelected = document.querySelector('input[name="form2_quintile"]:checked');
    if(!quintileSelected) {
        alert('Please select a quintile for your school.');
        return false;
    }
    
    // Check children location selection
    const locationSelected = document.querySelector('input[name="form2_children_location"]:checked');
    if(!locationSelected) {
        alert('Please indicate where the majority of children live.');
        return false;
    }
    
    if(!isValid) {
        alert('Please fill in all required fields marked with *.');
        return false;
    }
    
    return true;
}

function collectForm2VerificationData() {
    const formData = {
        school_info: {},
        learner_counts: {},
        school_details: {},
        facilities: [],
        declarations: {}
    };
    
    // Collect school information
    formData.school_info.school_name = document.getElementById('form2-school-name').value;
    formData.school_info.emis_number = document.getElementById('form2-emis-number').value;
    formData.school_info.district = document.getElementById('form2-district').value;
    formData.school_info.date = document.getElementById('form2-date').value;
    formData.school_info.address = document.getElementById('form2-address').value;
    formData.school_info.code = document.getElementById('form2-code').value;
    
    // Collect learner counts
    const grades = ['r', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];
    grades.forEach(grade => {
        formData.learner_counts[`grade_${grade}`] = {
            female: parseInt(document.querySelector(`input[name="form2_gr_${grade}_f"]`).value) || 0,
            male: parseInt(document.querySelector(`input[name="form2_gr_${grade}_m"]`).value) || 0,
            total: parseInt(document.getElementById(`gr_${grade}_total`).textContent) || 0
        };
    });
    
    formData.learner_counts.lsen = {
        female: parseInt(document.querySelector('input[name="form2_lsen_f"]').value) || 0,
        male: parseInt(document.querySelector('input[name="form2_lsen_m"]').value) || 0,
        total: parseInt(document.getElementById('lsen_total').textContent) || 0
    };
    
    formData.learner_counts.totals = {
        female: parseInt(document.getElementById('total_female').textContent) || 0,
        male: parseInt(document.getElementById('total_male').textContent) || 0,
        grand_total: parseInt(document.getElementById('grand_total').textContent) || 0
    };
    
    // Collect school details
    formData.school_details.school_roll = parseInt(document.getElementById('form2-school-roll').value) || 0;
    formData.school_details.quintile = document.querySelector('input[name="form2_quintile"]:checked')?.value;
    formData.school_details.children_location = document.querySelector('input[name="form2_children_location"]:checked')?.value;
    
    // Collect facilities
    const facilityCheckboxes = document.querySelectorAll('input[name="form2_facilities[]"]:checked');
    facilityCheckboxes.forEach(checkbox => {
        formData.facilities.push(checkbox.value);
    });
    
    // Collect declarations
    formData.declarations.principal = {
        name: document.getElementById('form2-principal-name').value,
        signature: document.getElementById('form2-principal-signature').value,
        contact: document.getElementById('form2-principal-contact').value
    };
    
    formData.declarations.sgb = {
        name: document.getElementById('form2-sgb-name').value,
        signature: document.getElementById('form2-sgb-signature').value,
        contact: document.getElementById('form2-sgb-contact').value
    };
    
    formData.declarations.coordinator = {
        name: document.getElementById('form2-coordinator-name').value,
        signature: document.getElementById('form2-coordinator-signature').value,
        contact: document.getElementById('form2-coordinator-contact').value
    };
    
    return formData;
}

// Initialize Form 2 when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Remove the old Form 2 setup and replace with new one
    const form2Tab = document.querySelector('.form-tab[data-form="form2"]');
    if(form2Tab) {
        form2Tab.addEventListener('click', function() {
            setTimeout(setupForm2Verification, 100);
        });
    }
    
    // Also initialize if Form 2 is active by default
    if(document.querySelector('#form2-content.active')) {
        setTimeout(setupForm2Verification, 500);
    }
});

// Form 2 - NSNP School Feeding Registers Functionality
function setupForm2FeedingRegisters() {
    console.log("Setting up Form 2 Feeding Registers");
    
    // Initialize row counters
    let breakfastRowCount = 1;
    let mainmealRowCount = 1;
    let attendanceRowCount = 1;
    let paymentRowCount = 2; // Starting at 2 since we have 2 initial rows
    
    // Add Breakfast Row functionality
    document.getElementById('addBreakfastRow')?.addEventListener('click', function() {
        breakfastRowCount++;
        const tbody = document.getElementById('breakfast-register-body');
        const newRow = document.createElement('tr');
        newRow.className = 'breakfast-row';
        newRow.innerHTML = `
            <td>Day ${breakfastRowCount}</td>
            <td><input type="date" name="breakfast_date_${breakfastRowCount}" class="form-table-input"></td>
            <td>
                <div style="display: flex; gap: 5px;">
                    <input type="time" name="breakfast_start_${breakfastRowCount}" class="form-table-input" style="width: 45%;" placeholder="Start">
                    <span style="align-self: center;">-</span>
                    <input type="time" name="breakfast_finish_${breakfastRowCount}" class="form-table-input" style="width: 45%;" placeholder="Finish">
                </div>
            </td>
            <td>
                <select name="breakfast_cereal_${breakfastRowCount}" class="form-table-input">
                    <option value="">Select</option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                </select>
            </td>
            <td><input type="number" name="breakfast_learners_${breakfastRowCount}" class="form-table-input" min="0" placeholder="0"></td>
            <td><input type="text" name="breakfast_signature_${breakfastRowCount}" class="form-table-input" placeholder="Initials"></td>
        `;
        tbody.appendChild(newRow);
        updateBreakfastTotals();
    });
    
    // Add Main Meal Row functionality
    document.getElementById('addMainMealRow')?.addEventListener('click', function() {
        mainmealRowCount++;
        const tbody = document.getElementById('mainmeal-register-body');
        const newRow = document.createElement('tr');
        newRow.className = 'mainmeal-row';
        newRow.innerHTML = `
            <td>Day ${mainmealRowCount}</td>
            <td><input type="date" name="mainmeal_date_${mainmealRowCount}" class="form-table-input"></td>
            <td>
                <div style="display: flex; gap: 5px;">
                    <input type="time" name="mainmeal_start_${mainmealRowCount}" class="form-table-input" style="width: 45%;" placeholder="Start">
                    <span style="align-self: center;">-</span>
                    <input type="time" name="mainmeal_finish_${mainmealRowCount}" class="form-table-input" style="width: 45%;" placeholder="Finish">
                </div>
            </td>
            <td style="background: #fee2e2;">
                <input type="text" name="mainmeal_starch_${mainmealRowCount}" class="form-table-input" placeholder="Starch menu">
            </td>
            <td style="background: #dbeafe;">
                <input type="text" name="mainmeal_protein_${mainmealRowCount}" class="form-table-input" placeholder="Protein menu">
            </td>
            <td style="background: #dcfce7;">
                <input type="text" name="mainmeal_veg_${mainmealRowCount}" class="form-table-input" placeholder="Fruit/Veg menu">
            </td>
            <td><input type="number" name="mainmeal_learners_${mainmealRowCount}" class="form-table-input" min="0" placeholder="0"></td>
            <td><textarea name="mainmeal_comments_${mainmealRowCount}" class="form-table-input" style="height: 60px;" placeholder="Comments"></textarea></td>
            <td><input type="text" name="mainmeal_signature_${mainmealRowCount}" class="form-table-input" placeholder="Initials"></td>
        `;
        tbody.appendChild(newRow);
        updateMainMealTotals();
    });
    
    // Add Attendance Row functionality
    document.getElementById('addAttendanceRow')?.addEventListener('click', function() {
        attendanceRowCount++;
        const tbody = document.getElementById('attendance-register-body');
        const newRow = document.createElement('tr');
        newRow.className = 'attendance-row';
        newRow.innerHTML = `
            <td>Day ${attendanceRowCount}</td>
            <td><input type="date" name="attendance_date_${attendanceRowCount}" class="form-table-input"></td>
            <td>
                <select name="attendance_fh1_${attendanceRowCount}" class="form-table-input">
                    <option value="">Select</option>
                    <option value="present">✓ Present</option>
                    <option value="absent">✗ Absent</option>
                </select>
            </td>
            <td>
                <select name="attendance_fh2_${attendanceRowCount}" class="form-table-input">
                    <option value="">Select</option>
                    <option value="present">✓ Present</option>
                    <option value="absent">✗ Absent</option>
                </select>
            </td>
            <td>
                <select name="attendance_fh3_${attendanceRowCount}" class="form-table-input">
                    <option value="">Select</option>
                    <option value="present">✓ Present</option>
                    <option value="absent">✗ Absent</option>
                </select>
            </td>
            <td>
                <select name="attendance_fh4_${attendanceRowCount}" class="form-table-input">
                    <option value="">Select</option>
                    <option value="present">✓ Present</option>
                    <option value="absent">✗ Absent</option>
                </select>
            </td>
            <td>
                <select name="attendance_fh5_${attendanceRowCount}" class="form-table-input">
                    <option value="">Select</option>
                    <option value="present">✓ Present</option>
                    <option value="absent">✗ Absent</option>
                </select>
            </td>
            <td>
                <select name="attendance_fh6_${attendanceRowCount}" class="form-table-input">
                    <option value="">Select</option>
                    <option value="present">✓ Present</option>
                    <option value="absent">✗ Absent</option>
                </select>
            </td>
            <td>
                <select name="attendance_fh7_${attendanceRowCount}" class="form-table-input">
                    <option value="">Select</option>
                    <option value="present">✓ Present</option>
                    <option value="absent">✗ Absent</option>
                </select>
            </td>
            <td><input type="text" name="attendance_signature_${attendanceRowCount}" class="form-table-input" placeholder="Initials"></td>
        `;
        tbody.appendChild(newRow);
        document.getElementById('attendance-days').textContent = attendanceRowCount;
    });
    
    // Add Payment Row functionality
    document.getElementById('addPaymentRow')?.addEventListener('click', function() {
        paymentRowCount++;
        const tbody = document.getElementById('payment-register-body');
        const newRow = document.createElement('tr');
        newRow.className = 'payment-row';
        newRow.innerHTML = `
            <td>${paymentRowCount}</td>
            <td><input type="text" name="vfh_engaged_${paymentRowCount}" class="form-table-input" placeholder="e.g., Cook, Assistant"></td>
            <td><input type="text" name="vfh_name_${paymentRowCount}" class="form-table-input" placeholder="Surname & Initials"></td>
            <td><input type="text" name="vfh_id_${paymentRowCount}" class="form-table-input" placeholder="ID Number"></td>
            <td><input type="text" name="vfh_eft_${paymentRowCount}" class="form-table-input" placeholder="EFT Reference"></td>
            <td><input type="number" name="vfh_amount_${paymentRowCount}" class="form-table-input" min="0" step="0.01" placeholder="0.00"></td>
            <td><input type="text" name="vfh_signature_${paymentRowCount}" class="form-table-input" placeholder="Signature/Initials"></td>
            <td><input type="date" name="vfh_date_${paymentRowCount}" class="form-table-input"></td>
        `;
        tbody.appendChild(newRow);
        document.getElementById('total-vfh').textContent = paymentRowCount;
        updatePaymentTotals();
    });
    
    // Event listeners for real-time calculations
    document.addEventListener('input', function(e) {
        if (e.target.name && e.target.name.includes('breakfast_learners') || e.target.name.includes('breakfast_cereal')) {
            updateBreakfastTotals();
        }
        if (e.target.name && (e.target.name.includes('mainmeal_learners') || 
                              e.target.name.includes('mainmeal_starch') || 
                              e.target.name.includes('mainmeal_protein') || 
                              e.target.name.includes('mainmeal_veg'))) {
            updateMainMealTotals();
        }
        if (e.target.name && e.target.name.includes('vfh_amount')) {
            updatePaymentTotals();
        }
    });
    
    // Initial calculations
    updateBreakfastTotals();
    updateMainMealTotals();
    updatePaymentTotals();
    document.getElementById('attendance-days').textContent = attendanceRowCount;
    document.getElementById('total-vfh').textContent = paymentRowCount;
    
    // Form 2 preview
    document.getElementById('previewForm2')?.addEventListener('click', function() {
        if(validateForm2FeedingRegisters()) {
            alert('Form 2 preview generated successfully! All fields are valid.');
        }
    });
    
    // Form 2 submission
    document.getElementById('submitForm2')?.addEventListener('click', function() {
        if(validateForm2FeedingRegisters()) {
            const formData = collectForm2FeedingRegistersData();
            console.log('Form 2 Data:', formData);
            
            // Save to localStorage
            const form2Submissions = JSON.parse(localStorage.getItem('form2Submissions') || '[]');
            formData.id = Date.now();
            formData.timestamp = new Date().toISOString();
            formData.user = sessionStorage.getItem('currentUser');
            form2Submissions.push(formData);
            localStorage.setItem('form2Submissions', JSON.stringify(form2Submissions));
            
            alert('NSNP Feeding Registers submitted successfully! Data saved locally.');
        }
    });
    
    // Form 2 clear
    document.getElementById('clearForm2')?.addEventListener('click', function() {
        if(confirm('Are you sure you want to clear all data in Form 2?')) {
            // Clear all inputs
            const form = document.querySelector('#form2-content');
            const inputs = form.querySelectorAll('input, textarea, select');
            inputs.forEach(input => {
                if(input.type === 'checkbox' || input.type === 'radio') {
                    input.checked = false;
                } else if(input.type === 'number') {
                    input.value = '';
                } else if(input.type === 'select-one') {
                    input.selectedIndex = 0;
                } else {
                    input.value = '';
                }
            });
            
            // Reset row counts and tables
            breakfastRowCount = 1;
            mainmealRowCount = 1;
            attendanceRowCount = 1;
            paymentRowCount = 2;
            
            // Remove all but first rows
            const breakfastRows = document.querySelectorAll('.breakfast-row');
            breakfastRows.forEach((row, index) => {
                if(index > 0) row.remove();
            });
            
            const mainmealRows = document.querySelectorAll('.mainmeal-row');
            mainmealRows.forEach((row, index) => {
                if(index > 0) row.remove();
            });
            
            const attendanceRows = document.querySelectorAll('.attendance-row');
            attendanceRows.forEach((row, index) => {
                if(index > 0) row.remove();
            });
            
            const paymentRows = document.querySelectorAll('.payment-row');
            paymentRows.forEach((row, index) => {
                if(index > 1) row.remove(); // Keep first 2 rows
            });
            
            // Update totals
            updateBreakfastTotals();
            updateMainMealTotals();
            updatePaymentTotals();
            document.getElementById('attendance-days').textContent = attendanceRowCount;
            document.getElementById('total-vfh').textContent = paymentRowCount;
            
            alert('Form 2 has been cleared.');
        }
    });
}

// Calculate Breakfast Totals
function updateBreakfastTotals() {
    const breakfastRows = document.querySelectorAll('.breakfast-row');
    let cerealDays = 0;
    let totalLearners = 0;
    
    breakfastRows.forEach(row => {
        const cerealSelect = row.querySelector('select[name^="breakfast_cereal"]');
        const learnersInput = row.querySelector('input[name^="breakfast_learners"]');
        
        if(cerealSelect && cerealSelect.value === 'yes') {
            cerealDays++;
        }
        
        if(learnersInput && learnersInput.value) {
            totalLearners += parseInt(learnersInput.value) || 0;
        }
    });
    
    document.getElementById('breakfast-cereal-days').textContent = cerealDays;
    document.getElementById('breakfast-total-learners').textContent = totalLearners;
}

// Calculate Main Meal Totals
function updateMainMealTotals() {
    const mainmealRows = document.querySelectorAll('.mainmeal-row');
    let completeMenuDays = 0;
    let totalLearners = 0;
    
    mainmealRows.forEach(row => {
        const starchInput = row.querySelector('input[name^="mainmeal_starch"]');
        const proteinInput = row.querySelector('input[name^="mainmeal_protein"]');
        const vegInput = row.querySelector('input[name^="mainmeal_veg"]');
        const learnersInput = row.querySelector('input[name^="mainmeal_learners"]');
        
        // Check if all menu items are filled
        if(starchInput?.value && proteinInput?.value && vegInput?.value) {
            completeMenuDays++;
        }
        
        if(learnersInput && learnersInput.value) {
            totalLearners += parseInt(learnersInput.value) || 0;
        }
    });
    
    document.getElementById('mainmeal-complete-days').textContent = completeMenuDays;
    document.getElementById('mainmeal-total-learners').textContent = totalLearners;
}

// Calculate Payment Totals
function updatePaymentTotals() {
    const paymentRows = document.querySelectorAll('.payment-row');
    let totalAmount = 0;
    
    paymentRows.forEach(row => {
        const amountInput = row.querySelector('input[name^="vfh_amount"]');
        if(amountInput && amountInput.value) {
            totalAmount += parseFloat(amountInput.value) || 0;
        }
    });
    
    document.getElementById('total-payment-amount').textContent = totalAmount.toFixed(2);
}

// Validate Form 2
function validateForm2FeedingRegisters() {
    const requiredFields = document.querySelectorAll('#form2-content [required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if(!field.value.trim()) {
            field.style.borderColor = '#ef4444';
            isValid = false;
            
            // Scroll to first error
            if(isValid === false) {
                field.scrollIntoView({ behavior: 'smooth', block: 'center' });
                field.focus();
            }
        } else {
            field.style.borderColor = '#e2e8f0';
        }
    });
    
    // Additional validation for at least one day of feeding
    const breakfastDates = document.querySelectorAll('input[name^="breakfast_date"]');
    const mainmealDates = document.querySelectorAll('input[name^="mainmeal_date"]');
    
    let hasBreakfastData = false;
    let hasMainMealData = false;
    
    breakfastDates.forEach(input => {
        if(input.value) hasBreakfastData = true;
    });
    
    mainmealDates.forEach(input => {
        if(input.value) hasMainMealData = true;
    });
    
    if(!hasBreakfastData && !hasMainMealData) {
        alert('Please enter at least one day of feeding data (breakfast or main meal).');
        return false;
    }
    
    if(!isValid) {
        alert('Please fill in all required fields marked with *.');
        return false;
    }
    
    return true;
}

// Collect Form 2 Data
function collectForm2FeedingRegistersData() {
    const formData = {
        school_info: {},
        breakfast_register: [],
        mainmeal_register: [],
        attendance_register: [],
        payment_register: [],
        totals: {}
    };
    
    // Collect school information
    formData.school_info.emis_number = document.getElementById('form2-emis-number').value;
    formData.school_info.school_name = document.getElementById('form2-school-name').value;
    formData.school_info.district = document.getElementById('form2-district').value;
    formData.school_info.contact = document.getElementById('form2-contact').value;
    formData.school_info.month = document.getElementById('form2-month').value;
    
    // Collect breakfast register data
    const breakfastRows = document.querySelectorAll('.breakfast-row');
    breakfastRows.forEach((row, index) => {
        const breakfastData = {
            day: index + 1,
            date: row.querySelector(`input[name="breakfast_date_${index + 1}"]`)?.value || '',
            start_time: row.querySelector(`input[name="breakfast_start_${index + 1}"]`)?.value || '',
            finish_time: row.querySelector(`input[name="breakfast_finish_${index + 1}"]`)?.value || '',
            cereal_served: row.querySelector(`select[name="breakfast_cereal_${index + 1}"]`)?.value || '',
            learners_fed: parseInt(row.querySelector(`input[name="breakfast_learners_${index + 1}"]`)?.value) || 0,
            signature: row.querySelector(`input[name="breakfast_signature_${index + 1}"]`)?.value || ''
        };
        
        if(breakfastData.date) {
            formData.breakfast_register.push(breakfastData);
        }
    });
    
    // Collect main meal register data
    const mainmealRows = document.querySelectorAll('.mainmeal-row');
    mainmealRows.forEach((row, index) => {
        const mainmealData = {
            day: index + 1,
            date: row.querySelector(`input[name="mainmeal_date_${index + 1}"]`)?.value || '',
            start_time: row.querySelector(`input[name="mainmeal_start_${index + 1}"]`)?.value || '',
            finish_time: row.querySelector(`input[name="mainmeal_finish_${index + 1}"]`)?.value || '',
            starch_menu: row.querySelector(`input[name="mainmeal_starch_${index + 1}"]`)?.value || '',
            protein_menu: row.querySelector(`input[name="mainmeal_protein_${index + 1}"]`)?.value || '',
            veg_menu: row.querySelector(`input[name="mainmeal_veg_${index + 1}"]`)?.value || '',
            learners_fed: parseInt(row.querySelector(`input[name="mainmeal_learners_${index + 1}"]`)?.value) || 0,
            comments: row.querySelector(`textarea[name="mainmeal_comments_${index + 1}"]`)?.value || '',
            signature: row.querySelector(`input[name="mainmeal_signature_${index + 1}"]`)?.value || ''
        };
        
        if(mainmealData.date) {
            formData.mainmeal_register.push(mainmealData);
        }
    });
    
    // Collect attendance register data
    const attendanceRows = document.querySelectorAll('.attendance-row');
    attendanceRows.forEach((row, index) => {
        const attendanceData = {
            day: index + 1,
            date: row.querySelector(`input[name="attendance_date_${index + 1}"]`)?.value || '',
            fh1: row.querySelector(`select[name="attendance_fh1_${index + 1}"]`)?.value || '',
            fh2: row.querySelector(`select[name="attendance_fh2_${index + 1}"]`)?.value || '',
            fh3: row.querySelector(`select[name="attendance_fh3_${index + 1}"]`)?.value || '',
            fh4: row.querySelector(`select[name="attendance_fh4_${index + 1}"]`)?.value || '',
            fh5: row.querySelector(`select[name="attendance_fh5_${index + 1}"]`)?.value || '',
            fh6: row.querySelector(`select[name="attendance_fh6_${index + 1}"]`)?.value || '',
            fh7: row.querySelector(`select[name="attendance_fh7_${index + 1}"]`)?.value || '',
            signature: row.querySelector(`input[name="attendance_signature_${index + 1}"]`)?.value || ''
        };
        
        if(attendanceData.date) {
            formData.attendance_register.push(attendanceData);
        }
    });
    
    // Collect payment register data
    const paymentRows = document.querySelectorAll('.payment-row');
    paymentRows.forEach((row, index) => {
        const paymentData = {
            number: index + 1,
            engaged: row.querySelector(`input[name="vfh_engaged_${index + 1}"]`)?.value || '',
            name: row.querySelector(`input[name="vfh_name_${index + 1}"]`)?.value || '',
            id_number: row.querySelector(`input[name="vfh_id_${index + 1}"]`)?.value || '',
            eft_reference: row.querySelector(`input[name="vfh_eft_${index + 1}"]`)?.value || '',
            amount: parseFloat(row.querySelector(`input[name="vfh_amount_${index + 1}"]`)?.value) || 0,
            signature: row.querySelector(`input[name="vfh_signature_${index + 1}"]`)?.value || '',
            date_received: row.querySelector(`input[name="vfh_date_${index + 1}"]`)?.value || ''
        };
        
        if(paymentData.name || paymentData.id_number) {
            formData.payment_register.push(paymentData);
        }
    });
    
    // Calculate totals
    formData.totals = {
        breakfast_days: formData.breakfast_register.length,
        breakfast_cereal_days: formData.breakfast_register.filter(day => day.cereal_served === 'yes').length,
        breakfast_total_learners: formData.breakfast_register.reduce((sum, day) => sum + (day.learners_fed || 0), 0),
        mainmeal_days: formData.mainmeal_register.length,
        mainmeal_complete_days: formData.mainmeal_register.filter(day => day.starch_menu && day.protein_menu && day.veg_menu).length,
        mainmeal_total_learners: formData.mainmeal_register.reduce((sum, day) => sum + (day.learners_fed || 0), 0),
        attendance_days: formData.attendance_register.length,
        total_vfh: formData.payment_register.length,
        total_payment_amount: formData.payment_register.reduce((sum, vfh) => sum + (vfh.amount || 0), 0)
    };
    
    return formData;
}

// Initialize Form 2 when loaded
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on Form 2 and initialize
    const form2Tab = document.querySelector('.form-tab[data-form="form2"]');
    if(form2Tab) {
        form2Tab.addEventListener('click', function() {
            // Small delay to ensure DOM is ready
            setTimeout(setupForm2FeedingRegisters, 100);
        });
    }
    
    // Also initialize if Form 2 is active by default (when page loads)
    const form2Content = document.getElementById('form2-content');
    if(form2Content && form2Content.classList.contains('active')) {
        setTimeout(setupForm2FeedingRegisters, 500);
    }
});

// Add CSS for form table inputs
const style = document.createElement('style');
style.textContent = `
    .form-table-input {
        width: 100%;
        padding: 8px;
        border: 1px solid #e2e8f0;
        border-radius: 4px;
        font-size: 13px;
        box-sizing: border-box;
    }
    
    .form-table-input:focus {
        outline: none;
        border-color: #4f46e5;
        box-shadow: 0 0 0 2px rgba(79, 70, 229, 0.1);
    }
    
    .form-table select.form-table-input {
        background-color: white;
    }
    
    .form-table textarea.form-table-input {
        resize: vertical;
        min-height: 40px;
    }
`;
document.head.appendChild(style);

// Form 3 - NSNP Verification Form Functionality
function setupForm3Verification() {
    console.log("Setting up Form 3 Verification Form");
    
    // Calculate grade totals automatically
    const gradeInputs = document.querySelectorAll('#form3-content input[type="number"]');
    
    gradeInputs.forEach(input => {
        input.addEventListener('input', calculateForm3Totals);
    });
    
    // Initial calculation
    calculateForm3Totals();
    
    // Form 3 preview
    document.getElementById('previewForm3')?.addEventListener('click', function() {
        if(validateForm3Verification()) {
            alert('Form 3 preview generated successfully! All fields are valid.');
        }
    });
    
    // Form 3 submission
    document.getElementById('submitForm3')?.addEventListener('click', function() {
        if(validateForm3Verification()) {
            const formData = collectForm3VerificationData();
            console.log('Form 3 Data:', formData);
            
            // Save to localStorage
            const form3Submissions = JSON.parse(localStorage.getItem('form3Submissions') || '[]');
            formData.id = Date.now();
            formData.timestamp = new Date().toISOString();
            formData.user = sessionStorage.getItem('currentUser');
            form3Submissions.push(formData);
            localStorage.setItem('form3Submissions', JSON.stringify(form3Submissions));
            
            alert('NSNP Verification Form submitted successfully! Data saved locally.');
        }
    });
    
    // Form 3 clear
    document.getElementById('clearForm3')?.addEventListener('click', function() {
        if(confirm('Are you sure you want to clear all data in Form 3?')) {
            // Clear all inputs
            const form = document.querySelector('#form3-content');
            const inputs = form.querySelectorAll('input, textarea, select');
            inputs.forEach(input => {
                if(input.type === 'checkbox' || input.type === 'radio') {
                    input.checked = false;
                } else if(input.type === 'number') {
                    input.value = '0';
                } else {
                    input.value = '';
                }
            });
            
            // Reset totals
            calculateForm3Totals();
            
            alert('Form 3 has been cleared.');
        }
    });
}

// Calculate Form 3 Totals
function calculateForm3Totals() {
    let totalFemale = 0;
    let totalMale = 0;
    
    // Calculate totals for each grade
    for(let i = 1; i <= 12; i++) {
        const femaleInput = document.querySelector(`input[name="form3_grade${i}_female"]`);
        const maleInput = document.querySelector(`input[name="form3_grade${i}_male"]`);
        
        if(femaleInput && maleInput) {
            const femaleVal = parseInt(femaleInput.value) || 0;
            const maleVal = parseInt(maleInput.value) || 0;
            const gradeTotal = femaleVal + maleVal;
            
            // Update individual grade total
            const gradeTotalElement = document.getElementById(`grade${i}_total`);
            if(gradeTotalElement) {
                gradeTotalElement.textContent = gradeTotal;
            }
            
            totalFemale += femaleVal;
            totalMale += maleVal;
        }
    }
    
    // Update overall totals
    const grandTotal = totalFemale + totalMale;
    
    document.getElementById('total_female_all').textContent = totalFemale;
    document.getElementById('total_male_all').textContent = totalMale;
    document.getElementById('grand_total_all').textContent = grandTotal;
}

// Validate Form 3
function validateForm3Verification() {
    const requiredFields = document.querySelectorAll('#form3-content [required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if(!field.value.trim()) {
            field.style.borderColor = '#ef4444';
            isValid = false;
            
            // Scroll to first error
            if(isValid === false) {
                field.scrollIntoView({ behavior: 'smooth', block: 'center' });
                field.focus();
            }
        } else {
            field.style.borderColor = '#e2e8f0';
        }
    });
    
    // Check quintile selection
    const quintileSelected = document.querySelector('input[name="form3_quintile"]:checked');
    if(!quintileSelected) {
        alert('Please select a quintile for your school.');
        return false;
    }
    
    // Check learner location selection
    const locationSelected = document.querySelector('input[name="form3_learner_location"]:checked');
    if(!locationSelected) {
        alert('Please indicate where the majority of learners live.');
        return false;
    }
    
    if(!isValid) {
        alert('Please fill in all required fields marked with *.');
        return false;
    }
    
    return true;
}

// Collect Form 3 Data
function collectForm3VerificationData() {
    const formData = {
        school_info: {},
        learner_counts: {},
        addresses: {},
        school_details: {},
        facilities: [],
        officials: {}
    };
    
    // Collect school information
    formData.school_info.school_name = document.getElementById('form3-school-name').value;
    formData.school_info.emis_number = document.getElementById('form3-emis-number').value;
    formData.school_info.district = document.getElementById('form3-district').value;
    formData.school_info.date = document.getElementById('form3-date').value;
    
    // Collect learner counts
    formData.learner_counts = {};
    for(let i = 1; i <= 12; i++) {
        formData.learner_counts[`grade_${i}`] = {
            female: parseInt(document.querySelector(`input[name="form3_grade${i}_female"]`)?.value) || 0,
            male: parseInt(document.querySelector(`input[name="form3_grade${i}_male"]`)?.value) || 0,
            total: parseInt(document.getElementById(`grade${i}_total`)?.textContent) || 0
        };
    }
    
    // Calculate totals
    formData.learner_counts.totals = {
        female: parseInt(document.getElementById('total_female_all').textContent) || 0,
        male: parseInt(document.getElementById('total_male_all').textContent) || 0,
        grand_total: parseInt(document.getElementById('grand_total_all').textContent) || 0
    };
    
    // Collect addresses
    formData.addresses.postal_address = document.getElementById('form3-postal-address').value;
    formData.addresses.physical_address = document.getElementById('form3-physical-address').value;
    
    // Collect school details
    formData.school_details.quintile = document.querySelector('input[name="form3_quintile"]:checked')?.value;
    formData.school_details.learner_location = document.querySelector('input[name="form3_learner_location"]:checked')?.value;
    
    // Collect facilities
    const facilityCheckboxes = document.querySelectorAll('#form3-content input[name="form3_facilities[]"]:checked');
    facilityCheckboxes.forEach(checkbox => {
        formData.facilities.push(checkbox.value);
    });
    
    // Collect official details
    formData.officials.principal = {
        name: document.getElementById('form3-principal-name').value,
        contact: document.getElementById('form3-principal-contact').value,
        email: document.getElementById('form3-principal-email').value || ''
    };
    
    formData.officials.coordinator = {
        name: document.getElementById('form3-coordinator-name').value,
        contact: document.getElementById('form3-coordinator-contact').value,
        email: document.getElementById('form3-coordinator-email').value || ''
    };
    
    return formData;
}

// Initialize Form 3 when loaded
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on Form 3 and initialize
    const form3Tab = document.querySelector('.form-tab[data-form="form3"]');
    if(form3Tab) {
        form3Tab.addEventListener('click', function() {
            // Small delay to ensure DOM is ready
            setTimeout(setupForm3Verification, 100);
        });
    }
    
    // Also initialize if Form 3 is active by default (when page loads)
    const form3Content = document.getElementById('form3-content');
    if(form3Content && form3Content.classList.contains('active')) {
        setTimeout(setupForm3Verification, 500);
    }
});
// Form 1 - GP MONITORING TOOL Functionality
function setupForm1MonitoringTool() {
    console.log("Setting up Form 1 Monitoring Tool");
    
    // ===== SECTION A2: FEEDING OF MAIN MEAL =====
    // A13: Show/hide sections based on feeding today
    const feedingRadios = document.querySelectorAll('input[name="form1_feeding_today"]');
    const feedingNoSection = document.getElementById('feedingNoSection');
    const feedingTimeSection = document.getElementById('feedingTimeSection');
    
    feedingRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.value === 'Yes') {
                feedingNoSection.style.display = 'none';
                feedingTimeSection.style.display = 'block';
            } else {
                feedingNoSection.style.display = 'block';
                feedingTimeSection.style.display = 'none';
                // Clear time selections
                document.querySelectorAll('input[name="form1_feeding_time"]').forEach(r => r.checked = false);
            }
        });
    });
    
    // ===== SECTION B: RECORD KEEPING =====
    // Calculate Section B score automatically
    const sectionBRadios = document.querySelectorAll('input[name^="form1_b"]');
    sectionBRadios.forEach(radio => {
        radio.addEventListener('change', calculateSectionBScore);
    });
    
    // ===== SECTION C: CALCULATION PAGE =====
    // Calculate percentages and totals automatically
    const calculationInputs = document.querySelectorAll('input[name$="_prepared"], input[name$="_should"], input[name$="_groups"]');
    calculationInputs.forEach(input => {
        input.addEventListener('input', function() {
            calculatePercentages();
            calculateFoodGroupsTotal();
        });
    });
    
    // ===== SECTION D: NUTRITION EDUCATION =====
    // Calculate Section D score automatically
    const sectionDRadios = document.querySelectorAll('input[name^="form1_d"]');
    sectionDRadios.forEach(radio => {
        radio.addEventListener('change', calculateSectionDScore);
    });
    
    // S3: Show reason textarea if No
    const s3Radios = document.querySelectorAll('input[name="form1_s3"]');
    const coaNoSection = document.getElementById('coaNoSection');
    
    s3Radios.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.value === 'N') {
                coaNoSection.style.display = 'block';
            } else {
                coaNoSection.style.display = 'none';
            }
        });
    });
    
    // ===== SECTION E: SCHOOL FOOD GARDENS =====
    // E1: Show/hide garden sections
    const e1Radios = document.querySelectorAll('input[name="form1_e1"]');
    const e1NoSection = document.getElementById('e1NoSection');
    const e1YesSection = document.getElementById('e1YesSection');
    
    e1Radios.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.value === 'Yes') {
                e1YesSection.style.display = 'block';
                e1NoSection.style.display = 'none';
                // Clear the "No" reason textarea
                document.querySelector('textarea[name="form1_e1_reason"]').value = '';
            } else {
                e1YesSection.style.display = 'none';
                e1NoSection.style.display = 'block';
                // Clear E2-E4 selections
                document.querySelectorAll('input[name="form1_e2"]').forEach(r => r.checked = false);
                document.querySelectorAll('input[name="form1_e3"]').forEach(r => r.checked = false);
                document.querySelectorAll('input[name="form1_e4"]').forEach(r => r.checked = false);
                document.querySelector('textarea[name="form1_e3_explain"]').value = '';
            }
            calculateSectionEScore();
        });
    });
    
    // Calculate Section E score automatically
    const sectionERadios = document.querySelectorAll('input[name^="form1_e"]');
    sectionERadios.forEach(radio => {
        radio.addEventListener('change', calculateSectionEScore);
    });
    
    // ===== FEEDBACK FORM =====
    // Show/hide time KPI based on feeding today
    const feedbackFeedingRadios = document.querySelectorAll('input[name="form1_feeding_today_feedback"]');
    const timeKpiSection = document.getElementById('timeKpiSection');
    
    feedbackFeedingRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.value === 'Y') {
                timeKpiSection.style.display = 'block';
            } else {
                timeKpiSection.style.display = 'none';
                // Clear time selections
                document.querySelectorAll('input[name="form1_feeding_time_feedback"]').forEach(r => r.checked = false);
            }
            calculateKPIScores();
        });
    });
    
    // Calculate KPI scores automatically
    const kpiRadios = document.querySelectorAll('input[name^="form1_"]');
    kpiRadios.forEach(radio => {
        if (radio.name.includes('feedback') || 
            radio.name.includes('quantity') || 
            radio.name.includes('balance') || 
            radio.name.includes('feeding_today_feedback') ||
            radio.name.includes('feeding_time_feedback')) {
            radio.addEventListener('change', calculateKPIScores);
        }
    });
    
    // ===== FORM BUTTONS =====
    // Preview button
    document.getElementById('previewForm1')?.addEventListener('click', function() {
        if (validateForm1()) {
            alert('Form 1 preview generated successfully! All fields are valid.');
        }
    });
    
    // Submit button
    document.getElementById('submitForm1')?.addEventListener('click', function() {
        if (validateForm1()) {
            const formData = collectForm1Data();
            console.log('Form 1 Data:', formData);
            
            // Save to localStorage
            const form1Submissions = JSON.parse(localStorage.getItem('form1Submissions') || '[]');
            formData.id = Date.now();
            formData.timestamp = new Date().toISOString();
            formData.user = sessionStorage.getItem('currentUser');
            form1Submissions.push(formData);
            localStorage.setItem('form1Submissions', JSON.stringify(form1Submissions));
            
            alert('GP Monitoring Tool submitted successfully! Data saved locally.');
        }
    });
    
    // Clear button
    document.getElementById('clearForm1')?.addEventListener('click', function() {
        if (confirm('Are you sure you want to clear all data in Form 1?')) {
            // Clear all inputs
            const form = document.querySelector('#form1-content form');
            const inputs = form.querySelectorAll('input, textarea, select');
            inputs.forEach(input => {
                if (input.type === 'checkbox' || input.type === 'radio') {
                    input.checked = false;
                } else if (input.type === 'number') {
                    input.value = input.name.includes('_percentage') ? '0' : '';
                } else {
                    input.value = '';
                }
            });
            
            // Reset sections
            feedingNoSection.style.display = 'none';
            feedingTimeSection.style.display = 'none';
            e1YesSection.style.display = 'none';
            e1NoSection.style.display = 'none';
            coaNoSection.style.display = 'none';
            timeKpiSection.style.display = 'none';
            
            // Reset scores
            calculateSectionBScore();
            calculateSectionDScore();
            calculateSectionEScore();
            calculatePercentages();
            calculateFoodGroupsTotal();
            calculateKPIScores();
            
            alert('Form 1 has been cleared.');
        }
    });
    
    // ===== INITIAL CALCULATIONS =====
    // Initial calculations
    calculateSectionBScore();
    calculateSectionDScore();
    calculateSectionEScore();
    calculatePercentages();
    calculateFoodGroupsTotal();
    calculateKPIScores();
    
    // Populate feedback scores
    setTimeout(() => {
        document.getElementById('recordKeepingScore').textContent = 
            document.getElementById('form1SectionBScore').textContent;
        document.getElementById('nutritionSafetyScore').textContent = 
            document.getElementById('form1SectionDScore').textContent;
        document.getElementById('schoolGardensScore').textContent = 
            document.getElementById('form1SectionEScore').textContent;
    }, 100);
}

// ===== CALCULATION FUNCTIONS =====

// Calculate Section B Score
function calculateSectionBScore() {
    let score = 0;
    const bQuestions = ['form1_b1', 'form1_b2', 'form1_b3', 'form1_b4', 'form1_b5', 
                       'form1_b6', 'form1_b7', 'form1_b8', 'form1_b9', 'form1_b10'];
    
    bQuestions.forEach(questionName => {
        const selectedRadio = document.querySelector(`input[name="${questionName}"]:checked`);
        if (selectedRadio && selectedRadio.value !== '0') {
            score += parseInt(selectedRadio.value);
        }
    });
    
    const scoreElement = document.getElementById('form1SectionBScore');
    if (scoreElement) {
        scoreElement.textContent = score + ' / 10';
    }
    
    // Update feedback form
    document.getElementById('recordKeepingScore').textContent = score + ' / 10';
    
}