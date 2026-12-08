'use client';
import React, { useEffect, useState } from 'react';
import { PopupButton } from "react-calendly";

interface CalendlyPopupProps {
  text: string;
  className?: string;
}

const CalendlyPopup = (props: CalendlyPopupProps) => {
  // The modal is portaled into <body>, which exists on every page. It used to
  // be a page-specific element passed in by the parent (the home header),
  // which was null on other pages, so react-calendly threw on click and
  // crashed the page. `document` only exists in the browser, so it's read
  // after mount; the button can't be clicked before hydration anyway.
  const [rootElement, setRootElement] = useState<HTMLElement | null>(null);
  useEffect(() => {
    setRootElement(document.body);
  }, []);

  return (
    <PopupButton
    url="https://calendly.com/yawar-shah/30min?hide_gdpr_banner=1&background_color=1a1a1a&text_color=ffffff&primary_color=fd5b38"
    // react-calendly's type requires an element; it's only read once the
    // popup opens, which can't happen before the effect above has run.
    rootElement={rootElement as HTMLElement}
    text={props.text}
    className={props.className}
  />
  );
};

export default CalendlyPopup;
