import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

const Accessibility = () => (
  <>
    <Helmet>
      <title>הצהרת נגישות — Cypel</title>
      <meta name="description" content="הצהרת נגישות של אתר Cypel — פרטי הנגשה, תקנים ודרכי יצירת קשר." />
      <link rel="canonical" href="https://cypel.io/accessibility" />
      <meta property="og:title" content="הצהרת נגישות — Cypel" />
      <meta property="og:description" content="הצהרת נגישות של אתר Cypel — פרטי הנגשה, תקנים ודרכי יצירת קשר." />
      <meta property="og:url" content="https://cypel.io/accessibility" />
      <meta property="og:type" content="website" />
    </Helmet>
    <main dir="rtl" lang="he" className="min-h-dvh mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 md:py-20">
      <Link to="/" className="nav-link !px-0 text-primary">חזרה לדף הבית</Link>
      <h1 className="section-title mt-6 mb-8">
        הצהרת נגישות
      </h1>
      <div className="space-y-5 text-lg leading-relaxed">
        <p>
          אתר Cypel פועל להנגשת תכניו עבור כלל הציבור, לרבות אנשים עם מוגבלות,
          בהתאם להוראות חוק שוויון זכויות לאנשים עם מוגבלות, התשנ״ח-1998, ולתקנות הנגישות.
        </p>
        <p>
          אנו משקיעים מאמצים על-מנת לעמוד בתקן הישראלי ת״י 5568 ברמת AA, המבוסס על הנחיות
          WCAG 2.1 של ארגון W3C.
        </p>
        <p>
          האתר תומך בניווט באמצעות מקלדת, מבני כותרות סמנטיים, ניגודיות צבעים מתאימה, וטקסטים
          חלופיים לתמונות. ייתכן ובחלקים מסוימים של האתר נמצאו רכיבים שטרם הונגשו במלואם, ואנו
          פועלים לתקנם.
        </p>
        <p>
          אם נתקלתם בקושי בגלישה או ברכיב שאינו נגיש, נשמח שתפנו אלינו ונטפל בנושא בהקדם.
        </p>
        <p className="font-semibold">פרטי רכז הנגישות:</p>
        <ul className="list-disc ps-6 space-y-1">
          <li>שם: אסף אפלבאום</li>
          <li>טלפון: <a href="tel:+972528373362" dir="ltr" className="text-primary underline">052-837-3362</a></li>
          <li>דוא״ל ניתן לקבלת קישור דרך עמוד יצירת הקשר</li>
        </ul>
        <p className="text-muted-foreground text-sm">תאריך עדכון אחרון: {new Date().getFullYear()}</p>
      </div>
    </main>
  </>
);

export default Accessibility;
