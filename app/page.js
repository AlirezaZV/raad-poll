import Image from "next/image";
import InvitationHero from "./invitation-hero";
import RsvpForm from "./rsvp-form";

export default function InvitationPage() {
  return (
    <main>
      <InvitationHero />

      <section className="invitation" aria-label="دعوت‌نامه">
        <div className="invitation-inner">
          <p>
            به مناسبت روز جهانی افراد دارای معلولیت، باعث افتخار ما هست که از شما
            دعوت کنیم تا <mark>روز پنجشنبه ۱۲ آذرماه</mark>، در مجتمع آموزشی
            نیکوکاری رعد، به میزبانی کارآموزان و افراد دارای معلولیت، شاهد حضور
            ارزشمندتان باشیم.
          </p>
          <hr />
          <p>
            در این روز، پیش از آغاز همایش، فرصتی فراهم شده است تا از نزدیک با
            فعالیت‌های مجتمع آموزشی نیکوکاری رعد، آثار و محصولات افراد دارای
            معلولیت و فعالیت‌های انجمن‌های همراه آشنا شوید.
          </p>
          <div className="signature">
            <p>با احترام<br />علی خالویی</p>
            <p>مدیرعامل مجتمع آموزشی نیکوکاری رعد</p>
          </div>
        </div>
      </section>

      <section className="schedule" aria-labelledby="schedule-heading">
        <div className="schedule-inner">
          <h2 id="schedule-heading">برنامه رویداد</h2>
          <dl>
            <div className="schedule-row">
              <dt>ساعت ۱۵ تا ۱۶</dt>
              <dd>
                بازدید و آشنایی با مجموعه رعد، آثار و محصولات افراد دارای
                معلولیت و انجمن‌های همراه
              </dd>
            </div>
            <div className="schedule-row">
              <dt>ساعت ۱۶ تا ۱۸</dt>
              <dd>
                <ul>
                  <li>قرائت پیام دبیرکل سازمان ملل</li>
                  <li>جعبه؛ منصور ضابطیان</li>
                  <li>مربع آبی؛ نگار قربانی و پریسا ابولفضلی</li>
                  <li>مربع آبی؛ آرش برهمند و سیاوش صفاریان‌پور</li>
                  <li>کنسرت شب خاطره‌ها؛ نیما رئیسی</li>
                  <li>میزبان رویداد؛ مژده محمدی (خانم مژدگانی)</li>
                </ul>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="rsvp-section" id="rsvp" aria-labelledby="rsvp-heading">
        <div className="rsvp-panel">
          <h2 id="rsvp-heading">اعلام حضور</h2>
          <RsvpForm />
        </div>
      </section>

      <section className="venue" aria-labelledby="venue-heading">
        <div className="venue-inner">
          <a
            className="venue-map-link"
            href="https://nshn.ir/d8sbv24hOx44m5"
            target="_blank"
            rel="noopener"
          >
            <Image
              className="venue-map"
              src="/invitation/venue-map.webp"
              alt="باز کردن نقشهٔ محل برگزاری در نشان"
              width={725}
              height={732}
              unoptimized
            />
          </a>
          <div className="venue-copy">
            <h2 id="venue-heading">مشتاق دیدار شما هستیم</h2>
            <address>
              نشانی: شهرک غرب، خیابان هرمزان، خیابان پیروزان جنوبی، پلاک ۷۴
            </address>
            <a className="contact" href="tel:+989100988312">
              شماره تماس <bdi>۰۹۱۰۰۹۸۸۳۱۲</bdi>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
