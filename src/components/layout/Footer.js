import Icon from '../ui/Icon';
import SocialIcons from '../ui/SocialIcons';

export default function Footer() {
  return (
    <footer id="contact" className="site-footer container">
      <div id="about" className="footer-about">
        <a className="brand" href="#home"><Icon size={30} /><span>Farm<span className="brand-light">Manager</span></span></a>
        <p>Discover farms across Ukraine.<br />
          Compare locations, animal counts and fan power in one place.</p>
      </div>
      <hr />
      <SocialIcons />
      <hr />
      <p className="copyright">© {new Date().getFullYear()} Farm Manager · Educational project</p>
    </footer>
  );
}
