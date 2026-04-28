import { MapPin, Dot, Mail, PhoneCall } from "lucide-react";
import "./main.css"
import github from "../../assets/github.png";
import twitter from "../../assets/twitter.png";
import telegram from "../../assets/telegram.png";
import script from "../../assets/javscript.png"
import tscript from "../../assets/typescript.png"
import tailwind from "../../assets/tailwind.png"
import react from "../../assets/react.png"
import git from "../../assets/git.png"
import figma from "../../assets/figma.png"

export default function Main() {

    const data = [
        {
            text: `"Job well done! I am really impressed. He is very very good at what he does! I would recommend Sagar and will rehire in the future for Frontend development."`,
            name: "John Doe",
            role: "Founder - xyz.com",
        },
        {
            text: `"Great guy, highly recommended for any COMPLEX front-end development job! His skills are top-notch and he will be an amazing addition to any team."`,
            name: "John Doe",
            role: "Founder - abc.com",
        },
        {
            text: `"Sagar was extremely easy and pleasant to work with and he truly cares about the project being a success. Sagar has a high level of knowledge and was able to work on my MERN stack application without any issues."`,
            name: "John Doe",
            role: "Freelancer",
        },
    ]
    return (
        <main className="home">

            <section className="one">

                <div className='one_wrapper container'>
                    <div className="one_left">
                        <h1 className="one_title">Hi, I'm Sherzod👋</h1>
                        <p className="one_p">I'm a <span>full stack</span> developer (React.js & Node.js) with a focus on creating (and occasionally designing) <br /> exceptional digital experiences that
                            are fast, accessible, visually appealing, and responsive. Even <br /> though I have been creating web applications for over 7 years, I still love it as if it was something new.</p>
                        <div>
                            <p className="flex location"><MapPin size={20} /> Tashkent, Uzbekistan</p>
                            <p className="flex"><Dot size={50} color="green" />Available for new projects</p>
                        </div>
                        <div className="one_links">
                            <a href="https://github.com/kaywasaki" target="blank "><img src={github} alt="" /></a>
                            <a href="https://x.com/dantlkx" target="blank"><img src={twitter} alt="" /></a>
                            <a href="https://web.telegram.org/k/" target="blank"><img src={telegram} alt="" /></a>
                        </div>
                    </div>
                    <img className="myphoto" src="" alt="" />
                </div>
            </section>
            <section id="about" className="about">
                <div className="about_wrapper container">
                    <p className="navigate">About me</p>
                    <div className="about_bottom">
                        <h2 className="about_title">Curious about me? Here you have it:</h2>
                        <div className="about_des">
                            <p>
                                I'm a passionate, self-proclaimed designer who specializes in full stack
                                development (React.js & Node.js). I am very enthusiastic about bringing the
                                technical and visual aspects of digital products to life. User experience,
                                pixel perfect design, and writing clear, readable, highly performant code
                                matters to me.
                            </p>

                            <p>
                                I began my journey as a web developer in 2015, and since then, I've
                                continued to grow and evolve as a developer, taking on new challenges and
                                learning the latest technologies along the way. Now, in my early thirties,
                                I'm building cutting-edge web applications using modern technologies such as
                                Next.js, TypeScript, NestJS, TailwindCSS, Supabase and much more.
                            </p>

                            <p>
                                I am very much a progressive thinker and enjoy working on products end to
                                end, from ideation all the way to development.
                            </p>

                            <p>
                                When I'm not in full-on developer mode, you can find me on Twitter or GitHub,
                                following startups and sharing tech-related content.
                            </p>

                            <p>Finally, some quick bits about me:</p>
                            <div className="about_lists">

                                <ul className="about_list">
                                    <li>Avid learner</li>
                                    <li>Aspiring indie hacker</li>
                                </ul>
                                <ul className="about_list">
                                    <li>B.E. in Computer Engineering</li>
                                    <li>Full time freelancer</li>

                                </ul>
                            </div>


                            <p>
                                One last thing, I'm available for freelance work, so feel free to reach out
                                and say hello! 😉
                            </p>
                        </div>
                    </div>
                </div>

            </section>
            <section id="skills" className="skills">
                <div className="skills_wrapper center container">
                    <p className="navigate ex">Skills</p>
                    <p>The skills, tools and technologies I am really good at:</p>
                    <div className="skills_img">
                        <div>
                            <img className="java" src={script} alt="" />
                            <p>JavaScript</p>
                        </div>
                        <div>
                            <img className="tail" src={tailwind} alt="" />
                            <p>Tailwindcss</p>
                        </div>
                        <div>
                            <img className="react" src={react} alt="" />
                            <p>React</p>
                        </div>
                        <div>
                            <img className="git" src={git} alt="" />
                            <p>Git</p>
                        </div>
                        <div>
                            <img className="git" src="https://upload.wikimedia.org/wikipedia/commons/2/29/Postgresql_elephant.svg" alt="" />
                            <p>PostgreSQL</p>
                        </div>

                        <div>
                            <img className="git" src="https://cdn.iconscout.com/icon/free/png-256/free-node-js-logo-icon-svg-download-png-3030179.png" alt="" />
                            <p>Node.js</p>
                        </div>
                        <div>
                            <img className="figma" src={figma} alt="" />
                            <p>Figma</p>
                        </div>
                        <div>
                            <img className="python" src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Python-logo-notext.svg/3840px-Python-logo-notext.svg.png" alt="" />
                            <p>Python</p>
                        </div>
                        <div>
                            <img className="git" src="https://cdn4.iconfinder.com/data/icons/iconsimple-programming/512/html-512.png" alt="" />
                            <p>HTML5</p>
                        </div>
                        <div>
                            <img className="git" src="https://cdn.iconscout.com/icon/free/png-256/free-css-alt-logo-icon-svg-download-png-2944811.png" alt="" />
                            <p>CSS3</p>
                        </div>
                        <div>
                            <img className="git" src="https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/webp/vite.webp" alt="" />
                            <p>Vite</p>
                        </div>
                        <div>
                            <img className="git" src={tscript} />
                            <p>TypeScript</p>
                        </div>
                    </div>
                </div>

            </section>
            <section id="testimonials" className="testimonials">
                <div className="container center testimonials_wrapper">
                    <p className="navigate">Testimonials</p>
                    <p >Nice things people have about me</p>
                    <div className="tess">

                        {data.map((item, index) => (
                            <div className="testimonial-card" key={index}>
                                <div className="avatar">👤</div>

                                <p className="text">{item.text}</p>

                                <h3>{item.name}</h3>
                                <span>{item.role}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <section id="contact" className="contact">
                <div className="contact_wrapper center container">
                    <p className="navigate ex">Get in Touch</p>
                    <p>What’s next? Feel free to reach out to me if you're looking for <br />
                        a developer, have a query, or simply want to connect.</p>
                    <p className="mail"><Mail size={28} /> sherzod@mail.com</p>
                    <p className="mail"><PhoneCall size={28} />+998 910183335</p>
                </div>
            </section>

        </main >
    )
}
