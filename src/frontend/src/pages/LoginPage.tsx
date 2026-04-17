import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAuth } from "@/hooks/use-auth";
import { useNavigate } from "@tanstack/react-router";
import { Calendar, Shield, Stethoscope, Users } from "lucide-react";
import { useEffect } from "react";

const features = [
  {
    icon: Calendar,
    title: "Smart Scheduling",
    desc: "Effortlessly manage appointments and provider availability",
  },
  {
    icon: Users,
    title: "Patient Records",
    desc: "Complete medical histories, vitals, and treatment plans",
  },
  {
    icon: Shield,
    title: "Secure & Private",
    desc: "Built on Internet Computer for decentralized data security",
  },
];

export default function LoginPage() {
  const { isAuthenticated, isLoading, login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate({ to: "/dashboard" });
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-border bg-card">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary/10">
            <Stethoscope className="w-5 h-5 text-primary" />
          </div>
          <span className="font-display font-bold text-xl text-foreground tracking-tight">
            ClinicHub
          </span>
        </div>
        <Button
          onClick={login}
          disabled={isLoading}
          className="bg-primary text-primary-foreground hover:bg-primary/90"
          data-ocid="login.login_button"
        >
          {isLoading ? "Loading..." : "Sign In"}
        </Button>
      </header>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Stethoscope className="w-4 h-4" />
            Health Clinic Management
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
            Modern care,
            <br />
            <span className="text-primary">simplified management</span>
          </h1>
          <p className="text-muted-foreground text-lg leading-relaxed mb-8">
            ClinicHub unifies appointments, patient records, billing, and staff
            management into one elegant platform built for healthcare
            professionals.
          </p>
          <Button
            size="lg"
            onClick={login}
            disabled={isLoading}
            className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8 py-6 rounded-xl shadow-md"
            data-ocid="login.hero_login_button"
          >
            {isLoading ? "Connecting..." : "Get Started with Internet Identity"}
          </Button>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-3xl w-full">
          {features.map((f) => (
            <Card
              key={f.title}
              className="border-border bg-card hover:shadow-md transition-shadow"
            >
              <CardHeader className="pb-2">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-2">
                  <f.icon className="w-5 h-5 text-primary" />
                </div>
                <CardTitle className="text-base font-semibold">
                  {f.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">
                  {f.desc}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-5 text-xs text-muted-foreground border-t border-border bg-muted/30">
        © {new Date().getFullYear()}. Built with love using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          className="text-primary hover:underline"
          target="_blank"
          rel="noreferrer"
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}
