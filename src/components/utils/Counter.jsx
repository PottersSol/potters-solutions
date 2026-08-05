import React, { useState, useEffect, useRef } from 'react';

export default function Counter({ value, duration = 1.5 }) {
  const [count, setCount] = useState('');
  const ref = useRef(null);
  
  useEffect(() => {
    const currentRef = ref.current;
    const match = value.match(/^(\d+)(.*)$/);
    if (!match) {
      setCount(value);
      return;
    }
    
    const target = parseInt(match[1]);
    const suffix = match[2];
    let startTimestamp = null;
    
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        const step = (timestamp) => {
          if (!startTimestamp) startTimestamp = timestamp;
          const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
          const current = Math.floor(progress * target);
          setCount(`${current}${suffix}`);
          if (progress < 1) {
            window.requestAnimationFrame(step);
          }
        };
        window.requestAnimationFrame(step);
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.1 });
    
    if (currentRef) {
      observer.observe(currentRef);
    }
    
    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [value, duration]);
  
  return <span ref={ref}>{count}</span>;
}
