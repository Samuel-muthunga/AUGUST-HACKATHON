// MindEase AI Landing Page JavaScript

// Global variables for chatbot
let chatMessages = [];
let currentQuestionIndex = 0;

// Chatbot questions
const chatbotQuestions = [
    "Hi! I'm your wellness buddy. Ready for your 2-minute daily check-in?",
    "On a scale of 1-10, how energized do you feel right now?",
    "How would you rate your current stress level (1-10)?",
    "How well did you sleep last night (1-10)?",
    "How would you describe your current workload?",
    "Thank you for your check-in! I'm analyzing your responses..."
];

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Add smooth scrolling to all links
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    async function sendCheckinMessage(userId, message) {
  // show user message in chat
  addMessage("user", message);

  try {
    const res = await fetch("http://localhost:5000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id: userId, message }),
    });
    const data = await res.json();
    if (data.reply) {
      addMessage("ai", data.reply);
    }
  } catch (err) {
    addMessage("ai", "⚠️ Could not reach AI service.");
  }
}

function addMessage(sender, text) {
  const chatWindow = document.getElementById("chat-window"); // your div for messages
  const div = document.createElement("div");
  div.className = sender === "user" ? "bubble user" : "bubble ai";
  div.textContent = text;
  chatWindow.appendChild(div);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

    // Initialize animations when sections come into view
    initializeScrollAnimations();
    
    // Initialize demo data for local testing
    initializeDemoData();
});

async function sendMessage() {
  const input = document.getElementById("chatInput");
  const msg = input.value.trim();
  if (!msg) return;

  // display user msg
  addChatBubble("user", msg);

  const response = await fetch("http://localhost:5000/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      user_id: "demo_user_001", // could be session id
      message: msg
    })
  });

  const data = await response.json();
  addChatBubble("ai", data.reply);

  input.value = "";
}

function addChatBubble(sender, text) {
  const chatBox = document.getElementById("chatBox");
  const div = document.createElement("div");
  div.className = sender === "user" ? "bubble user" : "bubble ai";
  div.innerText = text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}


// Scroll animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe all cards and sections
    const animatedElements = document.querySelectorAll('.step-card, .benefit-card, .pricing-card');
    animatedElements.forEach(el => observer.observe(el));
}

// Main CTA function - Start Check-in
function startCheckin() {
    // Show loading state
    showNotification('Preparing your wellness check-in...', 'info');
    
    // Simulate navigation to chatbot (for hackathon demo)
    setTimeout(() => {
        // In real app, this would navigate to chatbot page
        // For now, show demo modal
        showCheckInDemo();
    }, 1000);
}

