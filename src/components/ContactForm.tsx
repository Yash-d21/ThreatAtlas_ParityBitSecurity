import React, { useState } from 'react';
import { MailIcon, PhoneIcon, MapPinIcon, RefreshCw, CheckCircle2, ArrowRight } from 'lucide-react';
import { ContactCard } from './ui/contact-card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    interest: 'Threat Intelligence Platform',
    message: '',
    priority: 'Standard Evaluation'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitProgress, setSubmitProgress] = useState<string>('');
  const [ticketId, setTicketId] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.organization) return;

    setIsSubmitting(true);
    setSubmitProgress('Verifying details...');

    setTimeout(() => {
      setSubmitProgress('Processing your request...');
      setTimeout(() => {
        setSubmitProgress('Submitting securely...');
        setTimeout(() => {
          setIsSubmitting(false);
          setSubmitted(true);
          setTicketId(`PBX-${Math.floor(Math.random() * 900000) + 100000}`);
        }, 600);
      }, 600);
    }, 600);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      organization: '',
      interest: 'Threat Intelligence Platform',
      message: '',
      priority: 'Standard Evaluation'
    });
    setSubmitted(false);
  };

  return (
    <section id="contact-form" className="py-24 bg-[#07030f] border-b border-brand-border">
      <div className="max-w-6xl mx-auto px-6">
        <ContactCard
          title="Get in Touch"
          description="Whether you're evaluating ATLAS for your SOC, looking for a threat intel briefing, or need a custom enterprise deployment, we're here to help."
          contactInfo={[
            {
              icon: MailIcon,
              label: 'Direct Briefing Email',
              value: 'intel@paritybitsecurity.com',
            },
            {
              icon: PhoneIcon,
              label: '24/7 SOC Hotline',
              value: '+1 (800) 555-ATLAS',
            },
            {
              icon: MapPinIcon,
              label: 'HQ Address',
              value: 'Winnipeg, MB, Canada',
              className: 'col-span-2 md:col-span-1',
            }
          ]}
        >
          {!submitted ? (
            <form onSubmit={handleSubmit} className="w-full space-y-4">
              <div className="flex flex-col gap-1.5">
                <Label>Full Name</Label>
                <Input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Thomas Miller"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label>Work Email</Label>
                <Input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="t.miller@enterprise.com"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label>Organization</Label>
                <Input
                  type="text"
                  required
                  value={formData.organization}
                  onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                  placeholder="Enterprise Inc."
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label>Area of Interest</Label>
                <select
                  value={formData.interest}
                  onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                  className="flex h-10 w-full rounded-xl border border-white/10 bg-[#090414]/80 px-3 py-2 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8b3dff]"
                >
                  <option value="Threat Intelligence Platform" className="bg-[#0b0415]">Threat Intelligence Platform</option>
                  <option value="MITRE Custom Mappings" className="bg-[#0b0415]">MITRE ATT&CK / D3FEND Mapping</option>
                  <option value="Dark Web Intelligence Sweeps" className="bg-[#0b0415]">Dark Web Monitoring</option>
                  <option value="Secure Document Vault" className="bg-[#0b0415]">Secure Document Exchange</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label>Message (Optional)</Label>
                <Textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your security environment..."
                />
              </div>

              <Button className="w-full mt-2" type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <RefreshCw className="w-4 h-4 animate-spin" /> {submitProgress}
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Send Request <ArrowRight className="w-4 h-4" />
                  </span>
                )}
              </Button>
            </form>
          ) : (
            <div className="py-6 flex flex-col items-center justify-center text-center space-y-4 w-full">
              <div className="p-3 bg-brand-accent/20 border border-brand-accent/30 text-brand-accent rounded-full">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <h3 className="text-lg font-display font-semibold text-white">Request received</h3>
                <p className="text-xs text-gray-400 max-w-xs mx-auto mt-1">
                  Thanks <span className="text-white font-medium">{formData.name}</span>. Reference: <span className="text-[#c084fc] font-mono">{ticketId}</span>
                </p>
              </div>

              <Button variant="outline" size="sm" onClick={resetForm} className="mt-2">
                Submit another request
              </Button>
            </div>
          )}
        </ContactCard>
      </div>
    </section>
  );
}
