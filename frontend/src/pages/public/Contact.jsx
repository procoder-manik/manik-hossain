import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import api from '../../utils/api';
import { motion } from 'framer-motion';
import { Send, Mail, Phone, MapPin } from 'lucide-react';

export default function Contact() {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm();
  const [sent, setSent] = useState(false);

  const onSubmit = async (data) => {
    try {
      const payload = { ...data };
      // Append website to message since backend doesn't store a website field
      if (data.website) {
        payload.message = `Website: ${data.website}\n\n${data.message}`;
      }
      payload.phone = data.number || data.phone || '';
      await api.post('/api/contact', payload);
      toast.success('Message sent!');
      setSent(true);
      reset();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    <section className="py-16">
      <div className="section-container max-w-5xl">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Feel Free To Reach &amp; Contact !</h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl">
            Whether you're launching a new site, optimizing for search engines, or need a custom WordPress solution — I'm here to help. Fill out the form below, and let's turn your vision into a high-performing reality.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Form */}
          <div className="lg:col-span-2">
            {sent ? (
              <div className="glass rounded-2xl p-10 text-center">
                <p className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Thank you!</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Your message has been received. I'll be in touch shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Name *</label>
                    <input {...register('name', { required: 'Name is required' })} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:ring-2 focus:ring-purple-500" />
                    {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Email *</label>
                    <input type="email" {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' } })} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:ring-2 focus:ring-purple-500" />
                    {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Number</label>
                    <input {...register('number')} placeholder="+880..." className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:ring-2 focus:ring-purple-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Website</label>
                    <input {...register('website')} placeholder="https://yourdomain.com" className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:ring-2 focus:ring-purple-500" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Message *</label>
                  <textarea rows={5} {...register('message', { required: 'Message is required', minLength: { value: 10, message: 'At least 10 characters' } })} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:ring-2 focus:ring-purple-500" placeholder="Tell me about your project…" />
                  {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message.message}</p>}
                </div>
                <button type="submit" disabled={isSubmitting} className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-purple-600 text-white font-medium hover:bg-purple-700 disabled:opacity-50 transition-colors">
                  <Send className="h-4 w-4" /> {isSubmitting ? 'Sending…' : 'SUBMIT MESSAGE'}
                </button>
              </form>
            )}
          </div>

          {/* Contact info */}
          <div className="flex flex-col gap-6">
            <div className="glass rounded-2xl p-6 space-y-4">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">Contact details</h2>
              <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                <Mail className="h-5 w-5 text-purple-500 shrink-0" />
                <a href="mailto:admin@manikhossain.in" className="hover:text-purple-600 dark:hover:text-purple-400">admin@manikhossain.in</a>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                <Phone className="h-5 w-5 text-purple-500 shrink-0" />
                <a href="tel:+8801650043801" className="hover:text-purple-600 dark:hover:text-purple-400">+88016500-43801</a>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                <MapPin className="h-5 w-5 text-purple-500 shrink-0" />
                Mirjapur, BRTC Road, Dinajpur -5200
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
