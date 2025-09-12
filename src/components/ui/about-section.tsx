import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";
import { ShootingStars } from "./shooting-stars";
import { MilkyWayBackground } from './stars-background';
import { useEffect, useRef } from "react";

const AboutSection: React.FC = () => {
    const textRef = useRef<HTMLDivElement>(null);


    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);



        const words = textRef.current?.querySelectorAll<HTMLSpanElement>(".word");

        if (words) {
            gsap.fromTo(
                words,
                { opacity: 0.3 },
                {
                    opacity: 1,
                    duration: 1,
                    ease: "power1.inOut",
                    stagger: 0.1,
                    scrollTrigger: {
                        trigger: textRef.current,
                        start: "top 90%",
                        end: "bottom 50%",
                        scrub: 1,
                        toggleActions: "play none none none",
                        once: true,
                    },
                }
            );
        }
    }, []);

    return (
        
        <div className="max-w-screen-xl px-6 md:px-10 mx-auto" id="about">
            <h1 className="mt-20 text-3xl md:text-4xl text-center font-semibold tracking-wide underline underline-offset-8 decoration-cyan-400" data-aos="fade">
                About
            </h1>

            <div className="mt-20 flex flex-col lg:flex-row gap-10 lg:gap-20" data-aos="fade-up">
                <div className="lg:w-1/2 order-2 lg:order-1">
                    <div ref={textRef}>
                        <p className="md:text-lg font-medium text">
                            {`I'm Andri Setiawan. I'm a Full-Stack Developer with a passion for building scalable and efficient web applications. I thrive on solving complex problems and optimizing performance to ensure seamless user experiences. On the backend, my expertise lies in Golang and Laravel, where I design robust APIs, implement efficient database structures, and improve system architecture. On the frontend, I work with React to create dynamic, responsive, and user-friendly interfaces. I’m always eager to explore new technologies and best practices to enhance my development skills and deliver high-performance applications end-to-end.`.split(" ").map((word, index) => (
                                <span key={index} className="word inline-block opacity-30">
                                    {word}&nbsp;
                                </span>
                            ))}
                        </p>
                    </div>
                </div>

                <div className="lg:w-1/3 flex justify-center items-center order-1 lg:order-2 mx-auto">
                    <div className="w-4/5 sm:w-1/2 md:w-1/3 lg:w-4/5">
                        <Image src="/images/profileNoBG.png" height={2000} width={2000} className="rounded-xl" alt="Andri Setiawan" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutSection;
