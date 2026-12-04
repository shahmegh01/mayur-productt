import { useState } from "react";
import { Button } from "@/components/ui/button";
import { saveQuery } from "@/lib/api";
import { toast } from "sonner";
import { CheckCircle2, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { EASE } from "@/lib/motion";

// Enquiry form for one product: emails the owner, who calls the customer back
export function QueryForm({
  productName,
  onClose,
}: {
  productName?: string;
  onClose?: () => void;
}) {
  const [f, setF] = useState({
    name: "",
    phone: "",
    message: productName ? `I am interested in ${productName}` : "",
  });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.name.trim()) {
      toast.error("Please enter your name");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(f.phone)) {
      toast.error("Enter valid 10-digit mobile number");
      return;
    }
    if (!f.message.trim()) {
      toast.error("Please enter your query");
      return;
    }
    setLoading(true);
    try {
      await saveQuery({
        name: f.name,
        phone: f.phone,
        product_name: productName,
        message: f.message,
      });
    } catch (e) {
      // Tell the customer it did not go through, so they can call or WhatsApp instead
      toast.error(e instanceof Error ? e.message : "Could not send your query. Please try again.");
      return;
    } finally {
      setLoading(false);
    }
    setDone(true);
    toast.success("Query sent! We'll call you soon.");
    setTimeout(() => onClose?.(), 2000);
  };

  if (done)
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, ease: EASE }}
        className="text-center py-8"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.1, type: "spring", stiffness: 260, damping: 18 }}
        >
          <CheckCircle2 className="w-14 h-14 text-green-500 mx-auto mb-3" />
        </motion.div>
        <p className="font-bold text-navy text-lg">Query Sent!</p>
        <p className="text-muted-foreground text-sm mt-1">Our team will call you within 2 hours.</p>
      </motion.div>
    );

  return (
    <form onSubmit={submit} className="space-y-3 mt-4">
      <div>
        <label htmlFor="query-name" className="text-sm font-medium text-navy block mb-1">
          Your Name *
        </label>
        <input
          id="query-name"
          autoComplete="name"
          value={f.name}
          onChange={(e) => setF({ ...f, name: e.target.value })}
          placeholder="Full name"
          className="w-full px-3 py-2 rounded-lg border border-border text-sm focus:outline-none focus:border-orange focus:ring-2 focus:ring-orange/15 transition-all"
        />
      </div>
      <div>
        <label htmlFor="query-phone" className="text-sm font-medium text-navy block mb-1">
          Phone Number *
        </label>
        <input
          id="query-phone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          value={f.phone}
          onChange={(e) => setF({ ...f, phone: e.target.value })}
          placeholder="10-digit mobile number"
          maxLength={10}
          className="w-full px-3 py-2 rounded-lg border border-border text-sm focus:outline-none focus:border-orange focus:ring-2 focus:ring-orange/15 transition-all"
        />
      </div>
      <div>
        <label htmlFor="query-message" className="text-sm font-medium text-navy block mb-1">
          Your Query *
        </label>
        <textarea
          id="query-message"
          value={f.message}
          onChange={(e) => setF({ ...f, message: e.target.value })}
          rows={3}
          maxLength={2000}
          placeholder="What would you like to know?"
          className="w-full px-3 py-2 rounded-lg border border-border text-sm focus:outline-none focus:border-orange focus:ring-2 focus:ring-orange/15 transition-all resize-none"
        />
      </div>
      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-orange hover:bg-orange-light text-white"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Sending...
          </>
        ) : (
          "Send Query →"
        )}
      </Button>
    </form>
  );
}
