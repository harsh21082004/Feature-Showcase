import React, { useState, useEffect, useRef } from 'react';
import styles from './FeatureShowcase.module.css';

const features = [{
    featureNumber: 1,
    title: 'Seamless Integration',
    description: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.',
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.',
      'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque.',
    ],
    image: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwzNjUyOXwwfDF8c2VhcmNofDEzfHxjb2xvcmZ1bCUyMGdyYWRpZW50fGVufDB8fHx8MTY3ODg2ODg0Mg&ixlib=rb-4.0.3&q=80&w=400',
  },
  {
    featureNumber: 2,
    title: 'Advanced Analytics',
    description: [
      'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit.',
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    ],
    image: 'https://images.unsplash.com/photo-1614851099511-773084f6911d?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Z3JhZGllbnQlMjBiYWNrZ3JvdW5kfGVufDB8fDB8fHww',
  },
  {
    featureNumber: 3,
    title: 'User-Friendly Interface',
    description: [
      'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.',
      'Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit.',
    ],
    image: 'https://images.unsplash.com/photo-1557682224-5b8590cd9ec5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwzNjUyOXwwfDF8c2VhcmNofDd8fGNvbG9yZnVsJTIwZ3JhZGllbnR8ZW58MHx8fHwxNjc4ODY4ODQy&ixlib=rb-4.0.3&q=80&w=400',
  },
  {
    featureNumber: 4,
    title: 'Real-time Collaboration',
    description: [
        'Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam.',
        'Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur.',
    ],
    image: 'https://images.unsplash.com/photo-1554034483-04fda0d3507b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwzNjUyOXwwfDF8c2VhcmNofDIyfHxjb2xvcmZ1bCUyMGdyYWRpZW50fGVufDB8fHx8MTY3ODg2ODg0Mg&ixlib=rb-4.0.3&q=80&w=400',
  },
    {
    featureNumber: 5,
    title: 'Secure Cloud Storage',
    description: [
        'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium.',
        'Voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati.',
    ],
    image: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwzNjUyOXwwfDF8c2VhcmNofDE1fHxjb2xvcmZ1bCUyMGdyYWRpZW50fGVufDB8fHx8MTY3ODg2ODg0Mg&ixlib=rb-4.0.3&q=80&w=400',
  },
];

const FeatureShowcase = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isSticky, setIsSticky] = useState(false);
  const [allowPageScroll, setAllowPageScroll] = useState(false);

  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const isScrolling = useRef(false);

  const activeFeature = features[activeIndex];

  const handleFeatureClick = (index) => {
    setActiveIndex(index);
    setAllowPageScroll(false);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % features.length);
    setAllowPageScroll(false);
  };
  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + features.length) % features.length);
    setAllowPageScroll(false);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsSticky(entry.isIntersecting);
        if (!entry.isIntersecting) {
            setAllowPageScroll(false);
        }
      }, {
        threshold: 0.5
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleWheel = (e) => {
      if (!isSticky || allowPageScroll) return;

      e.preventDefault();
      if (isScrolling.current) return;
      isScrolling.current = true;

      if (e.deltaY > 0) {
        if (activeIndex < features.length - 1) {
          setActiveIndex((prev) => prev + 1);
        } else {
          setAllowPageScroll(true);
        }
      } else {

        if (activeIndex > 0) {
          setActiveIndex((prev) => prev - 1);
        } else {
           setAllowPageScroll(true);
        }
      }
      
      setTimeout(() => {
        isScrolling.current = false;
      }, 700);
    };
    const currentSection = sectionRef.current;
    if (currentSection) {
      currentSection.addEventListener('wheel', handleWheel, {
        passive: false
      });
    }

    return () => {
      if (currentSection) {
        currentSection.removeEventListener('wheel', handleWheel);
      }
    };
  }, [isSticky, activeIndex, allowPageScroll]);

  return (
    <section ref={sectionRef} className={`${styles.showcaseSection} ${isSticky ? styles.sticky : ''}`}>
      <div ref={contentRef} className={styles.container}>
        <div className={styles.leftPanel}>
          <div className={styles.textContent}>
            <p className={styles.featureLabel}>Feature No.{activeFeature.featureNumber}</p>
            <h2 className={styles.featureTitle}>{activeFeature.title}</h2>
            <ul>
              {activeFeature.description.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
          <div className={styles.navigationArrows}>
            <button onClick={handlePrev} aria-label="Previous Feature">←</button>
            <button onClick={handleNext} aria-label="Next Feature">→</button>
          </div>
        </div>

        <div className={styles.centerPanel}>
          <div className={styles.phoneMockup}>
            <div className={styles.phoneScreen}>
              {features.map((feature, index) => (
                <img
                  key={feature.featureNumber}
                  src={feature.image}
                  alt={feature.title}
                  className={`${styles.featureImage} ${activeIndex === index ? styles.active : ''}`}
                />
              ))}
            </div>
            <img src="/phone-frame.png" alt="Phone frame" className={styles.phoneFrame} />
          </div>
        </div>

        <div className={styles.rightPanel}>
            <h3 className={styles.showcaseTitle}>Feature Showcase</h3>
            <ul className={styles.featureList}>
                <div 
                    className={styles.activeIndicator} 
                    style={{ transform: `translateY(${activeIndex * 40}px)` }}
                />
                {features.map((feature, index) => (
                    <li 
                        key={feature.featureNumber}
                        className={activeIndex === index ? styles.activeItem : ''}
                        onClick={() => handleFeatureClick(index)}
                    >
                        Feature {feature.featureNumber} : {feature.title}
                    </li>
                ))}
            </ul>
        </div>
      </div>
    </section>
  );
};

export default FeatureShowcase;