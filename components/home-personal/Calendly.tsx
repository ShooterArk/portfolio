'use client';
import React from 'react';
import { PopupButton } from "react-calendly";

interface CalendlyPopupProps {
  text: string;
  className?: string;
  // null until the parent has mounted and read its ref.
  rootElement: HTMLElement | null;
}

const CalendlyPopup = (props: CalendlyPopupProps) => {

  return (
    <PopupButton
    url="https://calendly.com/yawar-shah/30min?hide_gdpr_banner=1&background_color=1a1a1a&text_color=ffffff&primary_color=fd5b38"
    // react-calendly types require an element; only used when the popup opens.
    rootElement={props.rootElement as HTMLElement}
    text={props.text}
    className={props.className}
  />
  );
};

export default CalendlyPopup;
