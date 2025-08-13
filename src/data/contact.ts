import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

export const contactInfo = [
    {
      icon: MapPin,
      title: 'Adres',
      details: ['Mimar Sinan Mahallesi', 'Atatürk Caddesi No: 123', 'Kadıköy / İstanbul'],
      color: 'text-blue-600'
    },
    {
      icon: Phone,
      title: 'Telefon',
      details: ['+90 555 123 45 67'],
      link: 'tel:+905551234567',
      color: 'text-green-600'
    },
    {
      icon: Mail,
      title: 'E-posta',
      details: ['info@etadilat.com.tr'],
      link: 'mailto:info@etadilat.com.tr',
      color: 'text-red-600'
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      details: ['Hızlı iletişim için'],
      link: 'https://wa.me/905551234567',
      color: 'text-green-500'
    }
];

export const workingHours = [
    { day: 'Pazartesi - Cuma', hours: '08:00 - 18:00' },
    { day: 'Cumartesi', hours: '09:00 - 16:00' },
    { day: 'Pazar', hours: 'Acil durumlar için' }
];