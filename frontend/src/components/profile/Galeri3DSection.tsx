import { useEffect, useRef } from 'react';
import surya from '../../assets/img/logo/surya.svg';
import suryaText from '../../assets/img/logo/surya-text.svg';
import taranga from '../../assets/img/logo/taranga.svg';
import tarangaText from '../../assets/img/logo/taranga-text.svg';
import sahitya from '../../assets/img/logo/sahitya.svg';
import sahityaText from '../../assets/img/logo/sahitya-text.svg';
import agni from '../../assets/img/logo/agni.svg';
import agniText from '../../assets/img/logo/agni-text.svg';
import ananta from '../../assets/img/logo/ananta.svg';
import anantaText from '../../assets/img/logo/ananta-text.svg';
import satarupa from '../../assets/img/logo/satarupa.svg';
import satarupaText from '../../assets/img/logo/satarupa-text.svg';

const Galeri3DSection = () => {
    const parallaxContainerRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const parallaxContainer = parallaxContainerRef.current;
        if (!parallaxContainer) return;

        const items = parallaxContainer.querySelectorAll('.parallax-item');
        const zMovement = 4000;

        let scrollStart: number, scrollableHeight: number, scrollEnd: number;
        let initTimeout: ReturnType<typeof setTimeout> | undefined;

        const recalculateBounds = () => {
            const containerRect = parallaxContainer.getBoundingClientRect();
            scrollStart = window.scrollY + containerRect.top;
            scrollableHeight = parallaxContainer.offsetHeight - window.innerHeight;
            scrollEnd = scrollStart + scrollableHeight;
        };


        const updateParallax = () => {
            if (typeof scrollStart === 'undefined') return;

            let progress;
            if (window.scrollY < scrollStart) {
                progress = 0;
            } else if (window.scrollY > scrollEnd) {
                progress = 1;
            } else {
                progress = scrollableHeight <= 0 ? 0 : (window.scrollY - scrollStart) / scrollableHeight;
            }

            const zProgress = 0.05 + progress * 0.9;


            const itemData = Array.from(items).map(item => {
                const htmlItem = item as HTMLElement;
                const initialZ = parseFloat(htmlItem.dataset.z || '0');
                const newZ = initialZ + zProgress * zMovement;
                return {
                    element: htmlItem,
                    newZ,
                    isNoBlur: htmlItem.dataset.noBlur === 'true',
                    isFinal: htmlItem.dataset.final === 'true',
                    isTitle: htmlItem.dataset.noBlur === 'true' && ! (htmlItem.dataset.final === 'true'),
                };
            });


            const focusableItems = itemData.filter(item => !item.isNoBlur && !item.isFinal);
            let focusedZ = 0;
            if (focusableItems.length > 0) {
                const focusedItem = focusableItems.reduce((prev, curr) => 
                    Math.abs(curr.newZ) < Math.abs(prev.newZ) ? curr : prev
                );
                focusedZ = focusedItem.newZ;
            }


            itemData.forEach(item => {
                let blur = 0;

                if (!item.isNoBlur) {
                    const distanceFromFocus = Math.abs(item.newZ - focusedZ);
                    blur = Math.min(10, distanceFromFocus / 100);
                }

                item.element.style.transform = `
                    translateX(-50%)
                    translateY(-50%)
                    translateZ(${item.newZ}px)
                `;
                item.element.style.filter = `blur(${blur}px)`;


                let opacity = 1;
                if (item.isFinal) {
                    opacity = progress > 0.85 ? (progress - 0.85) / 0.15 : 0;
                } else if (item.isTitle) {
                    const titleFadeStart = 0.1;
                    if (progress > titleFadeStart) {
                        const titleProgress = (progress - titleFadeStart) / (1 - titleFadeStart);
                        opacity = Math.max(0, 1 - (titleProgress * 2.5));
                    }
                } else {
                    const fadeInOpacity = Math.min(1, progress / 0.3);
                    let fadeOutOpacity = 1;
                    if (item.newZ > -50) {
                        fadeOutOpacity = Math.max(0, 1 - (item.newZ + 50) / 500);
                    }
                    opacity = Math.min(fadeInOpacity, fadeOutOpacity);
                }
                item.element.style.opacity = `${Math.max(0, Math.min(1, opacity))}`;
            });
        };

        const handleResize = () => {
            recalculateBounds();
            updateParallax();
        };

        const initAnimation = () => {
            recalculateBounds();
            updateParallax();
            window.addEventListener('scroll', updateParallax);
            window.addEventListener('resize', handleResize);
        };

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    initTimeout = setTimeout(initAnimation, 100);
                    observer.disconnect();
                }
            },
            { threshold: 0.01 }
        );

        observer.observe(parallaxContainer);

        return () => {
            if (initTimeout) clearTimeout(initTimeout);
            window.removeEventListener('scroll', updateParallax);
            window.removeEventListener('resize', handleResize);
            if (parallaxContainer) observer.unobserve(parallaxContainer);
        };
    }, []);

    return (
        <>

            <style>{`
                .parallax-container {
                    height: 700vh;
                    position: relative;
                }
                .sticky-container {
                    position: sticky;
                    top: 0;
                    height: 100vh;
                    overflow: hidden;
                    perspective: 800px;
                }
                .parallax-item {
                    position: absolute;
                    width: 320px;
                    height: 200px;
                    border-radius: 12px;
                    background-size: contain;
                    background-position: center;
                    background-repeat: no-repeat;
                    transition: transform 0.2s ease-out, filter 0.2s ease-out, opacity 0.2s ease-out;
                    will-change: transform, filter, opacity;
                }
                .parallax-image {}
                .title-image {
                    width: 40vw;
                    max-width: 450px;
                    height: auto;
                }
                .title-image img {
                    width: 100%;
                    height: auto;
                }
                .glass-card {
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(10px);
                    border-radius: 12px;
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    padding: 20px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    text-align: center;
                }
                .gold-text {
                    color: #D8B993;
                    font-family: 'Cromlin', sans-serif;
                    font-size: 2rem;
                    font-weight: bold;
                }

                /* Mobile responsive positioning */
                @media (max-width: 768px) {
                    .parallax-item {
                        width: 250px;
                        height: 150px;
                    }
                    
                    /* Logo images positioning on mobile */
                    .logo-image {
                        top: 60% !important;
                        left: 50% !important;
                    }
                    
                    /* Text images positioning on mobile - above the logos */
                    .text-image {
                        top: 40% !important;
                        left: 50% !important;
                    }
                }
            `}</style>

            <div ref={parallaxContainerRef} className="parallax-container">
                <div className="sticky-container bg-black-1">
                    <div className="parallax-item parallax-image logo-image" style={{ backgroundImage: `url(${surya})`, top: '50%', left: '25%' }} data-z="-800"></div>
                    <div className="parallax-item parallax-image text-image" style={{ backgroundImage: `url(${suryaText})`, top: '50%', left: '75%' }} data-z="-800"></div>
                    <div className="parallax-item parallax-image logo-image" style={{ backgroundImage: `url(${taranga})`, top: '50%', left: '25%' }} data-z="-1200"></div>
                    <div className="parallax-item parallax-image text-image" style={{ backgroundImage: `url(${tarangaText})`, top: '50%', left: '75%' }} data-z="-1200"></div>
                    <div className="parallax-item parallax-image logo-image" style={{ backgroundImage: `url(${sahitya})`, top: '50%', left: '25%' }} data-z="-1600"></div>
                    <div className="parallax-item parallax-image text-image" style={{ backgroundImage: `url(${sahityaText})`, top: '50%', left: '75%' }} data-z="-1600"></div>
                    <div className="parallax-item parallax-image logo-image" style={{ backgroundImage: `url(${agni})`, top: '50%', left: '25%' }} data-z="-2000"></div>
                    <div className="parallax-item parallax-image text-image" style={{ backgroundImage: `url(${agniText})`, top: '50%', left: '75%' }} data-z="-2000"></div>
                    <div className="parallax-item parallax-image logo-image" style={{ backgroundImage: `url(${ananta})`, top: '50%', left: '25%' }} data-z="-2400"></div>
                    <div className="parallax-item parallax-image text-image" style={{ backgroundImage: `url(${anantaText})`, top: '50%', left: '75%' }} data-z="-2400"></div>
                    <div className="parallax-item parallax-image logo-image" style={{ backgroundImage: `url(${satarupa})`, top: '50%', left: '25%' }} data-z="-2800"></div>
                    <div className="parallax-item parallax-image text-image" style={{ backgroundImage: `url(${satarupaText})`, top: '50%', left: '75%' }} data-z="-2800"></div>
                    
                    <div className="parallax-item title-image glass-card" style={{ top: '50%', left: '50%' }} data-z="50" data-no-blur="true">
                        <p className="gold-text">Filosofi Logo</p>
                    </div>

                    <div className="parallax-item title-image" style={{ top: '50%', left: '50%' }} data-z="-4000" data-final="true" data-no-blur="true">
                        <img src={satarupa} alt="BEM KM UGM 25 Logo" />
                    </div>
                </div>
            </div>
        </>
    );
};

export default Galeri3DSection;