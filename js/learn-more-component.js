// Learn More Component - Reusable across pages
class LearnMoreComponent {
    static render(containerId, pageType) {
        const container = document.getElementById(containerId);
        if (!container) return;

        let learnMoreData = this.getLearnMoreData(pageType);
        
        const html = `
            <section class="learn-more">
                <div class="container">
                    <h2 class="section-title centered">Learn More</h2>
                    <p class="section-description centered">Explore additional resources to learn more about our ministry, leadership, and beliefs.</p>
                    
                    <div class="learn-more-grid">
                        ${learnMoreData.map(item => `
                            <div class="learn-more-card">
                                <div class="card-icon">
                                    <i class="${item.icon}"></i>
                                </div>
                                <h3>${item.title}</h3>
                                <p>${item.description}</p>
                                <a href="${item.link}" class="cta-button secondary">${item.buttonText}</a>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </section>
        `;
        
        container.innerHTML = html;
    }

    static getLearnMoreData(pageType) {
        const baseData = {
            about: [
                {
                    icon: "fas fa-book-open",
                    title: "Statement of Faith",
                    description: "Read our complete theological foundation and biblical convictions.",
                    link: "statement-of-faith.html",
                    buttonText: "Read Statement"
                },
                {
                    icon: "fas fa-users",
                    title: "Meet the Adams",
                    description: "Get to know Steven and Hannah, the family leading Guidon at Hill AFB.",
                    link: "missionary.html",
                    buttonText: "Meet Them"
                },
                {
                    icon: "fas fa-handshake",
                    title: "Partner With Us",
                    description: "Learn how you can support our mission to reach servicemembers with the gospel.",
                    link: "partner.html",
                    buttonText: "Get Involved"
                }
            ],
            'statement-of-faith': [
                {
                    icon: "fas fa-info-circle",
                    title: "About Our Ministry",
                    description: "Learn more about our mission, vision, and the story behind Guidon Ministries.",
                    link: "about.html",
                    buttonText: "Learn More"
                },
                {
                    icon: "fas fa-columns",
                    title: "The Four Pillars",
                    description: "Faith, family, leadership, and civic education: the four questions we work through together.",
                    link: "pillars.html",
                    buttonText: "Read the Pillars"
                },
                {
                    icon: "fas fa-handshake",
                    title: "Partner With Us",
                    description: "Learn how you can support our mission to reach servicemembers with the gospel.",
                    link: "partner.html",
                    buttonText: "Get Involved"
                }
            ],
            board: [
                {
                    icon: "fas fa-book-open",
                    title: "Statement of Faith",
                    description: "Read our complete theological foundation and biblical convictions.",
                    link: "statement-of-faith.html",
                    buttonText: "Read Statement"
                },
                {
                    icon: "fas fa-info-circle",
                    title: "About Our Ministry",
                    description: "Learn more about our mission, vision, and the story behind Guidon Ministries.",
                    link: "about.html",
                    buttonText: "Learn More"
                },
                {
                    icon: "fas fa-handshake",
                    title: "Partner With Us",
                    description: "Learn how you can support our mission to reach servicemembers with the gospel.",
                    link: "partner.html",
                    buttonText: "Get Involved"
                }
            ],
            join: [
                {
                    icon: "fas fa-info-circle",
                    title: "About Guidon",
                    description: "Our mission, vision, and story",
                    link: "about.html",
                    buttonText: "Learn More"
                },
                {
                    icon: "fas fa-columns",
                    title: "The Four Pillars",
                    description: "Faith, Family, Leadership, and Civic Education",
                    link: "pillars.html",
                    buttonText: "Read More"
                },
                {
                    icon: "fas fa-handshake",
                    title: "Partner With Us",
                    description: "Mentor airmen, welcome military families, or pray and give",
                    link: "partner.html",
                    buttonText: "Partner"
                }
            ],
            partner: [
                {
                    icon: "fas fa-info-circle",
                    title: "About Guidon",
                    description: "Our mission, vision, and story",
                    link: "about.html",
                    buttonText: "Learn More"
                },
                {
                    icon: "fas fa-columns",
                    title: "The Four Pillars",
                    description: "Faith, Family, Leadership, and Civic Education",
                    link: "pillars.html",
                    buttonText: "Read More"
                },
                {
                    icon: "fas fa-users",
                    title: "Join Us at Hill",
                    description: "For airmen and families stationed at Hill AFB",
                    link: "join.html",
                    buttonText: "Join Us"
                }
            ],
            'join-our-mission': [
                {
                    icon: "fas fa-info-circle",
                    title: "About Our Ministry",
                    description: "Learn more about our mission, vision, and the story behind Guidon Ministries.",
                    link: "about.html",
                    buttonText: "Learn More"
                },
                {
                    icon: "fas fa-book-open",
                    title: "Statement of Faith",
                    description: "Read our complete theological foundation and biblical convictions.",
                    link: "statement-of-faith.html",
                    buttonText: "Read Statement"
                },
                {
                    icon: "fas fa-handshake",
                    title: "Partner With Us",
                    description: "Learn how you can support our mission to reach servicemembers with the gospel.",
                    link: "partner.html",
                    buttonText: "Get Involved"
                }
            ],
            location: [
                {
                    icon: "fas fa-info-circle",
                    title: "About Guidon",
                    description: "Learn more about our mission and vision",
                    link: "about.html",
                    buttonText: "Learn More"
                },
                {
                    icon: "fas fa-users",
                    title: "Steven & Hannah Adams",
                    description: "Meet the family leading Guidon at Hill",
                    link: "missionary.html?slug=adams",
                    buttonText: "Read Their Story"
                },
                {
                    icon: "fas fa-handshake",
                    title: "Join Our Mission",
                    description: "Get involved in our ministry",
                    link: "join.html",
                    buttonText: "Get Involved"
                }
            ],
            donate: [
                {
                    icon: "fas fa-flag",
                    title: "About Guidon",
                    description: "Our mission, our four pillars, and our story",
                    link: "about.html",
                    buttonText: "Learn More"
                },
                {
                    icon: "fas fa-plane",
                    title: "Join Us at Hill",
                    description: "For the airmen and families of Hill AFB",
                    link: "join.html",
                    buttonText: "Join Us"
                },
                {
                    icon: "fas fa-user-plus",
                    title: "Get Involved",
                    description: "Ways for airmen, mentors, and churches to take part",
                    link: "join.html",
                    buttonText: "Get Involved"
                }
            ],
            missionary: [
                {
                    icon: "fas fa-info-circle",
                    title: "About Guidon",
                    description: "Learn more about our mission and vision",
                    link: "about.html",
                    buttonText: "Learn More"
                },
                {
                    icon: "fas fa-map-marker-alt",
                    title: "Join Us at Hill",
                    description: "For the airmen and families of Hill AFB",
                    link: "join.html",
                    buttonText: "Join Us"
                },
                {
                    icon: "fas fa-handshake",
                    title: "Join Our Mission",
                    description: "Get involved in our ministry",
                    link: "join.html",
                    buttonText: "Get Involved"
                }
            ]
        };

        return baseData[pageType] || baseData.about;
    }
}
