import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import LocomotiveScroll from 'locomotive-scroll';
import 'locomotive-scroll/dist/locomotive-scroll.css';

gsap.registerPlugin(ScrollTrigger);

export default function useLocoScroll(start = true, containerRef) {
  useEffect(() => {
    if (!start) return;

    const scrollEl = containerRef?.current || document.querySelector('[data-scroll-container]');
    if (!scrollEl) return;

    let locoScroll = null;

    try {
      locoScroll = new LocomotiveScroll({
        el: scrollEl,
        smooth: true,
        multiplier: 1.0,
        tablet: { smooth: true },
        smartphone: { smooth: true }
      });

      locoScroll.on('scroll', ScrollTrigger.update);

      ScrollTrigger.scrollerProxy(scrollEl, {
        scrollTop(value) {
          return arguments.length
            ? locoScroll.scrollTo(value, 0, 0)
            : locoScroll.scroll.instance.scroll.y;
        },
        getBoundingClientRect() {
          return {
            top: 0,
            left: 0,
            width: window.innerWidth,
            height: window.innerHeight,
          };
        },
        pinType: scrollEl.style.transform ? 'transform' : 'fixed',
      });

      const handleRefresh = () => {
        if (locoScroll) locoScroll.update();
      };

      ScrollTrigger.addEventListener('refresh', handleRefresh);
      ScrollTrigger.refresh();
    } catch (err) {
      console.warn('LocomotiveScroll notice:', err);
    }

    return () => {
      if (locoScroll) {
        ScrollTrigger.removeEventListener('refresh', () => locoScroll.update());
        locoScroll.destroy();
        locoScroll = null;
      }
    };
  }, [start, containerRef]);
}
