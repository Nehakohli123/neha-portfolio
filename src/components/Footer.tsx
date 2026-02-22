const Footer = () => {
  return (
    <footer className="py-8 border-t border-border">
      <div className="container px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Neha. 
          </p>
          <p className="text-sm text-muted-foreground">
            Aspiring Product Manager
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;