"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { authService } from "@/services/auth.service";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Terminal, Lock, Sliders, PieChart, ArrowRight, ShieldCheck } from "lucide-react";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const { setUser } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    try {
      const user = await authService.login(data);
      setUser(user);
      toast.success("Login successful! Redirecting...");
      
      router.push("/dashboard");
    } catch (error) {
      const err = error as { response?: { data?: { error?: { message?: string } } } };
      toast.error(err.response?.data?.error?.message || "Login failed");
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    try {
      const user = await authService.loginWithGoogle();
      setUser(user);
      toast.success("Login successful! Redirecting...");
      router.push("/dashboard");
    } catch (error) {
      const err = error as any;
      toast.error(err?.response?.data?.error?.message || err.message || "Google Login failed");
      setIsLoading(false);
    }
  };

  const handleQuickFillAdmin = () => {
    setValue("email", "admin1@smartstock.local", { shouldValidate: true });
    setValue("password", "admin123", { shouldValidate: true });
    toast.success("Loaded administrator credentials!");
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 text-slate-900 dark:text-slate-100 flex items-center justify-center p-4 sm:p-8 md:p-12 relative overflow-hidden bg-[linear-gradient(to_right,rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.03)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:32px_32px]">
      
      {/* Brutalist Geometric Background Objects */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-primary/10 border-4 border-slate-900/5 dark:border-slate-100/5 rotate-12 pointer-events-none rounded-2xl" />
      <div className="absolute bottom-10 right-10 w-48 h-48 bg-primary/5 border-4 border-slate-900/5 dark:border-slate-100/5 -rotate-45 pointer-events-none rounded-3xl" />

      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center relative z-10">
        
        {/* Left Column: System Content */}
        <div className="lg:col-span-7 space-y-8 text-left">
          <div className="space-y-4">
            <span className="bg-primary text-primary-foreground border-[3px] border-slate-900 dark:border-slate-100 px-4 py-1.5 font-black inline-block text-xs uppercase tracking-wider shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] dark:shadow-[3px_3px_0px_0px_rgba(255,255,255,1)]">
              Enterprise Dashboard
            </span>
            <h1 className="text-5xl sm:text-6xl font-black tracking-tighter leading-none uppercase">
              SellFlow<span className="text-primary block sm:inline">.io</span>
            </h1>
            <p className="text-lg font-bold text-muted-foreground max-w-xl">
              A high-contrast, AI-powered smart warehouse utility optimizing product velocity, reorder limits, and checkout flows.
            </p>
          </div>

          {/* Brutalist Bullet Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-card p-5 border-[3px] border-slate-900 dark:border-slate-100 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] dark:shadow-[4px_4px_0px_0px_rgba(241,245,249,1)]">
              <div className="p-2 bg-primary/10 border-2 border-slate-900 dark:border-slate-100 w-10 h-10 flex items-center justify-center mb-3">
                <Terminal className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-black text-sm uppercase tracking-wide">POS Checkout Terminal</h3>
              <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                Scan barcode items, manage ledger payments, and tap shortcuts to compute customer change details instantly.
              </p>
            </div>

            <div className="bg-card p-5 border-[3px] border-slate-900 dark:border-slate-100 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] dark:shadow-[4px_4px_0px_0px_rgba(241,245,249,1)]">
              <div className="p-2 bg-primary/10 border-2 border-slate-900 dark:border-slate-100 w-10 h-10 flex items-center justify-center mb-3">
                <PieChart className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-black text-sm uppercase tracking-wide">AI Forecasting</h3>
              <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                Localized machine learning forecasts compute precise reorder dates, alert limits, and stock velocity.
              </p>
            </div>

            <div className="bg-card p-5 border-[3px] border-slate-900 dark:border-slate-100 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] dark:shadow-[4px_4px_0px_0px_rgba(241,245,249,1)]">
              <div className="p-2 bg-primary/10 border-2 border-slate-900 dark:border-slate-100 w-10 h-10 flex items-center justify-center mb-3">
                <Sliders className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-black text-sm uppercase tracking-wide">Brand CRUD Schema</h3>
              <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                Cascade-rename relationships link brand selectors to suppliers, categories, and safety-stock metrics.
              </p>
            </div>

            <div className="bg-card p-5 border-[3px] border-slate-900 dark:border-slate-100 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] dark:shadow-[4px_4px_0px_0px_rgba(241,245,249,1)]">
              <div className="p-2 bg-primary/10 border-2 border-slate-900 dark:border-slate-100 w-10 h-10 flex items-center justify-center mb-3">
                <Lock className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-black text-sm uppercase tracking-wide">Enterprise Auth</h3>
              <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                Role-based access controls keep catalog actions restricted to managers and administrators.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Brutalist Sign-In Form */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-card p-6 sm:p-8 border-[3px] border-slate-900 dark:border-slate-100 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] dark:shadow-[8px_8px_0px_0px_rgba(241,245,249,1)] text-left relative overflow-hidden">
            
            {/* Header */}
            <div className="space-y-2 mb-6">
              <h2 className="text-3xl font-black tracking-tight uppercase">Sign In</h2>
              <div className="h-1 bg-primary w-16 border border-slate-900 dark:border-slate-100" />
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="font-black uppercase text-xs tracking-wider">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@sellflow.local"
                  className="bg-background border-2 border-slate-900 dark:border-slate-100 focus-visible:ring-0 focus-visible:border-primary focus:outline-none placeholder:text-muted-foreground/50 rounded-none h-10 font-medium"
                  {...register("email")}
                />
                {errors.email && (
                  <p className="text-xs font-bold text-destructive mt-1">{errors.email.message}</p>
                )}
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label htmlFor="password" className="font-black uppercase text-xs tracking-wider">Security Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  className="bg-background border-2 border-slate-900 dark:border-slate-100 focus-visible:ring-0 focus-visible:border-primary focus:outline-none placeholder:text-muted-foreground/50 rounded-none h-10 font-medium"
                  {...register("password")}
                />
                {errors.password && (
                  <p className="text-xs font-bold text-destructive mt-1">{errors.password.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <Button 
                type="submit" 
                className="w-full bg-primary text-primary-foreground font-black text-xs uppercase tracking-wider py-3.5 border-[3px] border-slate-900 dark:border-slate-100 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] dark:shadow-[4px_4px_0px_0px_rgba(241,245,249,1)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] dark:hover:shadow-[6px_6px_0px_0px_rgba(241,245,249,1)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_rgba(15,23,42,1)] dark:active:shadow-[1px_1px_0px_0px_rgba(241,245,249,1)] transition-all cursor-pointer rounded-none disabled:opacity-50 disabled:cursor-not-allowed mt-4" 
                disabled={isLoading}
              >
                {isLoading ? "Validating Session..." : "Unlock Portal"}
              </Button>
            </form>

            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t-2 border-slate-900 dark:border-slate-100/20" />
                </div>
                <div className="relative flex justify-center text-xs uppercase font-black">
                  <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
                </div>
              </div>

              <div className="mt-4">
                <Button
                  type="button"
                  onClick={handleGoogleLogin}
                  disabled={isLoading}
                  variant="outline"
                  className="w-full border-2 border-slate-900 dark:border-slate-100 rounded-none font-bold shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] dark:shadow-[4px_4px_0px_0px_rgba(241,245,249,1)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] dark:hover:shadow-[6px_6px_0px_0px_rgba(241,245,249,1)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_rgba(15,23,42,1)] dark:active:shadow-[1px_1px_0px_0px_rgba(241,245,249,1)] transition-all flex items-center justify-center gap-2 h-11 cursor-pointer"
                >
                  <svg viewBox="0 0 24 24" className="w-5 h-5">
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      fill="#34A853"
                    />
                    <path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      fill="#EA4335"
                    />
                  </svg>
                  Sign in with Google (Admin)
                </Button>
              </div>
            </div>
          </div>

          {/* Quick-Fill Credentials (Neo-Brutalist Callout Box) */}
          <div className="bg-amber-100 dark:bg-amber-950/40 p-5 border-[3px] border-amber-900 dark:border-amber-700 shadow-[4px_4px_0px_0px_rgba(180,83,9,1)] dark:shadow-[4px_4px_0px_0px_rgba(217,119,6,0.3)] text-left flex items-start gap-3">
            <div className="p-1.5 bg-amber-900 dark:bg-amber-700 text-amber-100 rounded-lg flex items-center justify-center mt-0.5 border-2 border-slate-900">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <div className="space-y-1.5 flex-1 min-w-0">
              <h4 className="font-black text-xs uppercase tracking-wider text-amber-950 dark:text-amber-300">Quick-Access Demo Account</h4>
              <p className="text-[11px] text-amber-900/80 dark:text-amber-400/80 leading-relaxed font-medium">
                Click the quick-fill button below to pre-populate the administrator credentials for local evaluation.
              </p>
              <button
                type="button"
                onClick={handleQuickFillAdmin}
                className="mt-2 text-[10px] font-black uppercase tracking-wider bg-amber-900 dark:bg-amber-700 text-amber-100 hover:bg-amber-800 dark:hover:bg-amber-600 px-3 py-1.5 border-2 border-slate-900 flex items-center gap-1 cursor-pointer transition-all shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] hover:-translate-y-0.5 active:translate-y-0"
              >
                Fill Administrator
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
