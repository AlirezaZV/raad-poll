import Image from "next/image";
import RsvpForm from "./rsvp-form";

export default function InvitationPage() {
  return (
    <main>
      <header className="hero">
        <div className="hero-inner">
          <h1 className="visually-hidden">قصه‌ی من در شهر</h1>
          <p className="visually-hidden">
            روایت‌هایی از تجربه زیستن با معلولیت در جامعه
          </p>
          <Image
            className="hero-art"
            src="/invitation/hero.webp"
            alt="تصویرسازی رویداد رعد با حضور افراد دارای معلولیت"
            width={1080}
            height={928}
            preload
            unoptimized
          />
          <a className="hero-rsvp" href="#rsvp">اعلام حضور</a>
        </div>
      </header>

      <section className="invitation" aria-label="دعوت‌نامه">
        <div className="invitation-inner">
          <p>
            به مناسبت روز جهانی افراد دارای معلولیت، باعث افتخار ما هست که از شما
            دعوت کنیم تا <mark>روز پنجشنبه ۱۲ آذرماه</mark>، در مجتمع آموزشی
            نیکوکاری رعد میزبان حضور ارزشمندتان باشیم.
          </p>
          <hr />
          <p className="invitation-highlight">
            در این روز، پیش از آغاز همایش، فرصتی فراهم شده است تا از نزدیک با
            فعالیت‌های مجتمع آموزشی نیکوکاری رعد، آثار و محصولات افراد دارای
            معلولیت و فعالیت‌های انجمن‌های همراه آشنا شوید.
          </p>
          <div className="signature">
            <Image
              className="signature-portrait"
              src="/invitation/portrait.webp"
              alt=""
              width={164}
              height={164}
              unoptimized
            />
            <div className="signature-copy">
              <p className="signature-name">با احترام<br />علی خالویی</p>
              <p className="signature-role">مدیرعامل مجتمع آموزشی نیکوکاری رعد</p>
            </div>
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
              <dd>همایش گرامیداشت روز جهانی افراد دارای معلولیت</dd>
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
          <Image
            className="venue-map"
            src="/invitation/venue-map.webp"
            alt="نقشه‌ی محل برگزاری رویداد، نزدیک تقاطع هرمزگان و سیزدهم"
            width={310}
            height={310}
            unoptimized
          />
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
