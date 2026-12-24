import { Helmet } from "react-helmet-async";
import LegalPage from "@/components/LegalPage";
import { WHATSAPP_URL } from "@/lib/site";

const Privacy = () => (
  <>
    <Helmet>
      <title>Privacy Note — Cypel</title>
      <meta name="description" content="Privacy policy and data practices for Cypel." />
      <link rel="canonical" href="https://cypel-security.vercel.app/privacy" />
    </Helmet>
    <LegalPage title="Privacy Note">
      <p>
        <a href="#he" lang="he">לגרסה בעברית</a>
      </p>
      <p>
        Cypel respects your privacy. This website is operated by Cypel (Asaf Apelbaum), which is responsible for
        the personal data described here.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li><strong>When you use the contact form:</strong> your name, email address, topic and message are delivered to our inbox by the form service Web3Forms, which also keeps a copy.</li>
        <li><strong>When you contact us</strong> on WhatsApp, LinkedIn or by phone: the details you choose to send. Those services also process your data under their own policies.</li>
        <li><strong>When you browse:</strong> our hosting provider, Vercel, processes technical data such as your IP address and browser type to deliver and secure the site.</li>
        <li><strong>On your device:</strong> your light or dark theme choice, and the times of recent form messages to limit spam, stored in your browser. They are not sent to us.</li>
      </ul>
      <p>We do not use advertising or analytics cookies, and we do not sell personal data.</p>

      <h2>How we use it</h2>
      <p>
        We use the details you send only to answer your inquiry and provide the services you ask for. You have no legal
        duty to give them, but without contact details we cannot reply. We keep them in our own mailbox only as long as needed
        for your inquiry and any work that follows, or as the law requires.
      </p>

      <h2>Who else handles it</h2>
      <p>
        Messages sent from the form go from your browser to the form service Web3Forms, which also receives technical
        data such as your IP address, and arrive in our mailbox provider. Web3Forms keeps a copy of each message for up to three years, unless we
        delete it sooner. If you send many messages in a short time,
        the security service hCaptcha checks that you are not a bot and processes technical data about your device. These providers may process data outside Israel, including in the
        United States. We share your details with no one else unless the law requires it.
      </p>

      <h2>Your rights</h2>
      <p>
        You may ask to see, correct or delete the information we hold about you. Contact Asaf Apelbaum
        on <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">WhatsApp</a> or
        at <a href="tel:+972528373362" className="whitespace-nowrap">+972 52-837-3362</a>.
      </p>
      <p>
        <strong>Opt out at any time:</strong> reply "opt out" to any email from us, or tell us on WhatsApp. We will stop
        contacting you and delete your details, including the copy at Web3Forms, unless the law requires us to keep them.
      </p>
      <p className="legal-date">Last updated: December 24, 2026</p>

      <section id="he" dir="rtl" lang="he" className="legal legal-alt">
        <h2 className="legal-alt-title">מדיניות פרטיות</h2>
        <p>
          <bdi>Cypel</bdi> מכבדת את פרטיותך. האתר מופעל על ידי <bdi>Cypel</bdi> (אסף אפלבאום), האחראית על המידע האישי המתואר כאן.
        </p>
        <h3>איזה מידע נאסף</h3>
        <ul>
          <li><strong>בטופס יצירת הקשר:</strong> השם, כתובת המייל, הנושא וההודעה נשלחים לתיבה שלנו דרך שירות הטפסים <bdi>Web3Forms</bdi>, ששומר גם עותק.</li>
          <li><strong>בפנייה אלינו</strong> ב‑<bdi>WhatsApp</bdi>, ב‑<bdi>LinkedIn</bdi> או בטלפון: הפרטים שבחרת לשלוח. שירותים אלה מעבדים מידע גם לפי המדיניות שלהם.</li>
          <li><strong>בגלישה באתר:</strong> ספקית האחסון שלנו, <bdi>Vercel</bdi>, מעבדת מידע טכני כמו כתובת <bdi>IP</bdi> וסוג דפדפן, לצורך הצגת האתר ואבטחתו.</li>
          <li><strong>במכשיר שלך:</strong> הבחירה במצב בהיר או כהה, ומועדי השליחה האחרונים מהטופס לצורך מניעת ספאם, נשמרים בדפדפן ואינם נשלחים אלינו.</li>
        </ul>
        <p>איננו משתמשים בעוגיות פרסום או ניתוח ואיננו מוכרים מידע אישי.</p>
        <h3>איך משתמשים במידע</h3>
        <p>
          הפרטים משמשים רק למענה לפנייתך ולמתן השירותים שביקשת. אין חובה חוקית למסור אותם, אך בלי פרטי קשר לא נוכל לחזור אליך.
          הם נשמרים בתיבה שלנו רק כל עוד הם נחוצים לטיפול בפנייה ולעבודה שבעקבותיה, או כנדרש בחוק.
        </p>
        <h3>מי עוד מטפל במידע</h3>
        <p>
          הודעות מהטופס נשלחות מהדפדפן לשירות הטפסים <bdi>Web3Forms</bdi>, שמקבל גם מידע טכני כמו כתובת <bdi>IP</bdi>, ומגיעות
          לספק תיבת המייל שלנו. <bdi>Web3Forms</bdi> שומר עותק של כל הודעה עד שלוש שנים, אלא אם נמחק אותו קודם. אם נשלחות הודעות רבות בזמן קצר, שירות האבטחה <bdi>hCaptcha</bdi> מוודא שלא מדובר ברובוט ומעבד מידע טכני על המכשיר. ספקים אלה עשויים לעבד מידע מחוץ לישראל, לרבות בארצות הברית. איננו מעבירים את
          הפרטים לאף גורם אחר, אלא אם החוק מחייב זאת.
        </p>
        <h3>הזכויות שלך</h3>
        <p>
          אפשר לבקש לעיין במידע שנשמר עליך, לתקן אותו או למחוק אותו, בפנייה לאסף אפלבאום
          ב‑<a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">WhatsApp</a> או
          בטלפון <a href="tel:+972528373362" dir="ltr">052-837-3362</a>.
        </p>
        <p>
          <strong>הסרה בכל עת:</strong> אפשר להשיב "הסר" לכל מייל מאיתנו או לכתוב לנו ב‑<bdi>WhatsApp</bdi>. נפסיק לפנות אליך ונמחק את פרטיך,
          כולל העותק ב‑<bdi>Web3Forms</bdi>, אלא אם החוק מחייב לשמור אותם.
        </p>
        <p className="legal-date">עודכן לאחרונה: 24 בדצמבר 2026</p>
      </section>
    </LegalPage>
  </>
);

export default Privacy;
