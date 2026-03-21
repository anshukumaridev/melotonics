"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const form = e.currentTarget;
    
    try {
      const formData = new FormData(form);
      formData.append("access_key", process.env.NEXT_PUBLIC_ACCESS_KEY || "");
  
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
  
      const data = await response.json();
      
      if (data.success) {
        toast.success("Message sent perfectly! Our team will respond shortly.");
        form.reset();
      } else {
        toast.error(data.message || "Failed to send message. Please try again later.");
      }
    } catch (error) {
      toast.error("An error occurred. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 px-4 py-20 text-neutral-50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Contact Our Team</h1>
          <p className="text-neutral-400">Technical support, sales inquiries, or general questions.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          

          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="flex size-12 items-center justify-center rounded-xl bg-blue-500/10 border border-blue-500/20 shrink-0">
                <Mail className="size-5 text-blue-400" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-1">Email Support</h3>
                <p className="text-neutral-400 text-sm mb-2">Our technical team responds within 24 hours.</p>
                <a href="mailto:anshukumari22085@gmail.com" className="text-blue-400 hover:underline">anshukumari22085@gmail.com</a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex size-12 items-center justify-center rounded-xl bg-indigo-500/10 border border-indigo-500/20 shrink-0">
                <Phone className="size-5 text-indigo-400" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-1">Enterprise Sales</h3>
                <p className="text-neutral-400 text-sm mb-2">Need a massive bulk order? Call our B2B team.</p>
                <a href="tel:+919654340831" className="text-indigo-400 hover:underline">+91 9654340831</a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex size-12 items-center justify-center rounded-xl bg-purple-500/10 border border-purple-500/20 shrink-0">
                <MapPin className="size-5 text-purple-400" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-1">Headquarters</h3>
                <p className="text-neutral-400 text-sm">
                  Sant Nagar<br />
                  Burari, Delhi 110084<br />
                  India
                </p>
              </div>
            </div>
          </div>


          <Card className="bg-neutral-900/50 border-neutral-800 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Send a Message</CardTitle>
              <CardDescription className="text-neutral-400">Fill out the form and we will be in touch.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-neutral-300">Name</Label>
                    <Input id="name" name="name" required placeholder="John Doe" className="bg-neutral-950 border-neutral-800" />
                  </div>
                  <div className="space-y-2">
                     <Label htmlFor="email" className="text-neutral-300">Email</Label>
                     <Input id="email" name="email" type="email" required placeholder="john@example.com" className="bg-neutral-950 border-neutral-800" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="type" className="text-neutral-300">Inquiry Type</Label>
                    <select 
                      id="type" 
                      name="type" 
                      required 
                      className="w-full rounded-md border border-neutral-800 bg-neutral-950 px-3 py-2 text-sm text-neutral-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="GENERAL">General Support</option>
                      <option value="BUG">Technical Issue</option>
                      <option value="FEATURE_REQUEST">Wholesale Pricing</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                     <Label htmlFor="deviceInfo" className="text-neutral-300">Order ID (optional)</Label>
                     <Input id="deviceInfo" name="deviceInfo" placeholder="#ORD-..." className="bg-neutral-950 border-neutral-800" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-neutral-300">Message</Label>
                  <Textarea 
                    id="message" 
                    name="message" 
                    required 
                    placeholder="How can we help you?" 
                    className="min-h-[150px] bg-neutral-950 border-neutral-800"
                  />
                </div>

                <Button type="submit" disabled={isSubmitting} className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  {isSubmitting ? "Sending..." : <><Send className="mr-2 size-4" /> Send Message</>}
                </Button>
              </form>
            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  );
}
