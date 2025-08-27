// components/Newsletter.tsx
"use client";

import { useState } from "react";
import { Mail, Check, Loader2 } from "lucide-react";

interface NewsletterProps {
  title?: string;
  description?: string;
  placeholder?: string;
  buttonText?: string;
  successMessage?: string;
}

export default function Newsletter({
  title = "Stay Updated",
  description = "Subscribe to our newsletter for the latest updates and news.",
  placeholder = "Enter your email",
  buttonText = "Subscribe",
  successMessage = "Thank you for subscribing!",
}: NewsletterProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [error, setError] = useState("");

  const validateEmail = (email: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setError("");

    try {
      // Simulate API call - replace with your actual newsletter service
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Here you would typically call your newsletter API
      // Example: await fetch('/api/newsletter', { method: 'POST', body: JSON.stringify({ email }) });

      setStatus("success");
      setEmail("");

      // Reset success state after 3 seconds
      setTimeout(() => setStatus("idle"), 3000);
    } catch (err) {
      setStatus("error");
      setError("Failed to subscribe. Please try again.");
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-6 bg-white  rounded-2xl shadow-lg border border-gray-200 ">
      <div className="text-center mb-6">
        <div className="w-12 h-12 mx-auto mb-4 bg-zinc-100  rounded-full flex items-center justify-center">
          <Mail className="w-6 h-6 text-emerald-500 " />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>

      {status === "success" ? (
        <div className="text-center py-4">
          <div className="w-12 h-12 mx-auto mb-4 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
            <Check className="w-6 h-6 text-green-600 dark:text-green-400" />
          </div>
          <p className="text-green-600 dark:text-green-400 font-medium">
            {successMessage}
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError("");
              }}
              placeholder={placeholder}
              disabled={status === "loading"}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl 
                       focus:ring-2 focus:ring-blue-500 focus:border-transparent
                       bg-emerald-500  text-white
                       placeholder-white
                       disabled:opacity-50 disabled:cursor-not-allowed
                       transition-all duration-200"
            />
            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full py-3 px-6 bg-emerald-600 hover:bg-emerald-700 
                     disabled:bg-emerald-400 disabled:cursor-not-allowed
                     text-white font-medium rounded-xl
                     focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2
                     transition-all duration-200
                     flex items-center justify-center gap-2"
          >
            {status === "loading" ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Subscribing...
              </>
            ) : (
              buttonText
            )}
          </button>
        </form>
      )}

      <p className="text-xs text-white text-center mt-4">
        We respect your privacy. Unsubscribe at any time.
      </p>
    </div>
  );
}