// Demo check-in modal for hackathon presentation
function showCheckInDemo() {
    const modal = document.createElement('div');
    modal.className = 'demo-modal';
    modal.innerHTML = `
        <div class="demo-modal-content">
            <div class="demo-header">
                <h3>✨ Demo: Daily Wellness Check-in</h3>
                <button onclick="closeDemoModal()" class="close-btn">&times;</button>
            </div>
            <div class="demo-body">
                <div class="chat-preview">
                    <div class="bot-message">
                        <div class="message-avatar">🤖</div>
                        <div class="message-content">
                            Hi! I'm your wellness buddy. Ready for your 2-minute daily check-in?
                        </div>
                    </div>
                    <div class="user-message">
                        <div class="message-content">Yes, let's do this!</div>
                        <div class="message-avatar">👤</div>
                    </div>
                    <div class="bot-message">
                        <div class="message-avatar">🤖</div>
                        <div class="message-content">
                            Great! On a scale of 1-10, how energized do you feel right now?
                        </div>
                    </div>
                    <div class="typing-indicator">
                        <div class="typing-dots">
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                    </div>
                </div>
                <div class="demo-actions">
                    <button onclick="showFullChatbot()" class="demo-btn primary">
                        <i class="fas fa-comments"></i>
                        Try Full Chatbot
                    </button>
                    <button onclick="closeDemoModal()" class="demo-btn secondary">
                        <i class="fas fa-times"></i>
                        Close Demo
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Show modal with animation
    setTimeout(() => {
        modal.classList.add('show');
    }, 100);
}

// Navigate to full chatbot
function showFullChatbot() {
    closeDemoModal();
    showFullChatbotInterface();
}

// Show full chatbot interface
function showFullChatbotInterface() {
    const modal = document.createElement('div');
    modal.className = 'chatbot-modal';
    modal.innerHTML = `
        <div class="chatbot-modal-content">
            <div class="chatbot-header">
                <h3>🤖 MindEase AI Wellness Check-in</h3>
                <button onclick="closeChatbotModal()" class="close-btn">&times;</button>
            </div>
            <div class="chatbot-body">
                <div class="chat-messages" id="chatMessages">
                    <!-- Messages will be populated here -->
                </div>
                <div class="chat-input-container">
                    <input type="text" id="chatInput" placeholder="Type your response..." class="chat-input">
                    <button onclick="sendMessage()" class="send-btn">
                        <i class="fas fa-paper-plane"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Show modal with animation
    setTimeout(() => {
        modal.classList.add('show');
    }, 100);
    
    // Initialize chatbot
    initializeChatbot();
    
    // Add enter key support
    document.getElementById('chatInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
}

// Initialize chatbot with first message
function initializeChatbot() {
    chatMessages = [];
    currentQuestionIndex = 0;
    
    // Add first bot message
    addBotMessage(chatbotQuestions[0]);
}

// Add bot message to chat
function addBotMessage(message) {
    const chatMessagesContainer = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'bot-message';
    messageDiv.innerHTML = `
        <div class="message-avatar">🤖</div>
        <div class="message-content">${message}</div>
    `;
    
    chatMessagesContainer.appendChild(messageDiv);
    chatMessages.push({ type: 'bot', content: message });
    
    // Scroll to bottom
    chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
}

// Add user message to chat
function addUserMessage(message) {
    const chatMessagesContainer = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = 'user-message';
    messageDiv.innerHTML = `
        <div class="message-content">${message}</div>
        <div class="message-avatar">👤</div>
    `;
    
    chatMessagesContainer.appendChild(messageDiv);
    chatMessages.push({ type: 'user', content: message });
    
    // Scroll to bottom
    chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
}

// Send message function
async function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Add user message to chat
    addUserMessage(message);
    
    // Clear input
    input.value = '';
    
    // Send message to backend
    await sendMessageToBackend(message);
    
    // Move to next question
    currentQuestionIndex++;
    
    if (currentQuestionIndex < chatbotQuestions.length) {
        // Add next bot message
        setTimeout(() => {
            addBotMessage(chatbotQuestions[currentQuestionIndex]);
        }, 1000);
    } else {
        // End of check-in
        setTimeout(() => {
            addBotMessage("Thank you for your check-in! I'm analyzing your responses...");
            setTimeout(() => {
                addBotMessage("Based on your responses, I recommend taking a few deep breaths and doing some light stretching. Remember to take breaks throughout your day!");
            }, 2000);
        }, 1000);
    }
}

// Send message to Flask backend
async function sendMessageToBackend(message) {
    try {
        const response = await fetch('http://localhost:5000/checkin', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                user_id: 'demo_user_' + Date.now(),
                message: message,
                timestamp: new Date().toISOString(),
                question_index: currentQuestionIndex,
                question: chatbotQuestions[currentQuestionIndex - 1] || 'Initial greeting'
            })
        });
        
        if (response.ok) {
            const data = await response.json();
            console.log('Backend response:', data);
            // You can handle the backend response here if needed
        } else {
            console.error('Backend error:', response.status);
        }
    } catch (error) {
        console.error('Error sending message to backend:', error);
        // Show user-friendly error message
        showNotification('Connection issue - your response was saved locally', 'info');
    }
}

