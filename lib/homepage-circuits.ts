import { circuitsData } from "@/data/circuits";
import { homepageHtml } from "@/lib/homepage-html";
import { translateHomepageMarkup } from "@/lib/homepage-translations";

const wrapperOpen = '<div class="swiper-wrapper">';
const sliderMarker = '<div class="banner-tour-pack-slider">';
const wrapperCloseMarker =
  '            </div>\r\n            </div>\r\n            <div class="swiper-nav-pag-area">';
const defaultFrenchReviewsWidgetId = "13fe220e-0974-4e1a-bea3-18651203c810";

function renderCircuitSlides() {
  return circuitsData
    .map(
      (circuit) => `
                    <div class="swiper-slide">
                        <div class="tour-item">
                            <div class="thumb image-transform radius-10">
                                <img class="hover-image" src="${circuit.image}" width="185" alt="${circuit.title}">
                            </div>
                            <div class="content">
                                <div class="top">
                                    <span class="review"><i class="fa-sharp fa-solid fa-star"></i> ${circuit.category}</span>
                                    
                                </div>
                                <h3 class="title line-clamp-2"><a href="/circuits/${circuit.slug}">${circuit.title}</a></h3>
                                <div class="bottom">
                                    <p class="price mb-0">À partir de <br /> ${circuit.price}</p>
                                    <a class="rts-btn btn-primary" href="/circuits/${circuit.slug}">Reserver</a>
                                </div>
                            </div>
                        </div>
                    </div>`,
    )
    .join("");
}

export function getReviewsWidgetId(locale = "fr") {
  return locale === "en"
    ? process.env.NEXT_PUBLIC_ELFSIGHT_REVIEWS_EN_ID ?? defaultFrenchReviewsWidgetId
    : process.env.NEXT_PUBLIC_ELFSIGHT_REVIEWS_FR_ID ??
        defaultFrenchReviewsWidgetId;
}

export function getHomepageHtml(locale = "fr") {
  const sliderStart = homepageHtml.indexOf(sliderMarker);
  const wrapperStart =
    homepageHtml.indexOf(wrapperOpen, sliderStart) + wrapperOpen.length;
  const wrapperEnd = homepageHtml.indexOf(wrapperCloseMarker, wrapperStart);

  const markup =
    sliderStart < 0 || wrapperStart < wrapperOpen.length || wrapperEnd < 0
      ? homepageHtml
      : `${homepageHtml.slice(0, wrapperStart)}${renderCircuitSlides()}\r\n${homepageHtml.slice(wrapperEnd)}`;
  const translatedMarkup = translateHomepageMarkup(markup, locale);
  const reviewsWidgetId = getReviewsWidgetId(locale);

  return reviewsWidgetId
    ? translatedMarkup.replaceAll(
        `elfsight-app-${defaultFrenchReviewsWidgetId}`,
        `elfsight-app-${reviewsWidgetId}`,
      )
    : translatedMarkup;
}

/** Split around the existing static testimonial section for React rendering. */
export function splitHomepageHtmlAtTestimonials(html: string) {
  const startMarker = "<!-- rts Testimonials area start -->";
  const endMarker = "<!-- rts Testimonials area end -->";
  const start = html.indexOf(startMarker);
  const end = html.indexOf(endMarker, start + startMarker.length);

  if (start === -1 || end === -1) {
    return { before: html, after: "" };
  }

  return {
    before: html.slice(0, start),
    after: html.slice(end + endMarker.length),
  };
}

/** Split around the existing static FAQ section for React rendering. */
export function splitHomepageHtmlAtFaq(html: string) {
  const startMarker = "<!-- rts faq area start -->";
  const endMarker = "<!-- rts faq area end -->";
  const start = html.indexOf(startMarker);
  const end = html.indexOf(endMarker, start + startMarker.length);

  if (start === -1 || end === -1) {
    return { before: html, after: "" };
  }

  return {
    before: html.slice(0, start),
    after: html.slice(end + endMarker.length),
  };
}
