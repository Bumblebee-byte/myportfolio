    import React from 'react';
    import FadeIn from './FadeIn';

    // Define your text content separately
    const aboutParagraphs = [
        "I am a Bachelor of Technology student in Computer Science and Engineering, passionate about web design and algorithm optimization. I am driven to build solutions that are both functional and user-friendly.",
        "My experience includes a recent IT internship at Burger King India and developing projects that showcase my skills in both front-end technologies and back-end logic. I am a self-learner with strong problem-solving skills, always eager to collaborate on new challenges."
    ];

    const About = () => {
        return (
            <section id="about">
                <FadeIn>
                    <h2>About Me</h2>
                </FadeIn>
                <div className="about-container">
                    <FadeIn>
                        <div className="about-image">
                                     <img src="/Image.png" alt="Prashant Lakhlan" />
                        </div>
                    </FadeIn>
                    <FadeIn>
                        <div className="about-text">
                            {/* Map over the paragraphs array to render them */}
                            {aboutParagraphs.map((paragraph, index) => (
                                <p key={index}>{paragraph}</p>
                            ))}
                        </div>
                    </FadeIn>
                </div>
            </section>
        );
    };

    export default About;