import { FaGithub, FaLinkedin } from "react-icons/fa";
function Footer() {
  return (
    <footer className="w-full border-t border-border px-6 py-8">
      <div className="mx-auto flex h-20 w-full max-w-360 items-center justify-between">
        <div className="flex flex-col gap-2">
          <a href="/" className="text-x font-semibold">
            Yasmin
          </a>
          <p className="text-base text-secondary">© 2026 Yasmin</p>
        </div>
        <div className="pflex-row flex flex-row gap-2">
          <a
            href="https://github.com/ysmnbuilds"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Github profile"
          >
            <FaGithub size={24} />
          </a>
          <a
            href="https://www.linkedin.com/in/yasmin-haanpaa/"
            className="text-x font-semibold"
          >
            <FaLinkedin size={24} />
          </a>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
