document.addEventListener("DOMContentLoaded", () => {
    const header = document.getElementById("site-header");
    const menuButton = document.getElementById("mobile-menu");
    const navLinks = document.getElementById("nav-links");
    const navItems = Array.from(document.querySelectorAll(".nav-links a"));
    const hashLinks = navItems.filter((link) => link.getAttribute("href").startsWith("#"));
    const sections = hashLinks
        .map((link) => document.querySelector(link.getAttribute("href")))
        .filter(Boolean);
    const form = document.getElementById("enquiry-form");
    const formNote = document.getElementById("form-note");

    const faqSets = {
        "index.html": [
            ["What kind of education does MSMD Intermediate College provide?", "MSMD provides disciplined, value-based education from primary classes to intermediate level in Kushmaha, Kushinagar."],
            ["Where is MSMD Intermediate College located?", "MSMD Intermediate College is located in Kushmaha, Mathiya Urf Akataha, Kushinagar, Uttar Pradesh."],
            ["Which classes are available at MSMD College?", "The school supports students from foundational and primary classes through junior, high school and intermediate education."],
            ["Which streams are available at the intermediate level?", "Students can seek guidance for Science, Arts and Commerce streams at the intermediate level."],
            ["What facilities are available on the campus?", "The campus includes computer and chemistry laboratories, an Atal Tinkering Lab, activity spaces, offices and landscaped areas."],
            ["How can parents enquire about admission?", "Parents can call +91 88968 91098 or submit the enquiry form to ask about class availability, documents and fees."],
            ["How can I contact MSMD Intermediate College?", "You can contact the school office at +91 88968 91098 for admissions, school information and general enquiries."]
        ],
        "about.html": [
            ["What is the educational approach at MSMD College?", "The school combines classroom teaching, regular practice, personal attention, discipline and value-based education."],
            ["Where is MSMD Intermediate College situated?", "MSMD Intermediate College is situated in Kushmaha, Mathiya Urf Akataha, Kushinagar, Uttar Pradesh."],
            ["What values are encouraged at MSMD?", "Students are encouraged to develop discipline, responsibility, respect, confidence and a regular learning habit."],
            ["How does MSMD support student progress?", "Teachers support progress through guided study, revision, practice work, class tests and communication with parents."],
            ["Does the campus support activities beyond classrooms?", "Yes, the campus includes spaces and activities for assemblies, cultural participation, yoga and practical learning."],
            ["Who can contact the school for more information?", "Parents and students can contact the office at +91 88968 91098 for school and admission information."],
            ["How can I see the MSMD campus?", "The Gallery page shows the school buildings, campus areas, facilities and student activities."]
        ],
        "academics.html": [
            ["Which academic levels are offered at MSMD College?", "MSMD supports foundational classes, junior and high school learning, and intermediate education."],
            ["Which streams are offered after high school?", "The intermediate programme includes guidance for Science, Arts and Commerce streams."],
            ["How does MSMD help with board exam preparation?", "Regular teaching, revision, class tests and doubt-clearing support help students prepare for board examinations."],
            ["What is taught in foundational classes?", "Foundational learning focuses on language, mathematics, science, reading, handwriting and classroom confidence."],
            ["Does the school provide practical science learning?", "Yes, the Chemistry Lab supports practical observation and concept-based science learning."],
            ["How does the school develop study habits?", "Students are encouraged to follow regular practice, revision, time management and responsible learning routines."],
            ["How can parents ask about academic support?", "Parents can contact the office at +91 88968 91098 or send an enquiry through the Contact page."]
        ],
        "facilities.html": [
            ["What facilities are available at MSMD Intermediate College?", "MSMD has a Computer Lab, Chemistry Lab, Atal Tinkering Lab, activity spaces, offices, a staff room and campus amenities."],
            ["What is available in the Computer Lab?", "The Computer Lab gives students a supervised space to practise computer skills and build digital awareness."],
            ["How is the Chemistry Lab used?", "The Chemistry Lab supports practical science learning, observation and better understanding of classroom concepts."],
            ["What is the purpose of the Atal Tinkering Lab?", "The Atal Tinkering Lab encourages innovation, practical experiments, robotics and problem-solving."],
            ["Does the school have solar panels?", "Yes, solar panels are installed on the MSMD campus as part of its campus infrastructure."],
            ["Does MSMD have spaces for cultural activities?", "Yes, the school has a Cultural Activities Room and a stage for practice, assemblies and student participation."],
            ["How can parents ask about campus facilities?", "Parents can call +91 88968 91098 or visit the school office for more information about facilities."]
        ],
        "leadership.html": [
            ["Who is the Director of MSMD Intermediate College?", "Yashwant Singh is the Director of MSMD Intermediate College."],
            ["Who is the Executive Director of MSMD College?", "Surya Pratap Singh is the Executive Director of MSMD Intermediate College."],
            ["Who is the School Administrator?", "Rajanish Kumar Singh is the School Administrator of MSMD Intermediate College."],
            ["How does the leadership team support students?", "The leadership team supports academic direction, daily administration, parent communication and student development."],
            ["How can parents contact the School Administrator?", "Parents can contact Rajanish Kumar Singh at +91 88968 91098 for administrative support."],
            ["How can I contact the Executive Director?", "The Executive Director can be contacted at +91 85740 42447 for relevant school enquiries."],
            ["What is the leadership focus at MSMD?", "The leadership focus is to maintain a disciplined, supportive and growth-focused learning environment."]
        ],
        "gallery.html": [
            ["What can I see in the MSMD campus gallery?", "The gallery shows campus buildings, laboratories, offices, activity spaces, assemblies and student life."],
            ["Are the Computer Lab and Chemistry Lab shown in the gallery?", "Yes, the gallery includes images of both the Computer Lab and Chemistry Lab."],
            ["Does the gallery include the Atal Tinkering Lab?", "Yes, the Atal Tinkering Lab building and practical innovation activities are included."],
            ["Can I see the school entrance and campus buildings?", "Yes, the gallery includes the main gate, campus courtyards, lawns and school buildings."],
            ["Are school activities included in the gallery?", "Yes, the gallery includes assemblies, yoga, cultural activities and student participation."],
            ["Are school offices and support spaces shown?", "Yes, selected images show the Principal Office, Director Room, Fee Counter and Staff Room."],
            ["How can I ask for more information about an image?", "You can contact the school office at +91 88968 91098 for more information."]
        ],
        "admissions.html": [
            ["How can I enquire about admission at MSMD College?", "Call +91 88968 91098 or contact the school office to ask about admission and class availability."],
            ["What is the admission process at MSMD Intermediate College?", "The process includes visiting the office, meeting the admission team, submitting documents and confirming enrollment."],
            ["Which documents should parents bring?", "Parents should keep previous class records, student details and guardian contact information ready."],
            ["How can I know the current fee details?", "The admission office shares current fee details during a visit or after a direct enquiry."],
            ["Which classes can students enquire about?", "Parents can enquire about primary, junior, high school and intermediate classes."],
            ["Can parents ask about Science, Arts and Commerce?", "Yes, parents can ask the admission office about intermediate streams and current availability."],
            ["Where should parents visit for admission guidance?", "Parents should visit the MSMD school office in Kushmaha, Kushinagar for admission guidance."]
        ],
        "contact.html": [
            ["How can I contact MSMD Intermediate College?", "You can call the school office at +91 88968 91098 or submit the online enquiry form."],
            ["What is the address of MSMD Intermediate College?", "The address is Kushmaha, Mathiya Urf Akataha, Kushinagar, Uttar Pradesh - 274306."],
            ["What can I ask the school office about?", "The office can guide parents about admissions, classes, fees, facilities and general school information."],
            ["Can I enquire about primary and intermediate classes?", "Yes, the enquiry form allows parents to select primary, junior, high school or intermediate classes."],
            ["How can I ask about school facilities?", "You can call the office or use the enquiry form to ask about the campus and learning facilities."],
            ["Is the enquiry form available on the website?", "Yes, the Contact page and Home page both include an enquiry form for parent questions."],
            ["What details should I include in an enquiry?", "Include your name, phone number, class of interest and a short message so the office can guide you."]
        ]
    };

    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const pageFaqs = faqSets[currentPage] || faqSets["index.html"];
    const faqSection = document.createElement("section");
    faqSection.className = "section faq-section";
    faqSection.innerHTML = `<div class="container"><div class="section-title"><span class="eyebrow dark">Frequently Asked Questions</span><h2>Answers about MSMD Intermediate College</h2><p>Quick answers for students and parents searching for school information in Kushmaha and Kushinagar.</p></div><div class="faq-accordion"></div></div>`;
    const faqAccordion = faqSection.querySelector(".faq-accordion");
    pageFaqs.forEach(([question, answer], index) => {
        const details = document.createElement("details");
        if (index === 0) details.open = true;
        details.innerHTML = `<summary>${question}</summary><div class="faq-answer"><p>${answer}</p></div>`;
        faqAccordion.appendChild(details);
        details.addEventListener("toggle", () => {
            if (!details.open) return;
            faqAccordion.querySelectorAll("details").forEach((item) => {
                if (item !== details) item.open = false;
            });
        });
    });
    document.querySelector("main").appendChild(faqSection);

    const faqSchema = document.createElement("script");
    faqSchema.type = "application/ld+json";
    faqSchema.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": pageFaqs.map(([question, answer]) => ({
            "@type": "Question",
            "name": question,
            "acceptedAnswer": { "@type": "Answer", "text": answer }
        }))
    });
    document.head.appendChild(faqSchema);

    const main = document.querySelector("main");
    const existingAdmission = main.querySelector(".admissions");
    if (existingAdmission && currentPage === "index.html") {
        existingAdmission.classList.add("admission-cta");
        main.appendChild(existingAdmission);
    } else {
        const admissionCta = document.createElement("section");
        admissionCta.className = "section admissions admission-cta";
        admissionCta.innerHTML = `<div class="container admission-box"><div><span class="eyebrow">Admissions</span><h2>Plan the next step for your child.</h2><p>Visit the school office or contact us for admission guidance.</p></div><a class="btn btn-gold" href="admissions.html">Ask For Admission</a></div>`;
        main.appendChild(admissionCta);
    }

    const formSection = form ? form.closest(".section") : null;
    if (currentPage === "contact.html") {
        const officeSupportSection = main.querySelector(".contact + .section.muted");
        if (officeSupportSection && formSection) {
            main.insertBefore(officeSupportSection, formSection);
        }
    }

    if (formSection && currentPage !== "contact.html") {
        main.insertBefore(faqSection, formSection);
    }

    const footerGrid = document.querySelector(".footer-grid");
    if (footerGrid) {
        footerGrid.innerHTML = `<div><h2>MSMD Intermediate College</h2><p>Disciplined learning, practical facilities and value-based education for confident futures.</p><p>Kushmaha, Kushinagar, Uttar Pradesh</p></div><div><strong>Explore</strong><a href="index.html">Home</a><a href="about.html">About</a><a href="academics.html">Academics</a></div><div><strong>Campus</strong><a href="facilities.html">Facilities</a><a href="leadership.html">Leadership</a><a href="gallery.html">Gallery</a></div><div><strong>Admissions &amp; Support</strong><a href="admissions.html">Admissions</a><a href="contact.html">Contact</a><a href="tel:+918896891098">+91 88968 91098</a></div>`;
    }

    const setHeaderState = () => {
        header.classList.toggle("scrolled", window.scrollY > 20);
    };

    const closeMenu = () => {
        menuButton.classList.remove("is-open");
        navLinks.classList.remove("is-open");
        document.body.classList.remove("menu-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open menu");
    };

    menuButton.addEventListener("click", () => {
        const isOpen = menuButton.classList.toggle("is-open");
        navLinks.classList.toggle("is-open", isOpen);
        document.body.classList.toggle("menu-open", isOpen);
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });

    navItems.forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    const setActiveLink = () => {
        if (!sections.length) {
            const currentPage = window.location.pathname.split("/").pop() || "index.html";
            navItems.forEach((link) => {
                const targetPage = link.getAttribute("href").split("#")[0] || "index.html";
                link.classList.toggle("active", targetPage === currentPage);
            });
            return;
        }

        const current = sections.reduce((active, section) => {
            const sectionTop = section.offsetTop - 130;
            return window.scrollY >= sectionTop ? section : active;
        }, sections[0]);

        navItems.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${current.id}`);
        });
    };

    if (form) {
        form.addEventListener("submit", (event) => {
            event.preventDefault();
            form.reset();
            formNote.textContent = "Thank you. The school office will contact you shortly.";
            window.setTimeout(() => {
                formNote.textContent = "";
            }, 5000);
        });
    }

    window.addEventListener("scroll", () => {
        setHeaderState();
        setActiveLink();
    }, { passive: true });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 900) {
            closeMenu();
        }
    });

    setHeaderState();
    setActiveLink();
});
