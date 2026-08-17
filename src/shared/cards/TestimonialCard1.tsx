export type TestimonialCard1Props = {
  logo?: string;
  logoWidth?: number;
  logoHeight?: number;
  name: string;
  position: string;
  company: string;
  comment: string;
  className?: string;
  [key: string]: any;
};

export default function TestimonialCard1({
  logo,
  logoWidth = 100,
  logoHeight = 25,
  name,
  position,
  company,
  comment,
  className,
}: TestimonialCard1Props) {
  return (
    <div className={className}>
      <div className="testimonial-cart-wrap p-xxl-5 p-lg-4 p-md-5 p-3">
        <div className="rectangular" />
        {logo && (
          <div className="testimonial-top d-flex align-items-center justify-content-start mb-4">
            <div className="testimonial-top-logo">
              <img src={logo} alt="brand" width={logoWidth} height={logoHeight} />
            </div>
          </div>
        )}
        <div className="testimonial-bottom-wrap">
          <div className="testimonial-content">
            <p className="testimonial-content-text neutral-0 fz-font-3xl fw-400 text-truncate-4">&quot;{comment}&quot;</p>
            <div className="testimonial-content-author mt-40">
              <h6 className="testimonial-content-author-name common-white fw-600 mb-1">{name}</h6>
              <p className="testimonial-content-author-position m-0">{position}</p>
              <p className="testimonial-content-author-company m-0">{company}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


