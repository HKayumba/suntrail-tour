import Script from "next/script";
import Footer from "@/components/layout/Footer";
import {
  getHomepageHtml,
  getReviewsWidgetId,
  splitHomepageHtmlAtFaq,
  splitHomepageHtmlAtTestimonials,
} from "@/lib/homepage-circuits";
import { getLocale } from "next-intl/server";
import Destinations from "@/components/home/Destinations";
import Testimonials from "@/components/home/Testimonials";
import FAQs from "@/components/home/FAQs";
import Tours from "@/components/home/Tours";
import BirdingTours from "@/components/home/BirdingTours";
import WhySuntrail from "@/components/home/WhySuntrail";
import CTA from "@/components/home/CTA";

export default async function Home() {
  const locale = await getLocale();
  const { before, after } = splitHomepageHtmlAtTestimonials(
    getHomepageHtml(locale),
  );
  const { before: beforeFaq, after: afterFaq } = splitHomepageHtmlAtFaq(after);
  const reviewsWidgetId = getReviewsWidgetId(locale);

  return (
    <>
      <main>
        <div dangerouslySetInnerHTML={{ __html: before }} />
        <Destinations />
        <Tours />
        <BirdingTours />
        <WhySuntrail />
        <Testimonials widgetId={reviewsWidgetId} />
        <div dangerouslySetInnerHTML={{ __html: beforeFaq }} />
        <FAQs />
        {/* <div dangerouslySetInnerHTML={{ __html: afterFaq }} /> */}
        <CTA />
      </main>
      <Footer />
      <Script src="https://elfsightcdn.com/platform.js" strategy="lazyOnload" />
    </>
  );
}
