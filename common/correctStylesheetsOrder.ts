interface CorrectStylesheetsOrderProps {
  preview: boolean;
  lightMode: boolean;
  showcases: boolean;
}

export default function correctStylesheetsOrder({
  preview,
  lightMode,
  showcases,
}: CorrectStylesheetsOrderProps) {
  const previewStylesheet = document.querySelector<HTMLLinkElement>(
    `link[href="/landing-preview/css/preview-style.css"]`
  );
  const globalDarkStylesheet = document.querySelector<HTMLLinkElement>(
    `link[href="/dark/assets/css/style.css"]`
  );
  const globalLightStylesheet = document.querySelector<HTMLLinkElement>(
    `link[href="/light/assets/css/style.css"]`
  );
  const pluginsDarkStylesheet = document.querySelector<HTMLLinkElement>(
    `link[href="/dark/assets/css/plugins.css"]`
  );
  const pluginsLightStylesheet = document.querySelector<HTMLLinkElement>(
    `link[href="/light/assets/css/plugins.css"]`
  );

  if (lightMode && !preview) {
    if (pluginsLightStylesheet) document.head.append(pluginsLightStylesheet);
    if (globalLightStylesheet) document.head.append(globalLightStylesheet);

    const pluginsStylesheets = document.querySelectorAll(
      `link[href="/light/assets/css/plugins.css"]`
    );
    if (pluginsStylesheets.length > 1) {
      pluginsStylesheets[0].remove();
    }

    const globalStylesheets = document.querySelectorAll(
      `link[href="/light/assets/css/style.css"]`
    );
    if (globalStylesheets.length > 1) {
      globalStylesheets[0].remove();
    }

    if (showcases) {
      const pluginsStylesheets = document.querySelector(
        `link[href="/dark/assets/css/plugins.css"]`
      );
      if (pluginsStylesheets) pluginsStylesheets.remove();
      const globalStylesheets = document.querySelector(
        `link[href="/dark/assets/css/style.css"]`
      );
      if (globalStylesheets) globalStylesheets.remove();
    }
  }
  if (!lightMode && !preview) {
    if (pluginsDarkStylesheet) document.head.append(pluginsDarkStylesheet);
    if (globalDarkStylesheet) document.head.append(globalDarkStylesheet);

    const pluginsStylesheets = document.querySelectorAll(
      `link[href="/dark/assets/css/plugins.css"]`
    );
    if (pluginsStylesheets.length > 1) {
      pluginsStylesheets[0].remove();
    }

    const globalStylesheets = document.querySelectorAll(
      `link[href="/dark/assets/css/style.css"]`
    );
    if (globalStylesheets.length > 1) {
      globalStylesheets[0].remove();
    }
  }

  if (preview && previewStylesheet) {
    if (previewStylesheet) document.head.append(previewStylesheet);
    if (globalLightStylesheet) globalLightStylesheet.remove();
    if (pluginsLightStylesheet) pluginsLightStylesheet.remove();
  } else if (!preview && previewStylesheet) {
    previewStylesheet.remove();
  }
}
