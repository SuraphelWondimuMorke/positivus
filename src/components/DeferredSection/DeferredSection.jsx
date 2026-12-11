import { useEffect, useRef, useState } from "react";
import "./deferredsection.css";

const skeletonCounts = {
  trustedby: 4,
  services: 6,
  proposal: 1,
  usecases: 3,
  workprocess: 6,
  contact: 1,
  footer: 1,
};

function SectionSkeleton({ variant }) {
  return (
    <div className={`section-skeleton section-skeleton--${variant}`} aria-hidden="true">
      {variant !== "trustedby" && (
        <div className="section-skeleton__heading">
          <span />
          <span />
        </div>
      )}
      <div className="section-skeleton__body">
        {Array.from({ length: skeletonCounts[variant] }, (_, index) => (
          <span className="section-skeleton__card" key={index} />
        ))}
      </div>
    </div>
  );
}

function DeferredSection({ id, label, variant, load }) {
  const sectionRef = useRef(null);
  const loadingRef = useRef(false);
  const [shouldLoad, setShouldLoad] = useState(
    () => !("IntersectionObserver" in window),
  );
  const [LoadedSection, setLoadedSection] = useState(null);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    if (shouldLoad) return undefined;

    const section = sectionRef.current;
    if (!section) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px 0px" },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [shouldLoad]);

  useEffect(() => {
    if (!shouldLoad || LoadedSection || loadError || loadingRef.current) return;

    loadingRef.current = true;
    load()
      .then(({ default: Section }) => setLoadedSection(() => Section))
      .catch((error) => {
        console.error(`Unable to load the ${label} section`, error);
        setLoadError(true);
      })
      .finally(() => {
        loadingRef.current = false;
      });
  }, [shouldLoad, LoadedSection, loadError, load, label]);

  return (
    <div
      className="deferred-section"
      data-variant={variant}
      id={id}
      ref={sectionRef}
      aria-busy={!LoadedSection && !loadError}
    >
      {LoadedSection ? (
        <LoadedSection />
      ) : loadError ? (
        <div className="section-load-error" role="alert">
          <p>Could not load {label}. Check your connection and try again.</p>
          <button type="button" onClick={() => setLoadError(false)}>
            Retry
          </button>
        </div>
      ) : (
        <SectionSkeleton variant={variant} />
      )}
    </div>
  );
}

export default DeferredSection;