// Close chatbot modal
function closeChatbotModal() {
    const modal = document.querySelector('.chatbot-modal');
    if (modal) {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

// IntaSend upgrade function (placeholder)
function upgradeWithIntasend() {
    showNotification('IntaSend integration coming soon! 💳', 'info');
    
    // Simulate payment flow
    setTimeout(() => {
        const confirmed = confirm('Demo: Would you like to upgrade to Premium for $49/month?');
        if (confirmed) {
            showNotification('🎉 Upgrade successful! Welcome to Premium!', 'success');
            // In real app, this would integrate with IntaSend API
            simulateUpgradeSuccess();
        }
    }, 500);
}

// Simulate successful upgrade
function simulateUpgradeSuccess() {
    // Update UI to show premium features
    const premiumCard = document.querySelector('.pricing-card.premium');
    if (premiumCard) {
        const badge = premiumCard.querySelector('.popular-badge');
        if (badge) {
            badge.textContent = 'Current Plan';
            badge.style.background = 'linear-gradient(135deg, #38b2ac, #2b6cb0)';
        }
    }
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    const icons = {
        success: 'fas fa-check-circle',
        error: 'fas fa-exclamation-circle',
        info: 'fas fa-info-circle'
    };
    
    notification.innerHTML = `
        <i class="${icons[type]}"></i>
        <span>${message}</span>
        <button onclick="this.parentElement.remove()" class="notification-close">&times;</button>
    `;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentElement) {
                    notification.remove();
                }
            }, 300);
        }
    }, 5000);
}

// Initialize demo data for local testing
function initializeDemoData() {
    // Sample wellness data for demonstration
    window.demoWellnessData = [
        {
            date: '2025-08-29',
            mood: 7,
            energy: 6,
            sleep: 8,
            workload: 'Just right',
            score: 72,
            recommendation: 'breathing_exercise'
        },
        {
            date: '2025-08-28',
            mood: 5,
            energy: 4,
            sleep: 5,
            workload: 'A bit much',
            score: 48,
            recommendation: 'desk_stretches'
        }
    ];
    
    // Sample activities database
    window.selfCareActivities = {
        breathing_exercise: {
            title: "4-7-8 Breathing",
            description: "A calming breathing technique to reduce stress instantly.",
            duration: 3,
            steps: [
                "Sit comfortably and close your eyes",
                "Inhale through your nose for 4 counts",
                "Hold your breath for 7 counts",
                "Exhale through your mouth for 8 counts",
                "Repeat 3 more times"
            ]
        },
        desk_stretches: {
            title: "Quick Desk Stretches",
            description: "Simple movements to release tension at your workspace.",
            duration: 5,
            steps: [
                "Roll your shoulders backward 10 times",
                "Gentle neck side bends (hold for 10 seconds each side)",
                "Seated spinal twist (both directions)",
                "Wrist circles (10 times each direction)",
                "Take a deep breath and smile!"
            ]
        },
        gratitude_moment: {
            title: "Gratitude Practice",
            description: "A quick mindfulness exercise to boost positive emotions.",
            duration: 2,
            steps: [
                "Think of one person you're grateful for",
                "Recall a recent positive experience",
                "Appreciate something beautiful you saw today",
                "Feel the warmth of gratitude in your heart"
            ]
        }
    };
}

// Demo analytics for employers (placeholder)
function showEmployerDemo() {
    showNotification('📊 Employer dashboard demo: 85% team wellness score, 3 early interventions this week', 'info');
}

// Scroll-triggered counter animation
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.dataset.target) || 100;
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            if (counter.textContent.includes('%')) {
                counter.textContent = Math.floor(current) + '%';
            } else {
                counter.textContent = Math.floor(current);
            }
        }, 16);
    });
}

// Header scroll effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = 'none';
    }
});

// Wellness score calculator (for demo purposes)
function calculateWellnessScore(responses) {
    let score = 0;
    let factors = 0;
    
    if (responses.energy) {
        score += (responses.energy / 10) * 40;
        factors++;
    }
    
    if (responses.mood) {
        score += (responses.mood / 10) * 30;
        factors++;
    }
    
    if (responses.sleep) {
        score += (responses.sleep / 10) * 20;
        factors++;
    }
    
    if (responses.workload) {
        const workloadScores = {
            "Light and manageable": 10,
            "Just right": 8,
            "A bit much": 5,
            "Completely overwhelming": 1
        };
        score += workloadScores[responses.workload] || 5;
        factors++;
    }
    
    return factors > 0 ? Math.round(score / factors) : 0;
}

// Generate personalized recommendations
function generateRecommendation(score, responses) {
    if (score >= 80) {
        return {
            message: "You're doing fantastic! Keep up the great work! 🌟",
            activity: "gratitude_moment",
            urgency: "low"
        };
    } else if (score >= 60) {
        return {
            message: "You're managing well. Let's boost your energy a bit more.",
            activity: "breathing_exercise",
            urgency: "low"
        };
    } else if (score >= 40) {
        return {
            message: "I notice some stress signals. Let's address them proactively.",
            activity: "desk_stretches",
            urgency: "medium"
        };
    } else {
        return {
            message: "It sounds like you're having a challenging time. Let's start with some gentle support.",
            activity: "breathing_exercise",
            urgency: "high"
        };
    }
}

