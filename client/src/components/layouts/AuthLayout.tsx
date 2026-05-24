interface AuthLayoutProps {
  title: string;
  subTitle: string;
  children: React.ReactNode;
}

const AuthLayout = ({ title, subTitle, children }: AuthLayoutProps) => {
  return (
    <div className="w-full min-h-screen bg-background flex items-center justify-center px-4 py-8">
      <section className="w-full max-w-md bg-surface border border-border rounded-xl p-6 shadow-sm">
        <div className="text-center space-y-1.5 mb-6">
          <h1 className="text-foreground text-2xl font-black">{title}</h1>
          <p className="text-muted text-sm">{subTitle}</p>
        </div>
        {children}
      </section>
    </div>
  );
};

export default AuthLayout;
