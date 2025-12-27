import React, { useRef, useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';
  const PRIMARY_DARK_BLUE = '#12202A'; 
  const PRIMARY_RED = '#8b0000';      
  const ACCENT_CYAN = '#1B9AD6';      

const cssStyles = `
/* --- Global Setup --- */
* {
    box-sizing: border-box;
}

.testimonials {
    position: relative;
    /* Changed 135deg to 90deg (or 'to right') so colors flow left-to-right like the image */
    background: linear-gradient(90deg, #EF80A3 0%, #FADFC4 24%, #AAD9EA 47%, #4B9FDE 68%, #4DB2E6 96%);
    
    /* FIX: Changed from 300% to 100% (or cover) so you see the whole spectrum at once */
    background-size: 100% 100%;
    
    padding: 120px 0;
    overflow: hidden;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

/* --- Floating Shapes --- */
.floatingShape {
    position: absolute;
    font-size: 2.5rem;
    opacity: 0.2;
    animation: float 6s ease-in-out infinite;
    user-select: none;
    pointer-events: none;
    z-index: 2;
}

.floatingShape:nth-child(1) { top: 15%; left: 10%; animation-delay: 0s; color: #ffeb3b; }
.floatingShape:nth-child(2) { top: 30%; right: 15%; animation-delay: 2s; color: #ff6b6b; }
.floatingShape:nth-child(3) { bottom: 20%; left: 20%; animation-delay: 4s; color: #1dd1a1; }
.floatingShape:nth-child(4) { bottom: 10%; right: 25%; animation-delay: 1s; color: #54a0ff; }

@keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-20px); }
}

/* --- Header --- */
.testimonialsHeader {
    text-align: center;
    margin-bottom: 60px;
    position: relative;
    z-index: 5;
    padding: 0 20px;
}

.testimonialsTitle {
    font-size: clamp(2rem, 5vw, 3rem);
    font-weight: 800;
    background: linear-gradient(90deg, #333333, #555555);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    display: inline-block;
    margin: 0;
}

.testimonialsSubtitle {
    color: #4b5563;
    font-size: clamp(1rem, 2.5vw, 1.2rem);
    margin-top: 10px;
    font-weight: 400;
}

/* --- Slider Container --- */
.testimonialsSlider {
    position: relative;
    width: 100%;
    z-index: 5;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 70px;
}

/* --- INFINITE SCROLL: Slider Track with No Empty Space --- */
.testimonialsSliderTrack {
    display: flex;
    gap: 32px;
    overflow-x: auto;
    overflow-y: hidden;
    scroll-snap-type: x mandatory;
    scroll-behavior: smooth;
    -webkit-overflow-scrolling: touch;
    width: 100%;
    padding: 40px 0;
    
    /* NO EXTRA PADDING - Cards start from left edge */
    padding-left: 0;
    padding-right: 0;
}

/* Hide scrollbar */
.testimonialsSliderTrack::-webkit-scrollbar {
    display: none;
}

.testimonialsSliderTrack {
    scrollbar-width: none;
    -ms-overflow-style: none;
}

/* --- Card Styling --- */
.testimonialsCard {
    flex: 0 0 300px;
    width: 300px;
    scroll-snap-align: start;
    background: white;
    border-radius: 30px;
    padding: 30px 20px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    text-align: center;
    transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
    border: 4px solid white;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}

.testimonialsCard:hover {
    transform: translateY(-10px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
    border-color: #f39c12;
}

.testimonialsCard:focus {
    outline: 3px solid #f39c12;
    outline-offset: 2px;
}

.testimonialsProfile {
    width: 90px;
    height: 90px;
    border-radius: 50%;
    overflow: hidden;
    margin: 0 auto 20px;
    border: 4px solid #fff;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    flex-shrink: 0;
}

.testimonialsProfile img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.testimonialsName {
    font-size: 1.4rem;
    font-weight: 700;
    margin: 10px 0;
    color: #333;
}

.testimonialsRole {
    color: #f39c12;
    font-weight: 600;
    margin-bottom: 15px;
    font-size: 1rem;
}

.testimonialsText {
    color: #555;
    font-size: 0.95rem;
    line-height: 1.6;
    margin: 0;
}

/* --- Navigation Buttons --- */
.testimonialsNavBtn {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    background: white;
    border: 2px solid #ddd;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
    color: #f39c12;
    box-shadow: 0 5px 15px rgba(0,0,0,0.15);
    transition: all 0.3s ease;
    z-index: 10;
    flex-shrink: 0;
}

.testimonialsNavBtn:hover:not(:disabled) {
    transform: translateY(-50%) scale(1.15);
    background: #f39c12;
    color: white;
    border-color: #f39c12;
}

.testimonialsNavBtn:active:not(:disabled) {
    transform: translateY(-50%) scale(1.05);
}

.testimonialsNavBtn:focus {
    outline: 3px solid #f39c12;
    outline-offset: 2px;
}

.testimonialsNavBtn:disabled {
    opacity: 0;
    pointer-events: none;
}

.testimonialsPrev { 
    left: 15px; 
}

.testimonialsNext { 
    right: 15px; 
}





/* --- Country Flag Container --- */
.testimonialsFlag {
    width: 36px;
    height: 36px;
    margin: -10px auto 8px;
    background: #ffffff;
    // border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;                 /* 🔥 IMPORTANT */
    box-shadow: 0 0px 0px rgba(0,0,0,0.15);
}

/* --- Country Flag Image --- */
.testimonialsFlag img {
    width: 100%;                      /* 🔥 IMPORTANT */
    height: 100%;                     /* 🔥 IMPORTANT */
    object-fit: contain;              /* keeps aspect ratio */
}


/* --- Waves --- */
.wave {
    position: absolute;
    left: 0;
    width: 100%;
    height: 150px;
    overflow: hidden;
    line-height: 0;
    z-index: 1;
}

.waveTop {
    top: 0;
}
    
.waveBottom {
    bottom: 0;
}

.wave path { 
    fill: #fff; 
}

.wave svg {
    position: relative;
    display: block;
    width: calc(100% + 1.3px);
    height: 100%;
}

/* --- Responsive Design --- */
@media (max-width: 768px) {
    .testimonials {
        padding: 100px 0;
    }

    .testimonialsSlider {
        padding: 0 50px;
    }

    .testimonialsSliderTrack {
        gap: 20px;
    }

    .testimonialsCard {
        flex: 0 0 280px;
        width: 280px;
        padding: 25px 15px;
    }

    .testimonialsNavBtn {
        width: 40px;
        height: 40px;
        font-size: 1rem;
    }

    .testimonialsPrev { left: 5px; }
    .testimonialsNext { right: 5px; }

    .testimonialsHeader {
        margin-bottom: 40px;
    }

    .floatingShape {
        font-size: 2rem;
    }

    .wave {
        height: 100px;
    }
}

@media (max-width: 480px) {
    .testimonials {
        padding: 80px 0;
    }

    .testimonialsSlider {
        padding: 0 45px;
    }

    .testimonialsSliderTrack {
        gap: 16px;
    }

    .testimonialsCard {
        flex: 0 0 250px;
        width: 250px;
        padding: 20px 12px;
        border-radius: 25px;
    }

    .testimonialsProfile {
        width: 70px;
        height: 70px;
        margin-bottom: 15px;
    }

    .testimonialsName {
        font-size: 1.2rem;
    }

    .testimonialsRole {
        font-size: 0.9rem;
    }

    .testimonialsText {
        font-size: 0.85rem;
    }

    .testimonialsNavBtn {
        width: 35px;
        height: 35px;
        font-size: 0.9rem;
    }

    .wave {
        height: 80px;
    }
}

@media (min-width: 1600px) {
    .testimonialsSliderTrack {
        gap: 40px;
    }
}
`;

const TestimonialsSection = ({ openVideoModal }) => {
  const studentSliderRef = useRef(null);
  const [isScrolling, setIsScrolling] = useState(false);

//   const originalData = [
//     { num: 1, name: "Aarav Sharma", role: "Public Speaking Ace", image: "/assets/ourrockstar/child1.png" },
//     { num: 2, name: "Priya Singh", role: "Creative Writer", image: "/assets/ourrockstar/child2.png" },
//     { num: 3, name: "Kunal Verma", role: "Math Whiz", image: "/assets/ourrockstar/child3.png" },
//     { num: 4, name: "Diya Patel", role: "Confidence Builder", image: "/assets/ourrockstar/child4.png" },
   
//   ];

const originalData = [
  {
    num: 1,
    name: "Lucas",
    role: "Public Speaking",
    image: "/assets/ourrockstar/lucas.png",
   
    flag: "/assets/flags/us.png"
  },
  {
    num: 2,
    name: "Gianna",
    role: "Public Speaking & Creative Writing",
    image: "/assets/ourrockstar/gianna.png",
    
    flag: "/assets/flags/us.png"
  },
  {
    num: 3,
    name: "Rasul",
    role: "Oratrics MathX",
    image: "/assets/ourrockstar/rasul.png",
    flag: "/assets/flags/us.png"
  },
  {
    num: 4,
    name: "Jai Sharma",
    role: "Financial Literacy",
    image: "/assets/ourrockstar/jai.png",
    flag: "/assets/flags/us.png"
  },
  {
    num: 5,
    name: "Satyam",
    role: "Personality Development",
    image: "/assets/ourrockstar/satyam.png",
    
    flag: "/assets/flags/au.png"
  },
  {
    num: 6,
    name: "Arjun",
    role: "Leadership",
    image: "/assets/ourrockstar/arjun.png",
    
    flag: "/assets/flags/sg.png"
  },
  {
    num: 7,
    name: "Yatika",
    role: "Public Speaking",
    image: "/assets/ourrockstar/yatika.png",
    
    flag: "/assets/flags/in.png"
  }
];


  const studentData = [...originalData, ...originalData, ...originalData];

  const getScrollStep = () => {
    if (typeof window === 'undefined') return 332;
    if (window.innerWidth <= 480) return 266; 
    if (window.innerWidth <= 768) return 300; 
    return 332; 
  };

  const handleInfiniteScroll = () => {
    if (!studentSliderRef.current || isScrolling) return;

    const slider = studentSliderRef.current;
    const { scrollLeft, scrollWidth, clientWidth } = slider;
    const maxScroll = scrollWidth - clientWidth;
    
    const oneSetWidth = scrollWidth / 3;

    if (scrollLeft >= maxScroll - 10) {
      setIsScrolling(true);
      slider.scrollLeft = oneSetWidth + (scrollLeft - 2 * oneSetWidth);
      setTimeout(() => setIsScrolling(false), 50);
    }
    
    else if (scrollLeft <= 10) {
      setIsScrolling(true);
      slider.scrollLeft = oneSetWidth + scrollLeft;
      setTimeout(() => setIsScrolling(false), 50);
    }
  };

  const studentSliderNext = () => {
    if (studentSliderRef.current) {
      const scrollStep = getScrollStep();
      studentSliderRef.current.scrollBy({ 
        left: scrollStep, 
        behavior: 'smooth' 
      });
    }
  };

  const studentSliderPrev = () => {
    if (studentSliderRef.current) {
      const scrollStep = getScrollStep();
      studentSliderRef.current.scrollBy({ 
        left: -scrollStep, 
        behavior: 'smooth' 
      });
    }
  };

  useEffect(() => {
    if (studentSliderRef.current) {
      const oneSetWidth = studentSliderRef.current.scrollWidth / 3;
      studentSliderRef.current.scrollLeft = oneSetWidth;
    }
  }, []);

  useEffect(() => {
    const slider = studentSliderRef.current;
    if (!slider) return;

    slider.addEventListener('scroll', handleInfiniteScroll);
    return () => {
      slider.removeEventListener('scroll', handleInfiniteScroll);
    };
  }, [isScrolling]);

  useEffect(() => {
    const slider = studentSliderRef.current;
    if (!slider) return;

    let isDown = false;
    let startX;
    let scrollLeft;

    const handleMouseDown = (e) => {
      isDown = true;
      slider.style.cursor = 'grabbing';
      startX = e.pageX - slider.offsetLeft;
      scrollLeft = slider.scrollLeft;
    };

    const handleMouseLeave = () => {
      isDown = false;
      slider.style.cursor = 'grab';
    };

    const handleMouseUp = () => {
      isDown = false;
      slider.style.cursor = 'grab';
    };

    const handleMouseMove = (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      const walk = (x - startX) * 2;
      slider.scrollLeft = scrollLeft - walk;
    };

    slider.addEventListener('mousedown', handleMouseDown);
    slider.addEventListener('mouseleave', handleMouseLeave);
    slider.addEventListener('mouseup', handleMouseUp);
    slider.addEventListener('mousemove', handleMouseMove);

    return () => {
      slider.removeEventListener('mousedown', handleMouseDown);
      slider.removeEventListener('mouseleave', handleMouseLeave);
      slider.removeEventListener('mouseup', handleMouseUp);
      slider.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Handle video modal - with fallback if prop not passed
  const handleVideoClick = (url) => {
    if (typeof openVideoModal === 'function') {
      openVideoModal(url);
    } else {
      console.warn('openVideoModal prop not provided');
      if (typeof window !== 'undefined') {
        window.open(url, '_blank');
      }
    }
  };

  return (
    <>
      <style jsx global>{cssStyles}</style>

      <section className="testimonials">
        
        <div className="wave waveTop">
          <svg viewBox="0 0 1440 150" preserveAspectRatio="none">
            <path d="M0,50 C360,150 1080,-50 1440,50 L1440,0 L0,0 Z"></path>
          </svg>
        </div>

        <div className="floatingShape">⭐</div>
        <div className="floatingShape">🎈</div>
        <div className="floatingShape">✨</div>
        <div className="floatingShape">🌟</div>

        <div className="testimonialsHeader">
            <h2   style={{
    fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
    fontWeight: '800',
    background: 'linear-gradient(135deg, #12202A 0%, #1B9AD6 100%)',
    backgroundClip: 'text',
    WebkitBackgroundClip: 'text',
    color: 'transparent',
    WebkitTextFillColor: 'transparent', // KEY FIX
    lineHeight: '1.1',
    letterSpacing: '-0.02em',

    textShadow: 'none', 
    }}
>Our Rockstar Students</h2>
          <p className="testimonialsSubtitle">Fun and inspiring stories from our young achievers</p>
        </div>

        <div className="testimonialsSlider">
          <button 
            className="testimonialsNavBtn testimonialsPrev" 
            onClick={studentSliderPrev}
            aria-label="Previous Student"
          >
            <FontAwesomeIcon icon={faChevronLeft} />
          </button>
          
          <div className="testimonialsSliderTrack" ref={studentSliderRef}>
            {studentData.map((student, index) => (
              <div 
                key={`${student.num}-${index}`}
                className="testimonialsCard" 
                onClick={() => handleVideoClick(`https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1`)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleVideoClick(`https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1`);
                  }
                }}
              >
                <div className="testimonialsProfile">
                  <img 
                    src={student.image} 
                    alt={`${student.name} - ${student.role}`}
                    loading="lazy"
                  /> 
                </div>

                {/* <div className="testimonialsFlag">
                     {student.country}
                 </div> */}

                 <div className="testimonialsFlag">
  <img 
    src={student.flag}
    alt="Country Flag"
    loading="lazy"
  />
</div>

                <h3 className="testimonialsName">{student.name}</h3>
                <p className="testimonialsRole">{student.role}</p>
                <p className="testimonialsText">
                  I developed so much confidence and now speak without hesitation!
                </p>
              </div>
            ))}
          </div>
          
          <button 
            className="testimonialsNavBtn testimonialsNext" 
            onClick={studentSliderNext}
            aria-label="Next Student"
          >
            <FontAwesomeIcon icon={faChevronRight} />
          </button>
        </div>
        <div className="wave waveBottom">
          <svg viewBox="0 0 1440 150" preserveAspectRatio="none">
            <path d="M0,100 C360,0 1080,200 1440,100 L1440,150 L0,150 Z"></path>
          </svg>
        </div>
      </section>
    </>
  );
};

TestimonialsSection.defaultProps = {
  openVideoModal: (url) => {
    console.log('Video modal not implemented, opening in new tab:', url);
    if (typeof window !== 'undefined') {
      window.open(url, '_blank');
    }
  }
};

export default TestimonialsSection;