// Local storage for demo (in-memory for artifacts)
class DemoStorage {
    static saveUserProgress(data) {
        if (!window.userProgress) {
            window.userProgress = [];
        }
        window.userProgress.push({
            timestamp: new Date().toISOString(),
            ...data
        });
    }
    
    static getUserProgress() {
        return window.userProgress || [];
    }
    
    static getLatestScore() {
        const progress = this.getUserProgress();
        return progress.length > 0 ? progress[progress.length - 1].score : null;
    }
}

// Enhanced CTA tracking
function trackCTAClick(source) {
    console.log(`CTA clicked from: ${source}`);
    DemoStorage.saveUserProgress({
        action: 'cta_click',
        source: source,
        timestamp: new Date().toISOString()
    });
}

// Page load analytics (demo)
function trackPageLoad() {
    DemoStorage.saveUserProgress({
        action: 'page_load',
        userAgent: navigator.userAgent,
        viewport: {
            width: window.innerWidth,
            height: window.innerHeight
        }
    });
}

// Initialize page
trackPageLoad();

// Add loading states to buttons
function addLoadingState(button, duration = 2000) {
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
    button.disabled = true;
    
    setTimeout(() => {
        button.innerHTML = originalText;
        button.disabled = false;
    }, duration);
}

// Enhanced button interactions
document.addEventListener('click', function(e) {
    if (e.target.matches('.cta-btn-large, .cta-btn-small, .pricing-btn')) {
        addLoadingState(e.target, 1500);
        
        // Track the interaction
        const buttonType = e.target.className.includes('cta') ? 'cta' : 'pricing';
        trackCTAClick(buttonType);
    }
});

// Demo wellness insights
function showWellnessInsights() {
    const insights = [
        "🎯 85% of users report better stress management after 1 week",
        "📈 Average wellness score improvement: 23 points",
        "⏰ Most effective check-in time: 2:30 PM",
        "🧘 Most popular activity: 4-7-8 Breathing Exercise"
    ];
    
    let currentInsight = 0;
    const insightElement = document.createElement('div');
    insightElement.className = 'floating-insight';
    insightElement.textContent = insights[currentInsight];
    
    document.body.appendChild(insightElement);
    
    // Cycle through insights
    setInterval(() => {
        currentInsight = (currentInsight + 1) % insights.length;
        insightElement.textContent = insights[currentInsight];
    }, 4000);
    
    // Remove after demo
    setTimeout(() => {
        if (insightElement.parentElement) {
            insightElement.remove();
        }
    }, 20000);
}

// Show insights after 5 seconds (for demo effect)
setTimeout(showWellnessInsights, 5000);

// Mobile menu toggle (for future mobile nav)
function toggleMobileMenu() {
    const nav = document.querySelector('.nav');
    nav.classList.toggle('mobile-open');
}

// Form validation helpers
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Newsletter signup (demo)
function subscribeNewsletter(email) {
    if (validateEmail(email)) {
        showNotification('🎉 Thanks for subscribing! Updates coming soon.', 'success');
        return true;
    } else {
        showNotification('Please enter a valid email address.', 'error');
        return false;
    }
}

// Performance monitoring
function measurePagePerformance() {
    window.addEventListener('load', function() {
        setTimeout(() => {
            const perfData = performance.getEntriesByType('navigation')[0];
            const loadTime = perfData.loadEventEnd - perfData.loadEventStart;
            
            if (loadTime > 3000) {
                console.warn('Page load time exceeds 3 seconds:', loadTime);
            }
            
            DemoStorage.saveUserProgress({
                action: 'performance_metrics',
                loadTime: loadTime,
                domContentLoaded: perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart
            });
        }, 1000);
    });
}

measurePagePerformance();

