import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Button from "../ui/Button";
import Badge from "../ui/Badge";

const HeroSection = () => (
  <section className="flex flex-col items-center text-center gap-6 py-20 px-4">
    <Badge label="Free & Open Source" />
    <h1 className="text-5xl sm:text-6xl font-black text-foreground leading-tight max-w-2xl">
      Collect feedback. <span className="text-primary">Build better.</span>
    </h1>
    <p className="text-muted text-lg max-w-xl">
      A public feedback board for your product. Let users report bugs, request
      features, and vote on what matters most — all in one place.
    </p>
    <div className="flex items-center gap-3 flex-wrap justify-center">
      <Link to="/register">
        <Button label="Get Started" icon={ArrowRight} />
      </Link>
      <Link
        to="/boards"
        className="text-sm font-medium text-muted hover:text-foreground transition-colors underline underline-offset-4"
      >
        Browse public boards
      </Link>
    </div>
  </section>
);

export default HeroSection;
