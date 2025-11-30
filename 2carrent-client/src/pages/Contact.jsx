import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

const Contact = () => {
  const { t } = useTranslation();
  
  return (
    <div className="min-h-screen pt-20">
      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-orange-900 bg-clip-text text-transparent">
              {t('contact.title')}
            </h2>
          </motion.div>

          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left Column - Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold mb-8 text-gray-900">{t('contact.contactInfo')}</h3>
              <div className="space-y-6">
                {/* Address */}
                <div 
                  className="group flex items-start space-x-4 p-4 rounded-2xl hover:bg-orange-50 transition-all duration-300 cursor-pointer"
                  onClick={() => window.open('https://maps.google.com/?q=ถ.เฉลิมพระเกียรติ ร.9 แขวงหนองบอน เขตประเวศ กรุงเทพมหานคร 10250', '_blank')}
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:shadow-xl group-hover:scale-105 transition-all duration-300">
                    <MapPin className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-900 transition-colors">{t('contact.address')}</h4>
                    <p className="text-gray-700 font-medium leading-relaxed">
                      {t('contact.addressValue')}
                    </p>
                    <p className="text-xs text-gray-500 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">{t('contact.branches.openInMaps')}</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="group flex items-start space-x-4 p-4 rounded-2xl hover:bg-orange-50 transition-all duration-300">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:shadow-xl group-hover:scale-105 transition-all duration-300">
                    <Phone className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-900 transition-colors">{t('contact.phone')}</h4>
                    <a href="tel:081-901-2222" className="block text-gray-700 font-medium hover:text-orange-600 transition-colors mb-1">
                      {t('contact.phone1')}
                    </a>
                    <a href="tel:099-185-2000" className="block text-gray-700 font-medium hover:text-orange-600 transition-colors">
                      {t('contact.phone2')}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div 
                  className="group flex items-start space-x-4 p-4 rounded-2xl hover:bg-orange-50 transition-all duration-300 cursor-pointer"
                  onClick={() => window.open('mailto:Sales@twocarplc.com', '_blank')}
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:shadow-xl group-hover:scale-105 transition-all duration-300">
                    <Mail className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-900 transition-colors">{t('contact.email')}</h4>
                    <p className="text-gray-700 font-medium">{t('contact.emailValue')}</p>
                  </div>
                </div>

                {/* Hours */}
                <div className="group flex items-start space-x-4 p-4 rounded-2xl hover:bg-orange-50 transition-all duration-300">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:shadow-xl group-hover:scale-105 transition-all duration-300">
                    <Clock className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-900 transition-colors">{t('contact.businessHours')}</h4>
                    <p className="text-gray-700 font-medium">{t('contact.weekdays')}</p>
                    <p className="text-orange-600 text-sm font-medium mt-1">{t('contact.weekends')}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column - Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-gray-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold mb-8 text-gray-900">{t('contact.sendMessage')}</h3>
                <form className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('contact.form.fullName')}
                    </label>
                    <Input 
                      placeholder={t('contact.form.fullNamePlaceholder')}
                      className="border-gray-300 focus:border-orange-500 focus:ring-orange-500 bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('contact.form.email')}
                    </label>
                    <Input 
                      type="email" 
                      placeholder={t('contact.form.emailPlaceholder')}
                      className="border-gray-300 focus:border-orange-500 focus:ring-orange-500 bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('contact.form.subject')}
                    </label>
                    <Input 
                      placeholder={t('contact.form.subjectPlaceholder')}
                      className="border-gray-300 focus:border-orange-500 focus:ring-orange-500 bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('contact.form.message')}
                    </label>
                    <Textarea 
                      placeholder={t('contact.form.messagePlaceholder')}
                      rows={5}
                      className="border-gray-300 focus:border-orange-500 focus:ring-orange-500 bg-white"
                    />
                  </div>

                  <Button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                    {t('contact.form.submit')}
                  </Button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Branches Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-orange-900 bg-clip-text text-transparent">
              {t('contact.branches.title')}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* กรุงเทพ-ดอนเมือง */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0 * 0.1 }}
              className="group"
            >
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 group-hover:border-orange-200">
                <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">{t('contact.branches.bangkokDonMueang')}</h3>
                <p className="text-gray-600 text-sm mb-4 text-center leading-relaxed">
                  ตั้งอยู่ในสนามบิน ดอนเมือง เขตดอนเมือง<br />
                  กรุงเทพมหานคร 10210
                </p>

                {/* Map Preview */}
                <div className="mb-4 rounded-xl overflow-hidden shadow-md">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3873.2!2d100.6!3d13.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDU0JzAwLjAiTiAxMDDCsDM2JzAwLjAiRQ!5e0!3m2!1sen!2sth!4v1"
                    width="100%"
                    height="200"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                  />
                </div>

                {/* Contact Icons */}
                <div className="flex justify-center space-x-3 mb-4">
                  <a 
                    href="tel:081-901-2222" 
                    className="w-12 h-12 bg-orange-500 hover:bg-orange-600 rounded-full flex items-center justify-center transition-colors duration-300 shadow-lg hover:shadow-xl"
                  >
                    <Phone className="w-6 h-6 text-white" />
                  </a>
                  <a 
                    href="https://www.facebook.com/profile.php?id=100083026577304" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="w-12 h-12 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center transition-colors duration-300 shadow-lg hover:shadow-xl"
                  >
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>
                  <a 
                    href="https://page.line.me/217nnfht?oat_content=url&openQrModal=true" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="w-12 h-12 bg-green-400 hover:bg-green-500 rounded-full flex items-center justify-center transition-colors duration-300 shadow-lg hover:shadow-xl"
                  >
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63h2.386c.349 0 .63.285.63.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63.349 0 .631.285.631.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.281.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/>
                    </svg>
                  </a>
                  <a 
                    href="https://api.whatsapp.com/send?phone=%2B66991852000&context=Afe8PTWn8ajzqEiiL7YLEE5PsJIKsGAlMnWk2G_5E7squsfu3P7Hcy_zUQBgaKEl6V9GKhCxeKE2RlFQFDEgz_MKhbEmOz3REzwD1QkiXF3IAq_dmUQnyfwgS0j6b_-WalOCozrrkVim5MvsVuY55IrVuQ&source=FB_Page&app=facebook&entry_point=page_cta&fbclid=IwY2xjawN2y8lleHRuA2FlbQIxMABicmlkETFEUkZpNnZPdVFJdGVKU2taAR7_yNY7oahxxbsurDe1kQoospn87CPYJsf9TrmJagLJbf1nWw6VdXSXJUTYGg_aem_DpfXXnUbrDDfTaiL3Eoc9Q" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="w-12 h-12 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center transition-colors duration-300 shadow-lg hover:shadow-xl"
                  >
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.488"/>
                    </svg>
                  </a>
                </div>

                <button
                  onClick={() => window.open('https://maps.app.goo.gl/u83FJfyndhxNtoY29', '_blank')}
                  className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  {t('contact.branches.openInMaps')}
                </button>
              </div>
            </motion.div>

            {/* กรุงเทพ-สวรรณภูมิ */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1 * 0.1 }}
              className="group"
            >
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 group-hover:border-orange-200">
                <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">{t('contact.branches.bangkokSuvarnabhumi')}</h3>
                <p className="text-gray-600 text-sm mb-4 text-center leading-relaxed">
                  ถนนบางนา-ตราด แขวงบางนา เขตบางนา<br />
                  กรุงเทพมหานคร 10260
                </p>

                {/* Map Preview */}
                <div className="mb-4 rounded-xl overflow-hidden shadow-md">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3875.8!2d100.7!3d13.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDQyJzAwLjAiTiAxMDDCsDQyJzAwLjAiRQ!5e0!3m2!1sen!2sth!4v1"
                    width="100%"
                    height="200"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                  />
                </div>

                {/* Contact Icons */}
                <div className="flex justify-center space-x-4 mb-4">
                  <a 
                    href="tel:081-901-2222" 
                    className="w-12 h-12 bg-orange-500 hover:bg-orange-600 rounded-full flex items-center justify-center transition-colors duration-300 shadow-lg hover:shadow-xl"
                  >
                    <Phone className="w-6 h-6 text-white" />
                  </a>
                  <a 
                    href="https://www.facebook.com/profile.php?id=100083026577304" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="w-12 h-12 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center transition-colors duration-300 shadow-lg hover:shadow-xl"
                  >
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>
                  <a 
                    href="https://page.line.me/217nnfht?oat_content=url&openQrModal=true" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="w-12 h-12 bg-green-400 hover:bg-green-500 rounded-full flex items-center justify-center transition-colors duration-300 shadow-lg hover:shadow-xl"
                  >
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63h2.386c.349 0 .63.285.63.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63.349 0 .631.285.631.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.281.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/>
                    </svg>
                  </a>
                </div>

                <button
                  onClick={() => window.open('https://maps.app.goo.gl/431LWU5X4sjWyok98', '_blank')}
                  className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  ดูใน Google Maps
                </button>
              </div>
            </motion.div>

            {/* หาดใหญ่ */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 2 * 0.1 }}
              className="group"
            >
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 group-hover:border-orange-200">
                <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">{t('contact.branches.hatYai')}</h3>
                <p className="text-gray-600 text-sm mb-4 text-center leading-relaxed">
                  45/1 หมู่บ้าน หาดใหญ่ ตำบลคลองแสน อำเภอ<br />
                  หาดใหญ่ จังหวัดสงขลา 90110
                </p>

                {/* Map Preview */}
                <div className="mb-4 rounded-xl overflow-hidden shadow-md">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3952.1!2d100.5!3d7.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwMDAnMDAuMCJOIDEwMMKwMzAnMDAuMCJF!5e0!3m2!1sen!2sth!4v1"
                    width="100%"
                    height="200"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                  />
                </div>

                {/* Contact Icons */}
                <div className="flex justify-center space-x-4 mb-4">
                  <a 
                    href="tel:081-901-2222" 
                    className="w-12 h-12 bg-orange-500 hover:bg-orange-600 rounded-full flex items-center justify-center transition-colors duration-300 shadow-lg hover:shadow-xl"
                  >
                    <Phone className="w-6 h-6 text-white" />
                  </a>
                  <a 
                    href="https://www.facebook.com/profile.php?id=100083026577304" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="w-12 h-12 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center transition-colors duration-300 shadow-lg hover:shadow-xl"
                  >
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </a>
                  <a 
                    href="https://page.line.me/217nnfht?oat_content=url&openQrModal=true" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="w-12 h-12 bg-green-400 hover:bg-green-500 rounded-full flex items-center justify-center transition-colors duration-300 shadow-lg hover:shadow-xl"
                  >
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63h2.386c.349 0 .63.285.63.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63.349 0 .631.285.631.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.281.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/>
                    </svg>
                  </a>
                </div>

                <button
                  onClick={() => window.open('https://maps.app.goo.gl/2gqF3QaCqgrnYBtw5', '_blank')}
                  className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  ดูใน Google Maps
                </button>
              </div>
            </motion.div>

            {/* สาขาอื่นๆ ที่ยังไม่มีแผนที่ */}
            {[
              { name: 'พัทยา', address: 'ถนนพัทยาใต้ ตำบลหนองปรือ อำเภอ<br />บางละมุง จังหวัดชลบุรี 20150', phone: '081-901-2222', delay: 3 },
              { name: 'เชียงใหม่', address: 'สนามบินเชียงใหม่ อาคารผู้โดยสาร ชั้น 1<br />เชียงใหม่ 50000', phone: '081-901-2222', delay: 4 },
              { name: 'ภูเก็ต', address: 'สนามบินภูเก็ต อาคารผู้โดยสาร ชั้น 1<br />ภูเก็ต 83000', phone: '099-185-2000', delay: 5 },
              { name: 'เชียงราย', address: 'สนามบินเชียงราย อาคารผู้โดยสาร ชั้น 1<br />เชียงราย 57000', phone: '081-901-2222', delay: 6 },
              { name: 'อุดรธานี', address: 'สนามบินอุดรธานี อาคารผู้โดยสาร ชั้น 1<br />อุดรธานี 41000', phone: '099-185-2000', delay: 7 },
              { name: 'อุบลราชธานี', address: 'สนามบินอุบลราชธานี อาคารผู้โดยสาร ชั้น 1<br />อุบลราชธานี 34000', phone: '081-901-2222', delay: 8 },
              { name: 'หัวหิน', address: 'ถนนเพชรเกษม ตำบลหัวหิน อำเภอหัวหิน<br />ประจวบคีรีขันธ์ 77110', phone: '099-185-2000', delay: 9 },
              { name: 'เกาะสมุย', address: 'สนามบินสมุย ตำบลบ่อผุด อำเภอเกาะสมุย<br />สุราษฎร์ธานี 84320', phone: '081-901-2222', delay: 10 },
              { name: 'สุราษฎร์ธานี', address: 'สนามบินสุราษฎร์ธานี อาคารผู้โดยสาร ชั้น 1<br />สุราษฎร์ธานี 84000', phone: '099-185-2000', delay: 11 },
              { name: 'กระบี่', address: 'สนามบินกระบี่ อาคารผู้โดยสาร ชั้น 1<br />กระบี่ 81000', phone: '081-901-2222', delay: 12 }
            ].map((branch, index) => (
              <motion.div
                key={branch.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: branch.delay * 0.1 }}
                className="group"
              >
                <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 group-hover:border-orange-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">{branch.name}</h3>
                  <p 
                    className="text-gray-600 text-sm mb-4 text-center leading-relaxed" 
                    dangerouslySetInnerHTML={{ __html: branch.address }}
                  ></p>

                  {/* Map Preview - Mock */}
                  <div className="mb-4 rounded-xl overflow-hidden shadow-md bg-gray-200 flex items-center justify-center h-[200px]">
                    <div className="text-center">
                      <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-500 text-sm">แผนที่จะเปิดให้บริการเร็วๆ นี้</p>
                    </div>
                  </div>

                  {/* Contact Icons */}
                  <div className="flex justify-center space-x-4 mb-4">
                    <a 
                      href={`tel:${branch.phone}`} 
                      className="w-12 h-12 bg-orange-500 hover:bg-orange-600 rounded-full flex items-center justify-center transition-colors duration-300 shadow-lg hover:shadow-xl"
                    >
                      <Phone className="w-6 h-6 text-white" />
                    </a>
                    <a 
                      href="https://www.facebook.com/twocarrent" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="w-12 h-12 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center transition-colors duration-300 shadow-lg hover:shadow-xl"
                    >
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                    </a>
                    <a 
                      href="https://line.me/ti/p/twocarrent" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="w-12 h-12 bg-green-400 hover:bg-green-500 rounded-full flex items-center justify-center transition-colors duration-300 shadow-lg hover:shadow-xl"
                    >
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63h2.386c.349 0 .63.285.63.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63.349 0 .631.285.631.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.281.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/>
                      </svg>
                    </a>
                  </div>

                  <button
                    disabled
                    className="w-full bg-gray-300 text-gray-500 font-bold py-3 px-6 rounded-xl cursor-not-allowed"
                  >
                    เร็วๆ นี้
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