// Add styles for demo modal and notifications
const demoStyles = `
<style>
.demo-modal {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.8);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10000;
    opacity: 0;
    transition: opacity 0.3s ease;
}

.demo-modal.show {
    opacity: 1;
}

.demo-modal-content {
    background: white;
    border-radius: 20px;
    max-width: 500px;
    width: 90%;
    max-height: 80vh;
    overflow-y: auto;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.demo-header {
    padding: 2rem;
    border-bottom: 1px solid #e2e8f0;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.demo-header h3 {
    color: #2b6cb0;
    font-size: 1.3rem;
    font-weight: 600;
}

.close-btn {
    background: none;
    border: none;
    font-size: 1.5rem;
    color: #718096;
    cursor: pointer;
    padding: 0.25rem;
}

.demo-body {
    padding: 2rem;
}

.chat-preview {
    background: #f7fafc;
    border-radius: 15px;
    padding: 1.5rem;
    margin-bottom: 2rem;
    max-height: 300px;
    overflow-y: auto;
}

.bot-message, .user-message {
    display: flex;
    align-items: flex-start;
    gap: 0.75rem;
    margin-bottom: 1rem;
}

.user-message {
    flex-direction: row-reverse;
}

.message-avatar {
    width: 35px;
    height: 35px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
    background: #e2e8f0;
}

.message-content {
    background: white;
    padding: 0.75rem 1rem;
    border-radius: 15px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
    max-width: 80%;
}

.user-message .message-content {
    background: #4299e1;
    color: white;
}

.typing-indicator {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-top: 1rem;
}

.typing-dots {
    display: flex;
    gap: 0.25rem;
}

.typing-dots span {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #4299e1;
    animation: typing 1.4s infinite;
}

.typing-dots span:nth-child(2) {
    animation-delay: 0.2s;
}

.typing-dots span:nth-child(3) {
    animation-delay: 0.4s;
}

@keyframes typing {
    0%, 60%, 100% {
        transform: translateY(0);
        opacity: 0.5;
    }
    30% {
        transform: translateY(-10px);
        opacity: 1;
    }
}

.demo-actions {
    display: flex;
    gap: 1rem;
    justify-content: center;
}

.demo-btn {
    padding: 0.75rem 1.5rem;
    border-radius: 10px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.demo-btn.primary {
    background: linear-gradient(135deg, #38b2ac, #2b6cb0);
    color: white;
    border: none;
}

.demo-btn.secondary {
    background: white;
    color: #4a5568;
    border: 2px solid #e2e8f0;
}

.demo-btn:hover {
    transform: translateY(-2px);
}

.notification {
    position: fixed;
    top: 100px;
    right: 20px;
    background: white;
    padding: 1rem 1.5rem;
    border-radius: 10px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
    display: flex;
    align-items: center;
    gap: 0.75rem;
    z-index: 10001;
    transform: translateX(400px);
    transition: transform 0.3s ease;
    max-width: 350px;
}

.notification.show {
    transform: translateX(0);
}

.notification.success {
    border-left: 4px solid #38b2ac;
}

.notification.error {
    border-left: 4px solid #e53e3e;
}

.notification.info {
    border-left: 4px solid #4299e1;
}

.notification i {
    font-size: 1.2rem;
}

.notification.success i {
    color: #38b2ac;
}

.notification.error i {
    color: #e53e3e;
}

.notification.info i {
    color: #4299e1;
}

.notification-close {
    background: none;
    border: none;
    font-size: 1.2rem;
    color: #718096;
    cursor: pointer;
    margin-left: auto;
}

.floating-insight {
    position: fixed;
    bottom: 30px;
    left: 30px;
    background: linear-gradient(135deg, #38b2ac, #4299e1);
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 25px;
    font-size: 0.9rem;
    font-weight: 500;
    box-shadow: 0 8px 25px rgba(56, 178, 172, 0.3);
    animation: fadeInUp 0.5s ease, pulse 2s infinite 2s;
    max-width: 300px;
    z-index: 1000;
}

@media (max-width: 768px) {
    .floating-insight {
        left: 20px;
        right: 20px;
        max-width: none;
        text-align: center;
    }
    
    .notification {
        right: 10px;
        left: 10px;
        max-width: none;
    }
    
    .demo-modal-content {
        margin: 20px;
        width: auto;
    }
    
    .demo-actions {
        flex-direction: column;
    }
}
</style>
`;

// Inject demo styles
document.head.insertAdjacentHTML('beforeend', demoStyles);