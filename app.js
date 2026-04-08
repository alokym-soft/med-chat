// Medical Clinic Chat Assistant - Main Application Logic

class ChatAssistant {
    constructor() {
        this.currentState = FLOWS.GREETING;
        this.conversationHistory = [];
        this.selectedDoctor = null;
        this.bookingData = {};
        
        this.initializeElements();
        this.attachEventListeners();
        this.startConversation();
    }

    initializeElements() {
        this.chatLauncher = document.getElementById('chatLauncher');
        this.chatPanel = document.getElementById('chatPanel');
        this.minimizeButton = document.getElementById('minimizeButton');
        this.chatMessages = document.getElementById('chatMessages');
        this.chatInput = document.getElementById('chatInput');
        this.sendButton = document.getElementById('sendButton');
        this.chatInputContainer = document.getElementById('chatInputContainer');
    }

    attachEventListeners() {
        this.chatLauncher.addEventListener('click', () => this.toggleChat());
        this.minimizeButton.addEventListener('click', () => this.toggleChat());
        this.sendButton.addEventListener('click', () => this.handleSendMessage());
        this.chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleSendMessage();
        });
    }

    toggleChat() {
        this.chatPanel.classList.toggle('active');
        this.chatLauncher.classList.toggle('active');
    }

    startConversation() {
        setTimeout(() => {
            this.addAssistantMessage(MESSAGES.greeting.text);
            
            if (MESSAGES.greeting.showDisclaimer) {
                setTimeout(() => {
                    this.addDisclaimerMessage(MESSAGES.disclaimer.text);
                    setTimeout(() => {
                        this.showQuickActions(MESSAGES.greeting.actions);
                    }, 800);
                }, 1000);
            } else {
                setTimeout(() => {
                    this.showQuickActions(MESSAGES.greeting.actions);
                }, 800);
            }
        }, 500);
    }

    addMessage(content, type = 'assistant') {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;
        
        const messageContent = document.createElement('div');
        messageContent.className = 'message-content';
        messageContent.textContent = content;
        
        messageDiv.appendChild(messageContent);
        this.chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
    }

    addAssistantMessage(text) {
        this.addMessage(text, 'assistant');
    }

    addUserMessage(text) {
        this.addMessage(text, 'user');
    }

    addDisclaimerMessage(text) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message assistant';
        
        const disclaimer = document.createElement('div');
        disclaimer.className = 'disclaimer';
        disclaimer.textContent = text;
        
        messageDiv.appendChild(disclaimer);
        this.chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
    }

    showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message assistant typing-message';
        typingDiv.innerHTML = `
            <div class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        `;
        this.chatMessages.appendChild(typingDiv);
        this.scrollToBottom();
        return typingDiv;
    }

    removeTypingIndicator(typingDiv) {
        if (typingDiv && typingDiv.parentNode) {
            typingDiv.parentNode.removeChild(typingDiv);
        }
    }

    showQuickActions(actions) {
        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'quick-actions';
        
        actions.forEach(action => {
            const button = document.createElement('button');
            button.className = 'quick-action-btn';
            button.textContent = action.label;
            button.onclick = () => this.handleQuickAction(action);
            actionsDiv.appendChild(button);
        });
        
        const lastMessage = this.chatMessages.lastElementChild;
        lastMessage.appendChild(actionsDiv);
        this.scrollToBottom();
    }

    handleQuickAction(action) {
        // Remove all quick action buttons
        const allActions = this.chatMessages.querySelectorAll('.quick-actions');
        allActions.forEach(actions => actions.remove());
        
        this.addUserMessage(action.label);
        
        const typing = this.showTypingIndicator();
        
        setTimeout(() => {
            this.removeTypingIndicator(typing);
            this.processAction(action.value);
        }, 800 + Math.random() * 400);
    }

    processAction(actionValue) {
        switch(actionValue) {
            case 'back_pain':
                this.handleBackPain();
                break;
            case 'back_severe':
                this.handleBackPainSevere();
                break;
            case 'back_chronic':
                this.handleBackPainChronic();
                break;
            case 'back_rehab':
                this.handleBackPainRehab();
                break;
            case 'consultation':
                this.handleConsultation();
                break;
            case 'doctor_selection':
                this.handleDoctorSelection();
                break;
            case 'doctor_cat_back':
            case 'doctor_cat_rehab':
            case 'doctor_cat_neuro':
            case 'doctor_cat_child':
                this.handleDoctorCategory(actionValue);
                break;
            case 'prices':
                this.handlePrices();
                break;
            case 'service_algology':
            case 'service_neurosurgery':
            case 'service_rehabilitation':
                this.handleServiceSelection(actionValue);
                break;
            case 'back_to_start':
                this.handleBackToStart();
                break;
            default:
                console.log('Unknown action:', actionValue);
        }
    }

    handleBackPain() {
        this.addAssistantMessage(MESSAGES.back_pain.text);
        setTimeout(() => {
            this.showQuickActions(MESSAGES.back_pain.actions);
        }, 600);
    }

    handleBackPainSevere() {
        this.selectedDoctor = DOCTORS.yeroshkin;
        this.addAssistantMessage(MESSAGES.back_severe.text);
        setTimeout(() => {
            this.showDoctorCard(this.selectedDoctor);
            setTimeout(() => {
                this.showBookingPrompt();
            }, 600);
        }, 600);
    }

    handleBackPainChronic() {
        this.selectedDoctor = DOCTORS.mishkur;
        this.addAssistantMessage(MESSAGES.back_chronic.text);
        setTimeout(() => {
            this.showDoctorCard(this.selectedDoctor);
            setTimeout(() => {
                this.showBookingPrompt();
            }, 600);
        }, 600);
    }

    handleBackPainRehab() {
        this.selectedDoctor = DOCTORS.murdugov;
        this.addAssistantMessage(MESSAGES.back_rehab.text);
        setTimeout(() => {
            this.showDoctorCard(this.selectedDoctor);
            setTimeout(() => {
                this.showBookingPrompt();
            }, 600);
        }, 600);
    }

    handleConsultation() {
        this.addAssistantMessage(MESSAGES.consultation.text);
        setTimeout(() => {
            this.showQuickActions(MESSAGES.consultation.actions);
        }, 600);
    }

    handleServiceSelection(service) {
        const serviceKey = service.replace('service_', '');
        const message = MESSAGES[service];
        
        this.addAssistantMessage(message.text);
        
        if (message.doctor) {
            this.selectedDoctor = DOCTORS[message.doctor];
            setTimeout(() => {
                this.showDoctorCard(this.selectedDoctor);
                setTimeout(() => {
                    this.showBookingPrompt();
                }, 600);
            }, 600);
        }
    }

    handleDoctorSelection() {
        this.addAssistantMessage(MESSAGES.doctor_selection.text);
        setTimeout(() => {
            this.showQuickActions(MESSAGES.doctor_selection.actions);
        }, 600);
    }

    handleDoctorCategory(category) {
        const message = MESSAGES[category];
        this.addAssistantMessage(message.text);
        
        setTimeout(() => {
            message.doctors.forEach((doctorId, index) => {
                setTimeout(() => {
                    this.showDoctorCard(DOCTORS[doctorId], true);
                }, index * 300);
            });
        }, 600);
    }

    handlePrices() {
        this.addAssistantMessage(MESSAGES.prices.text);
        setTimeout(() => {
            this.showPriceList();
            setTimeout(() => {
                this.showQuickActions(MESSAGES.prices.actions);
            }, 600);
        }, 600);
    }

    handleBackToStart() {
        this.currentState = FLOWS.GREETING;
        this.selectedDoctor = null;
        this.addAssistantMessage('Повертаємось на початок. Чим можу допомогти?');
        setTimeout(() => {
            this.showQuickActions(MESSAGES.greeting.actions);
        }, 600);
    }

    showDoctorCard(doctor, selectable = false) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message assistant';
        
        const cardHTML = `
            <div class="doctor-inline-card">
                <div class="doctor-inline-header">
                    <div class="doctor-inline-avatar">${doctor.initials}</div>
                    <div class="doctor-inline-info">
                        <h4>${doctor.name}</h4>
                        <p>${doctor.specialization}</p>
                        <p class="experience">${doctor.experience}</p>
                    </div>
                </div>
                ${selectable ? `<button class="doctor-select-btn" onclick="chatApp.selectDoctor('${doctor.id}')">Обрати цього лікаря</button>` : ''}
            </div>
        `;
        
        messageDiv.innerHTML = cardHTML;
        this.chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
    }

    selectDoctor(doctorId) {
        this.selectedDoctor = DOCTORS[doctorId];
        this.addUserMessage(`Обираю ${this.selectedDoctor.name}`);
        
        const typing = this.showTypingIndicator();
        setTimeout(() => {
            this.removeTypingIndicator(typing);
            this.addAssistantMessage(`Чудовий вибір! ${this.selectedDoctor.name} — досвідчений спеціаліст.`);
            setTimeout(() => {
                this.showBookingPrompt();
            }, 600);
        }, 800);
    }

    showPriceList() {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message assistant';
        
        let priceHTML = '<div class="price-list">';
        PRICES.forEach(price => {
            priceHTML += `
                <div class="price-item">
                    <span class="price-item-name">${price.name}</span>
                    <span class="price-item-value">${price.price}</span>
                </div>
            `;
        });
        priceHTML += '<div class="price-note">* Демо-дані для прототипу</div>';
        priceHTML += '</div>';
        
        messageDiv.innerHTML = priceHTML;
        this.chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
    }

    showBookingPrompt() {
        this.addAssistantMessage(MESSAGES.booking_prompt.text);
        setTimeout(() => {
            this.showBookingForm();
        }, 600);
    }

    showBookingForm() {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message assistant';
        
        const formHTML = `
            <form class="booking-form" id="bookingForm">
                <div class="form-group">
                    <label class="form-label">Ваше ім'я *</label>
                    <input type="text" class="form-input" name="name" required placeholder="Введіть ім'я">
                </div>
                <div class="form-group">
                    <label class="form-label">Телефон *</label>
                    <input type="tel" class="form-input" name="phone" required placeholder="+380">
                </div>
                <div class="form-group">
                    <label class="form-label">Лікар</label>
                    <select class="form-select" name="doctor">
                        ${this.selectedDoctor ? 
                            `<option value="${this.selectedDoctor.id}">${this.selectedDoctor.name}</option>` :
                            `<option value="">Оберіть лікаря</option>
                             <option value="yeroshkin">Єрошкін О.А. - Нейрохірург</option>
                             <option value="mishkur">Мішкур В.І. - Вертебролог</option>
                             <option value="murdugov">Мурдугов В.В. - Реабілітолог</option>
                             <option value="rakhman">Рахман П.М. - Дитячий ортопед</option>`
                        }
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Коментар (необов'язково)</label>
                    <textarea class="form-textarea" name="comment" placeholder="Опишіть ваш випадок..."></textarea>
                </div>
                <button type="submit" class="form-submit">Відправити заявку</button>
            </form>
        `;
        
        messageDiv.innerHTML = formHTML;
        this.chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
        
        // Attach form submit handler
        const form = document.getElementById('bookingForm');
        form.addEventListener('submit', (e) => this.handleBookingSubmit(e));
    }

    handleBookingSubmit(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        
        this.bookingData = {
            name: formData.get('name'),
            phone: formData.get('phone'),
            doctor: formData.get('doctor'),
            comment: formData.get('comment')
        };
        
        // Remove form
        e.target.closest('.message').remove();
        
        this.addUserMessage('Заявка відправлена');
        
        const typing = this.showTypingIndicator();
        setTimeout(() => {
            this.removeTypingIndicator(typing);
            this.showSuccessState();
        }, 1000);
    }

    showSuccessState() {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message assistant';
        
        const successHTML = `
            <div class="success-state">
                <div class="success-icon">${MESSAGES.success.icon}</div>
                <h3>${MESSAGES.success.text}</h3>
                <p>${MESSAGES.success.subtext}</p>
            </div>
        `;
        
        messageDiv.innerHTML = successHTML;
        this.chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
        
        // Option to start over
        setTimeout(() => {
            this.addAssistantMessage('Бажаєте щось ще?');
            setTimeout(() => {
                this.showQuickActions([
                    { label: 'Повернутись на початок', value: 'back_to_start' }
                ]);
            }, 600);
        }, 2000);
    }

    handleSendMessage() {
        const message = this.chatInput.value.trim();
        if (!message) return;
        
        this.addUserMessage(message);
        this.chatInput.value = '';
        
        // Simple keyword matching for free-text input
        const typing = this.showTypingIndicator();
        setTimeout(() => {
            this.removeTypingIndicator(typing);
            this.handleFreeTextInput(message.toLowerCase());
        }, 800);
    }

    handleFreeTextInput(text) {
        // Simple keyword-based routing
        if (text.includes('спин') || text.includes('біль') || text.includes('болить')) {
            this.handleBackPain();
        } else if (text.includes('ціна') || text.includes('цін') || text.includes('вартість')) {
            this.handlePrices();
        } else if (text.includes('лікар') || text.includes('доктор')) {
            this.handleDoctorSelection();
        } else if (text.includes('запис') || text.includes('консультац')) {
            this.handleConsultation();
        } else {
            this.addAssistantMessage('Вибачте, я не зовсім зрозумів ваш запит. Спробуйте, будь ласка, обрати один з варіантів нижче:');
            setTimeout(() => {
                this.showQuickActions(MESSAGES.greeting.actions);
            }, 600);
        }
    }

    scrollToBottom() {
        setTimeout(() => {
            this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
        }, 100);
    }
}

// Prevent body scroll when chat is open on mobile
function preventBodyScroll() {
    const chatPanel = document.getElementById('chatPanel');
    const chatLauncher = document.getElementById('chatLauncher');
    
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.attributeName === 'class') {
                if (chatPanel.classList.contains('active') && window.innerWidth <= 768) {
                    document.body.style.overflow = 'hidden';
                } else {
                    document.body.style.overflow = '';
                }
            }
        });
    });
    
    observer.observe(chatPanel, { attributes: true });
}

// Initialize the chat application
let chatApp;
document.addEventListener('DOMContentLoaded', () => {
    chatApp = new ChatAssistant();
    preventBodyScroll();
});
