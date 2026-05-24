import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Button from "../ui/Button";

const CTASection = () => (
  <section className="w-full max-w-2xl mx-auto px-4">
    <div className="flex flex-col items-center text-center gap-6 p-12 bg-surface border border-border rounded-2xl">
      <h2 className="text-3xl font-black text-foreground">
        Ready to hear from your users?
      </h2>
      <p className="text-muted">
        Create your board in seconds. No credit card. No catch.
      </p>
      <Link to="/register">
        <Button label="Create your board" icon={ArrowRight} />
      </Link>
    </div>
  </section>
);

export default CTASection;
