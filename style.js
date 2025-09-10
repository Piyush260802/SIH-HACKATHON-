// Navigation and Section Management
function showSection(sectionId) {
    // Smooth scroll to section
    document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
}

// Assessment Navigation
let currentStep = 1;

function nextStep(step) {
    if (step < 3) {
        document.getElementById(`step${step}`).classList.remove('active');
        document.getElementById(`step${step + 1}`).classList.add('active');
        
        // Update step indicators
        document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
        document.querySelector(`.step[data-step="${step + 1}"]`).classList.add('active');
        
        currentStep = step + 1;
    }
}

function prevStep(step) {
    if (step > 1) {
        document.getElementById(`step${step}`).classList.remove('active');
        document.getElementById(`step${step - 1}`).classList.add('active');
        
        // Update step indicators
        document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
        document.querySelector(`.step[data-step="${step - 1}"]`).classList.add('active');
        
        currentStep = step - 1;
    }
}

function submitAssessment() {
    alert('Assessment submitted successfully! Your personalized career report will be generated shortly.');
    // Reset to first step
    document.getElementById(`step${currentStep}`).classList.remove('active');
    document.getElementById('step1').classList.add('active');
    document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
    document.querySelector('.step[data-step="1"]').classList.add('active');
    currentStep = 1;
    
    // Reset form
    document.querySelector('.assessment-form').reset();
}

// Career Modal Functions
function showCareerDetail(careerId) {
    const modal = document.getElementById('career-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    const modalSalary = document.getElementById('modal-salary');
    const modalGrowth = document.getElementById('modal-growth');
    const modalEducation = document.getElementById('modal-education');
    const modalSkills = document.getElementById('modal-skills');
    const modalJobs = document.getElementById('modal-jobs');
    
    // Career data (in a real app, this would come from an API)
    const careerData = {
        'software-developer': {
            title: 'Software Developer',
            description: 'Software developers design, create, and maintain computer programs and applications. They work with various programming languages to build software solutions for businesses and consumers.',
            salary: '₹3,00,000 - ₹15,00,000 per year',
            growth: 'High demand with 25% projected growth',
            education: ['Bachelor\'s degree in Computer Science', 'Diploma in Software Engineering', 'Certification courses'],
            skills: ['Programming', 'Problem-solving', 'Communication', 'Teamwork', 'Analytical thinking'],
            jobs: ['Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'DevOps Engineer', 'Mobile App Developer']
        },
        'data-scientist': {
            title: 'Data Scientist',
            description: 'Data scientists analyze complex data to uncover patterns, trends, and insights that help organizations make better decisions. They use statistical methods, machine learning, and programming skills.',
            salary: '₹5,00,000 - ₹25,00,000 per year',
            growth: 'Very high demand with 30% projected growth',
            education: ['Bachelor\'s degree in Mathematics/Statistics', 'Master\'s in Data Science', 'PhD for research roles'],
            skills: ['Statistics', 'Machine Learning', 'Python/R', 'Data Visualization', 'Critical Thinking'],
            jobs: ['Data Analyst', 'Machine Learning Engineer', 'Business Intelligence Analyst', 'Research Scientist']
        },
        'content-creator': {
            title: 'Content Creator',
            description: 'Content creators develop and produce digital content for various platforms including YouTube, Instagram, TikTok, and blogs. They conceptualize, create, and distribute engaging content to build audiences.',
            salary: '₹2,00,000 - ₹50,00,000 per year (highly variable)',
            growth: 'Growing field with increasing opportunities',
            education: ['Bachelor\'s degree in Media/Communications', 'Digital Marketing courses', 'Self-taught skills'],
            skills: ['Creativity', 'Video Editing', 'Social Media', 'Storytelling', 'Marketing'],
            jobs: ['YouTuber', 'Social Media Influencer', 'Podcaster', 'Blogger', 'Brand Ambassador']
        },
        'game-developer': {
            title: 'Game Developer',
            description: 'Game developers design and create video games for various platforms including PC, consoles, and mobile devices. They work on gameplay mechanics, graphics, sound, and user interfaces.',
            salary: '₹3,00,000 - ₹20,00,000 per year',
            growth: 'High growth with increasing demand for mobile and VR games',
            education: ['Bachelor\'s degree in Game Design', 'Computer Science with specialization', 'Art/Animation degrees'],
            skills: ['Programming', 'Game Design', '3D Modeling', 'Animation', 'Creativity'],
            jobs: ['Game Programmer', 'Game Designer', 'Level Designer', 'UI/UX Designer', 'Game Tester']
        },
        'ux-designer': {
            title: 'UX Designer',
            description: 'UX designers create user-friendly interfaces for digital products by understanding user needs and behaviors. They conduct research, create wireframes, and design intuitive user experiences.',
            salary: '₹4,00,000 - ₹18,00,000 per year',
            growth: 'High growth with increasing focus on user experience',
            education: ['Bachelor\'s degree in Design', 'Human-Computer Interaction', 'Psychology with design focus'],
            skills: ['User Research', 'Wireframing', 'Prototyping', 'Visual Design', 'Psychology'],
            jobs: ['UI Designer', 'Interaction Designer', 'Product Designer', 'Information Architect']
        },
        'digital-marketer': {
            title: 'Digital Marketer',
            description: 'Digital marketers promote products and services through online channels including social media, email, search engines, and websites. They analyze data to optimize marketing campaigns.',
            salary: '₹3,00,000 - ₹15,00,000 per year',
            growth: 'Growing field with increasing digital presence',
            education: ['Bachelor\'s degree in Marketing', 'Digital Marketing certifications', 'MBA in Marketing'],
            skills: ['SEO/SEM', 'Social Media', 'Analytics', 'Content Marketing', 'Email Marketing'],
            jobs: ['SEO Specialist', 'Social Media Manager', 'PPC Specialist', 'Content Marketer', 'Marketing Analyst']
        }
    };
    
    const data = careerData[careerId];
    if (data) {
        modalTitle.textContent = data.title;
        modalDescription.textContent = data.description;
        modalSalary.textContent = data.salary;
        modalGrowth.textContent = data.growth;
        
        // Update education list
        modalEducation.innerHTML = '';
        data.education.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            modalEducation.appendChild(li);
        });
        
        // Update skills tags
        modalSkills.innerHTML = '';
        data.skills.forEach(skill => {
            const span = document.createElement('span');
            span.className = 'skill-tag';
            span.textContent = skill;
            modalSkills.appendChild(span);
        });
        
        // Update job roles
        modalJobs.innerHTML = '';
        data.jobs.forEach(job => {
            const span = document.createElement('span');
            span.className = 'job-role';
            span.textContent = job;
            modalJobs.appendChild(span);
        });
        
        // Show modal
        modal.style.display = 'block';
    }
}

function closeModal() {
    document.getElementById('career-modal').style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('career-modal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

// Mobile Menu Toggle
document.querySelector('.menu-toggle').addEventListener('click', function() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
});

// Category Buttons
document.querySelectorAll('.category-btn').forEach(button => {
    button.addEventListener('click', function() {
        document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');
    });
});

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Set first step as active
    document.querySelector('.step[data-step="1"]').classList.add('active');
    
    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});