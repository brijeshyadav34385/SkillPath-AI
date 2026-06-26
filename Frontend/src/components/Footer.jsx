import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white p-5">
      <div className="text-center">
        <p>
          © 2026 SkillPath AI. SDG 4: Quality Education.
        </p>
        <div className="flex justify-center gap-5 mt-3">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;