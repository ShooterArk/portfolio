// Server component: static markup, visible on first paint (no intro animation).
// The background is the page's LCP element; the preload <link> (hoisted into
// <head> by React) lets the browser fetch it without waiting for stylesheets.
const HEADER_IMAGE = '/assets/imgs/background/bg4.jpg';

type HeaderProps = {
  title?: string;
  highlight?: string;
};

function Header({ title = 'About', highlight = 'Studio' }: HeaderProps) {
  return (
    <>
      <link rel="preload" as="image" href={HEADER_IMAGE} fetchPriority="high" />
      <div
        className="header page-header bg-img section-padding valign"
        style={{ backgroundImage: `url('${HEADER_IMAGE}')` }}
        data-overlay-dark="8"
      >
        <div className="container pt-80">
          <div className="row">
            <div className="col-12">
              <div className="text-center">
                <h1 className="text-u ls1 fz-80">
                  {title} <span className="fw-200">{highlight}</span>
                </h1>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Header;
