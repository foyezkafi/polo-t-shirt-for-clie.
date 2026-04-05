import { motion } from 'motion/react';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

export default function Contact() {
  const contactInfo = [
    {
      icon: Phone,
      label: 'Phone',
      value: '+1 (555) 123-4567',
      action: 'tel:+15551234567'
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: 'Chat with us',
      action: 'https://wa.me/15551234567',
      color: 'bg-green-500'
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'concierge@poloelite.com',
      action: 'mailto:concierge@poloelite.com'
    },
    {
      icon: MapPin,
      label: 'Address',
      value: '721 Fashion Avenue, New York, NY 10018',
      action: '#'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-20">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-bold text-brand-dark mb-6 tracking-tight"
        >
          Get in Touch
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed"
        >
          Our concierge team is available to assist you with styling advice, sizing questions, or order inquiries.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Contact Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {contactInfo.map((info, idx) => (
            <motion.a
              key={idx}
              href={info.action}
              target={info.action.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className={cn(
                "p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group",
                info.color ? `${info.color} text-white border-none` : "bg-white text-brand-dark"
              )}
            >
              <info.icon className={cn("w-8 h-8 mb-6", !info.color && "text-gray-400 group-hover:text-brand-dark")} />
              <p className={cn("text-sm font-bold uppercase tracking-widest mb-1", info.color ? "text-white/80" : "text-gray-400")}>
                {info.label}
              </p>
              <p className="text-lg font-bold">{info.value}</p>
            </motion.a>
          ))}
        </div>

        {/* Map Embed */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="rounded-3xl overflow-hidden shadow-2xl h-[500px] border-8 border-white"
        >
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.617543501602!2d-73.9873196845939!3d40.75102877932753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a147!2sFashion%20Ave%2C%20New%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1648582000000!5m2!1sen!2sus" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </div>
    </div>
  );
}

// Helper function for CN if needed locally, but we have it in utils
import { cn } from '../lib/utils';
