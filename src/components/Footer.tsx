import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="border-t border-border/30 py-8">
      <div className="reggae-stripe mb-8" />
      <div className="container mx-auto px-4 flex flex-col items-center text-center">
        <img src={logo} alt="Phratamnak Reggae Bar" className="h-16 w-auto object-contain mb-3" />
        <p className="text-sm text-muted-foreground mb-4">
          Caribbean soul in the heart of Pattaya
        </p>
        <p className="text-xs text-muted-foreground/60">
          © {new Date().getFullYear()} Phratamnak Reggae Bar. One love.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
