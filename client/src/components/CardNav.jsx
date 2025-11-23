import { useLayoutEffect, useRef, useState, useContext } from "react";
import { gsap } from "gsap";
import { GoArrowUpRight } from "react-icons/go";
import { Link, useNavigate } from "react-router-dom"; 
import { AuthContext } from "../context/AuthContext"; 
import { LogOut, LayoutDashboard } from "lucide-react"; 

const CardNav = ({
  logo,
  logoAlt = "Logo",
  items,
  className = "",
  ease = "power3.out",
  menuColor,
  buttonBgColor,
  buttonTextColor,
}) => {
  const [isHamburgerOpen, setIsHamburgerOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const navRef = useRef(null);
  const cardsRef = useRef([]);
  const tlRef = useRef(null);

  // --- INTEGRASI AUTH ---
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleCtaClick = () => {
    if (user) {
      logout();
      navigate("/login");
    } else {
      navigate("/register");
    }
  };

  const calculateHeight = () => {
    const navEl = navRef.current;
    if (!navEl) return 260;

    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    if (isMobile) {
      const contentEl = navEl.querySelector(".card-nav-content");
      if (contentEl) {
        const wasVisible = contentEl.style.visibility;
        const wasPointerEvents = contentEl.style.pointerEvents;
        const wasPosition = contentEl.style.position;
        const wasHeight = contentEl.style.height;

        contentEl.style.visibility = "visible";
        contentEl.style.pointerEvents = "auto";
        contentEl.style.position = "static";
        contentEl.style.height = "auto";

        contentEl.offsetHeight;

        const topBar = 70; // Adjusted for glass padding
        const padding = 16;
        const contentHeight = contentEl.scrollHeight;

        contentEl.style.visibility = wasVisible;
        contentEl.style.pointerEvents = wasPointerEvents;
        contentEl.style.position = wasPosition;
        contentEl.style.height = wasHeight;

        return topBar + contentHeight + padding;
      }
    }
    return 260;
  };

  const createTimeline = () => {
    const navEl = navRef.current;
    if (!navEl) return null;

    gsap.set(navEl, { height: 70, overflow: "hidden" });
    gsap.set(cardsRef.current, { y: 50, opacity: 0 });

    const tl = gsap.timeline({ paused: true });

    tl.to(navEl, {
      height: calculateHeight,
      duration: 0.5,
      ease: "power4.out",
    });

    tl.to(
      cardsRef.current,
      { y: 0, opacity: 1, duration: 0.4, ease: "back.out(1.7)", stagger: 0.08 },
      "-=0.2"
    );

    return tl;
  };

  useLayoutEffect(() => {
    const tl = createTimeline();
    tlRef.current = tl;
    return () => {
      tl?.kill();
      tlRef.current = null;
    };
  }, [ease, items]);

  useLayoutEffect(() => {
    const handleResize = () => {
      if (!tlRef.current) return;
      if (isExpanded) {
        const newHeight = calculateHeight();
        gsap.set(navRef.current, { height: newHeight });
        tlRef.current.kill();
        const newTl = createTimeline();
        if (newTl) {
          newTl.progress(1);
          tlRef.current = newTl;
        }
      } else {
        tlRef.current.kill();
        const newTl = createTimeline();
        if (newTl) {
          tlRef.current = newTl;
        }
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isExpanded]);

  const toggleMenu = () => {
    const tl = tlRef.current;
    if (!tl) return;
    if (!isExpanded) {
      setIsHamburgerOpen(true);
      setIsExpanded(true);
      tl.play(0);
    } else {
      setIsHamburgerOpen(false);
      tl.eventCallback("onReverseComplete", () => setIsExpanded(false));
      tl.reverse();
    }
  };

  const setCardRef = (i) => (el) => {
    if (el) cardsRef.current[i] = el;
  };

  return (
    <div
      className={`card-nav-container absolute left-1/2 -translate-x-1/2 w-[95%] max-w-[800px] z-99 top-6 ${className}`}
    >
      <nav
        ref={navRef}
        className={`card-nav ${isExpanded ? "open" : ""} 
          block h-[70px] p-0 relative overflow-hidden will-change-[height]
          rounded-4xl bg-zinc-950/80 backdrop-blur-md border border-white/10 shadow-2xl
          bg-[linear-gradient(to_bottom,rgba(255,255,255,0.05)_0%,transparent_100%)]
        `}
      >
        <div className="card-nav-top absolute inset-x-0 top-0 h-[70px] flex items-center justify-between px-6 z-10">
          <div
            className={`hamburger-menu ${
              isHamburgerOpen ? "open" : ""
            } group h-full flex flex-col items-center justify-center cursor-pointer gap-1.5 order-2 md:order-0`}
            onClick={toggleMenu}
            style={{ color: menuColor || "#fff" }}
          >
            <div
              className={`hamburger-line w-6 h-0.5 bg-current transition-all duration-300 ease-in-out ${
                isHamburgerOpen ? "translate-y-[3.5px] rotate-45" : ""
              }`}
            />
            <div
              className={`hamburger-line w-6 h-0.5 bg-current transition-all duration-300 ease-in-out ${
                isHamburgerOpen ? "-translate-y-[3.5px] -rotate-45" : ""
              }`}
            />
          </div>

          <div className="logo-container flex items-center md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 order-1 md:order-0">
            <Link to="/">
              <img
                src={logo}
                alt={logoAlt}
                className="logo h-8 drop-shadow-lg"
              />
            </Link>
          </div>

          <button
            type="button"
            onClick={handleCtaClick}
            className={`card-nav-cta-button hidden md:inline-flex rounded-full px-6 py-2.5 items-center font-medium cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95 gap-2`}
            style={{
              backgroundColor: user ? "#ef4444" : buttonBgColor, 
              color: buttonTextColor,
            }}
          >
            {user ? (
              <>
                <LogOut className="w-4 h-4" />
                Logout
              </>
            ) : (
              "Get Started"
            )}
          </button>
        </div>

        <div
          className={`card-nav-content absolute left-0 right-0 top-[70px] bottom-0 p-3 flex flex-col items-stretch gap-3 justify-start z-0 ${
            isExpanded
              ? "visible pointer-events-auto"
              : "invisible pointer-events-none"
          } md:flex-row md:items-end md:gap-4`}
        >
          {(items || []).slice(0, 4).map((item, idx) => (
            <div
              key={`${item.label}-${idx}`}
              className="nav-card select-none relative flex flex-col gap-2 p-5 rounded-3xl min-w-0 flex-[1_1_auto] md:h-full transition-transform active:scale-[0.98]"
              ref={setCardRef(idx)}
              style={{ backgroundColor: item.bgColor, color: item.textColor }}
            >
              <div className="nav-card-label font-medium tracking-tight text-xl md:text-2xl opacity-90">
                {item.label}
              </div>
              <div className="nav-card-links mt-auto flex flex-col gap-2 pt-4">
                {item.links?.map((lnk, i) => {
                  const isExternal = lnk.href.startsWith("http");
                  const isAnchor = lnk.href.startsWith("#");

                  if (isExternal || isAnchor) {
                    return (
                      <a
                        key={`${lnk.label}-${i}`}
                        className="nav-card-link inline-flex items-center gap-2 no-underline cursor-pointer transition-all duration-300 hover:translate-x-1 hover:opacity-100 opacity-70 text-sm md:text-base font-medium"
                        href={lnk.href}
                        target={isExternal ? "_blank" : "_self"}
                        rel={isExternal ? "noreferrer" : ""}
                      >
                        <GoArrowUpRight className="shrink-0" />
                        {lnk.label}
                      </a>
                    );
                  }

                  return (
                    <Link
                      key={`${lnk.label}-${i}`}
                      className="nav-card-link inline-flex items-center gap-2 no-underline cursor-pointer transition-all duration-300 hover:translate-x-1 hover:opacity-100 opacity-70 text-sm md:text-base font-medium"
                      to={lnk.href}
                      onClick={() => {
                        if (isExpanded) toggleMenu();
                      }}
                    >
                      <GoArrowUpRight className="shrink-0" />
                      {lnk.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </nav>
    </div>
  );
};

export default CardNav;
