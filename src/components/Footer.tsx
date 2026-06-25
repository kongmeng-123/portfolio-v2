import { ArrowUp, Mail } from 'lucide-react';
import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';


const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-white/10 bg-background">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left space-y-2">
          <div className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            PORTFOLIO.
          </div>
          <p className="text-text-muted text-sm">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>

        <div className="flex gap-6">
          <SocialLink icon={<FaGithub size={20} />} href="#" />
          <SocialLink icon={<FaLinkedin size={20} />} href="#" />

          <SocialLink icon={<Mail size={20} />} href="#" />
        </div>

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="p-3 glass rounded-full text-text-muted hover:text-primary transition-all hover:-translate-y-1"
        >
          <ArrowUp size={20} />
        </button>
      </div>
    </footer>
  );
};

const SocialLink = ({ icon, href }: { icon: React.ReactNode, href: string }) => (
  <a href={href} className="text-text-muted hover:text-primary transition-colors">
    {icon}
  </a>
);

export default Footer;
