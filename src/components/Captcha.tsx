import HCaptcha from "@hcaptcha/react-hcaptcha";

/** Shared site key that Web3Forms publishes for its free plan. */
const SITE_KEY = "50b2fe65-b00b-4b9e-ad62-3ba471098be2";

const Captcha = ({ onVerify, onError }: { onVerify: (token: string) => void; onError: () => void }) => (
  <HCaptcha
    sitekey={SITE_KEY}
    reCaptchaCompat={false}
    sentry={false}
    size={window.innerWidth < 390 ? "compact" : "normal"}
    theme={document.documentElement.classList.contains("dark") ? "dark" : "light"}
    onVerify={onVerify}
    onError={onError}
  />
);

export default Captcha;
