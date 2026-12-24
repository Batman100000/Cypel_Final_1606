import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import LegalPage from "@/components/LegalPage";
import { WHATSAPP_URL } from "@/lib/site";

const Accessibility = () => (
  <>
    <Helmet>
      <title>הצהרת נגישות — Cypel</title>
      <meta name="description" content="הצהרת נגישות של אתר Cypel — פרטי הנגשה, תקנים ודרכי יצירת קשר." />
      <link rel="canonical" href="https://cypel-security.vercel.app/accessibility" />
    </Helmet>
    <LegalPage title="הצהרת נגישות" hebrew>
      <p>
        אתר Cypel פועל להנגשת תכניו עבור כלל הציבור, לרבות אנשים עם מוגבלות, בהתאם לחוק שוויון זכויות
        לאנשים עם מוגבלות, התשנ״ח-1998, ולתקנות הנגישות.
      </p>
      <p>
        אנו משקיעים מאמצים לעמוד בתקן הישראלי ת״י 5568 ברמת AA, המבוסס על הנחיות <bdi>WCAG</bdi> של ארגון <bdi>W3C</bdi>.
      </p>

      <h2>מה הונגש באתר</h2>
      <ul>
        <li>ניווט מלא במקלדת, עם סימון ברור של הרכיב הפעיל וקישור לדילוג ישיר לתוכן.</li>
        <li>מבנה כותרות סמנטי ותיאורים חלופיים, לשימוש בקורא מסך.</li>
        <li>ניגודיות צבעים מותאמת במצב בהיר ובמצב כהה, עם כפתור מעבר ביניהם.</li>
        <li>תצוגה מותאמת לטלפון נייד ולהגדלת טקסט בדפדפן.</li>
        <li>ביטול אנימציות כשמוגדרת במכשיר העדפה להפחתת תנועה.</li>
      </ul>

      <h2>מגבלות ידועות</h2>
      <p>
        ייתכן שחלקים מסוימים באתר טרם הונגשו במלואם. קישורים לשירותים חיצוניים, כמו <bdi>WhatsApp</bdi> ו‑<bdi>LinkedIn</bdi>,
        מובילים לאתרים שאינם בשליטתנו ונגישותם באחריות מפעיליהם.
      </p>

      <h2>נתקלתם בבעיה?</h2>
      <p>
        ספרו לנו באיזה עמוד מדובר, מה ניסיתם לעשות ובאיזה דפדפן או טכנולוגיה מסייעת השתמשתם, ונטפל בנושא בהקדם.
      </p>
      <ul>
        <li><Link to="/contact">לטופס הפנייה</Link> (באנגלית, אפשר לכתוב בו בעברית)</li>
        <li><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">לפנייה ב‑<bdi>WhatsApp</bdi></a></li>
      </ul>
      <p className="legal-date">עודכן לאחרונה: 24 בדצמבר 2026</p>
    </LegalPage>
  </>
);

export default Accessibility;
