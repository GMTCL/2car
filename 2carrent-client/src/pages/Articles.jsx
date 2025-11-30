import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  FaNewspaper,
  FaCalendarAlt,
  FaUser,
  FaEye,
  FaTag,
  FaSearch,
  FaStar,
  FaArrowRight
} from 'react-icons/fa';
import { articlesData, getFeaturedArticles, getCategories } from '../data/articles';

const Articles = () => {
  const { t } = useTranslation();
  const [articles, setArticles] = useState(articlesData);
  const [featuredArticles, setFeaturedArticles] = useState(getFeaturedArticles());
  const [categories, setCategories] = useState(getCategories());
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  useEffect(() => {
    filterArticles();
  }, [searchTerm, selectedCategory]);

  const filterArticles = () => {
    let filtered = articlesData;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(article =>
        article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter(article => article.category === selectedCategory);
    }

    setArticles(filtered);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('th-TH', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const stripHtml = (html) => {
    const div = document.createElement('div');
    div.innerHTML = html;
    return div.textContent || div.innerText || '';
  };

  return (
    <>
      <Helmet>
        <title>บทความและข่าวสาร | 2CARRENT - คู่มือท่องเที่ยวและเช่ารถ</title>
        <meta name="description" content="บทความแนะนำสถานที่ท่องเที่ยว คู่มือการเช่ารถ และข้อมูลที่เป็นประโยชน์สำหรับการเดินทาง พร้อมเคล็ดลับการเช่ารถให้คุ้มค่า" />
        <meta name="keywords" content="บทความเช่ารถ, คู่มือท่องเที่ยว, รถเช่า, เที่ยวไทย, แนะนำที่เที่ยว" />
      </Helmet>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="min-h-screen bg-gray-50 pt-20"
      >
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-500 via-orange-600 to-orange-700 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.05"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")'
        }}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
                {t('articles.hero.title')}
              </h1>
              <p className="text-xl md:text-2xl text-orange-50 max-w-3xl mx-auto leading-relaxed">
                {t('articles.hero.subtitle')}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      {featuredArticles.length > 0 && (
        <section className="py-20 bg-gradient-to-b from-white to-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center justify-center gap-2 bg-orange-100 text-orange-600 px-4 py-2 rounded-full mb-4">
                <FaStar className="text-orange-500" />
                <span className="font-semibold">{t('articles.featured.badge')}</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                {t('articles.featured.title')}
              </h2>
              <p className="text-gray-600 text-xl max-w-2xl mx-auto">
                {t('articles.featured.subtitle')}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredArticles.map((article, index) => (
                <motion.div
                  key={article.article_id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <Link to={`/articles/${article.slug}`} className="block">
                    <div className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 h-full">
                      {/* Featured Badge */}
                      <div className="bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-3">
                        <div className="flex items-center gap-2 text-white">
                          <FaStar className="text-sm" />
                          <span className="text-sm font-semibold">บทความแนะนำ</span>
                        </div>
                      </div>
                      
                      <div className="p-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors line-clamp-2 min-h-[56px]">
                          {article.title}
                        </h3>
                        
                        {article.excerpt && (
                          <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
                            {article.excerpt}
                          </p>
                        )}
                        
                        <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-gray-100">
                          <div className="flex items-center gap-2">
                            <FaEye className="text-orange-500" />
                            <span className="font-medium">{article.view_count || 0} ครั้ง</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <FaCalendarAlt className="text-orange-500" />
                            <span>{formatDate(article.published_at)}</span>
                          </div>
                        </div>

                        <div className="mt-4 inline-flex items-center gap-2 text-orange-600 font-semibold group-hover:gap-3 transition-all">
                          อ่านบทความ
                          <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Articles Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="text-center py-16">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">กำลังโหลดบทความ...</p>
            </div>
          ) : articles.length === 0 ? (
            <div className="text-center py-16">
              <FaNewspaper className="h-24 w-24 text-gray-400 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">ยังไม่มีบทความ</h3>
              <p className="text-gray-600 text-lg">
                {searchTerm || selectedCategory 
                  ? 'ไม่พบบทความที่ตรงกับเงื่อนไขการค้นหา' 
                  : 'เรากำลังเตรียมบทความที่น่าสนใจให้คุณ กรุณาติดตามอีกครั้ง'
                }
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((article, index) => (
                <motion.div
                  key={article.article_id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <Link to={`/articles/${article.slug}`} className="block h-full">
                    <div className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 h-full flex flex-col">
                      <div className="p-6 flex-1 flex flex-col">
                        {article.category && (
                          <div className="mb-4">
                            <span className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 text-orange-700 text-sm font-semibold rounded-full">
                              <FaTag className="text-xs" />
                              {article.category}
                            </span>
                          </div>
                        )}
                        
                        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors line-clamp-2 min-h-[56px]">
                          {article.title}
                        </h3>
                        
                        {article.excerpt && (
                          <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed flex-1">
                            {article.excerpt}
                          </p>
                        )}
                        
                        <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-gray-100 mt-auto">
                          <div className="flex items-center gap-2">
                            <FaEye className="text-orange-500" />
                            <span className="font-medium">{article.view_count || 0} ครั้ง</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <FaCalendarAlt className="text-orange-500" />
                            <span>{formatDate(article.published_at)}</span>
                          </div>
                        </div>

                        <div className="mt-4 inline-flex items-center gap-2 text-orange-600 font-semibold group-hover:gap-3 transition-all">
                          อ่านบทความ
                          <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </motion.div>
    </>
  );
};

export default Articles;
