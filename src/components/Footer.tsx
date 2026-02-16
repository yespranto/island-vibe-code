const Footer = () => {
  return (
    <footer className="border-t border-border/30 py-8">
      <div className="reggae-stripe mb-8" />
      <div className="container mx-auto px-4 text-center">
        <p className="font-display text-xl text-primary text-glow-green mb-2">
          🌴 Phratamnak Reggae Bar
        </p>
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
