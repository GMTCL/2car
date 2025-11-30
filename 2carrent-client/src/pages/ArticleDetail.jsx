import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Helmet } from 'react-helmet-async';
import {
  FaArrowLeft,
  FaArrowRight,
  FaCalendarAlt,
  FaUser,
  FaEye,
  FaTag,
  FaStar,
  FaShare,
  FaFacebook,
  FaTwitter,
  FaLine,
  FaNewspaper
} from 'react-icons/fa';
import { getArticleBySlug, articlesData } from '../data/articles';

const ArticleDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [article, setArticle] = useState(null);
  const [relatedArticles, setRelatedArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (slug) {
      fetchArticle();
    }
  }, [slug]);

  useEffect(() => {
    if (article && article.category) {
      fetchRelatedArticles();
    }
  }, [article]);

  const fetchArticle = () => {
    try {
      setLoading(true);
      setError(null);
      
      const foundArticle = getArticleBySlug(slug);
      
      if (foundArticle) {
        setArticle(foundArticle);
      } else {
        setError('ไม่พบบทความที่ต้องการ');
      }
    } catch (error) {
      console.error('Error fetching article:', error);
      setError('เกิดข้อผิดพลาดในการโหลดบทความ');
    } finally {
      setLoading(false);
    }
  };

  const fetchRelatedArticles = () => {
    try {
      // Get related articles from the same category
      const related = articlesData
        .filter(a => a.category === article.category && a.article_id !== article.article_id)
        .slice(0, 3);
      setRelatedArticles(related);
    } catch (error) {
      console.error('Error fetching related articles:', error);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('th-TH', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const shareArticle = (platform) => {
    const url = window.location.href;
    const title = article.title;
    
    switch (platform) {
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`);
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`);
        break;
      case 'line':
        window.open(`https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(url)}`);
        break;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">กำลังโหลดบทความ...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center">
        <div className="text-center">
          <FaNewspaper className="h-24 w-24 text-gray-400 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{error}</h2>
          <button
            onClick={() => navigate('/articles')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 mx-auto transition-colors"
          >
            <FaArrowLeft />
            กลับไปหน้าบทความ
          </button>
        </div>
      </div>
    );
  }

  if (!article) {
    return null;
  }

  return (
    <>
      <Helmet>
        <title>{article.seo_title || article.title}</title>
        <meta name="description" content={article.seo_description || article.excerpt} />
        <meta name="keywords" content={article.seo_keywords || ''} />
        <meta property="og:title" content={article.title} />
        <meta property="og:description" content={article.excerpt} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={window.location.href} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={article.title} />
        <meta name="twitter:description" content={article.excerpt} />
      </Helmet>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="min-h-screen bg-gray-50 pt-20"
      >
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-gray-500 hover:text-gray-700">หน้าแรก</Link>
            <span className="text-gray-400">/</span>
            <Link to="/articles" className="text-gray-500 hover:text-gray-700">บทความ</Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 font-medium">{article.title}</span>
          </nav>
        </div>
      </div>

      {/* Article Content */}
      <article className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Article Header */}
            <header className="mb-8">
              <div className="mb-4">
                <button
                  onClick={() => navigate('/articles')}
                  className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
                >
                  <FaArrowLeft />
                  กลับไปหน้าบทความ
                </button>
              </div>

              {article.is_featured === 1 && (
                <div className="mb-4">
                  <span className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-100 text-yellow-800 text-sm font-medium rounded-full">
                    <FaStar />
                    บทความแนะนำ
                  </span>
                </div>
              )}

              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                {article.title}
              </h1>

              {article.excerpt && (
                <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                  {article.excerpt}
                </p>
              )}

              <div className="flex items-center justify-between border-b border-gray-200 pb-6">
                <div className="flex items-center gap-6 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <FaUser />
                    <span>{article.firstName} {article.lastName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FaCalendarAlt />
                    <span>{formatDate(article.published_at)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FaEye />
                    <span>{article.view_count || 0} การดู</span>
                  </div>
                  {article.category && (
                    <div className="flex items-center gap-2">
                      <FaTag />
                      <span>{article.category}</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-500 mr-2">แชร์:</span>
                  <button
                    onClick={() => shareArticle('facebook')}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                    title="แชร์ใน Facebook"
                  >
                    <FaFacebook />
                  </button>
                  <button
                    onClick={() => shareArticle('twitter')}
                    className="p-2 text-blue-400 hover:bg-blue-50 rounded-full transition-colors"
                    title="แชร์ใน Twitter"
                  >
                    <FaTwitter />
                  </button>
                  <button
                    onClick={() => shareArticle('line')}
                    className="p-2 text-green-500 hover:bg-green-50 rounded-full transition-colors"
                    title="แชร์ใน LINE"
                  >
                    <FaLine />
                  </button>
                </div>
              </div>
            </header>

            {/* Article Body */}
            <div 
              className="prose prose-lg max-w-none mb-12"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />

            {/* Tags */}
            {article.tags && (
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">แท็ก</h3>
                <div className="flex flex-wrap gap-2">
                  {JSON.parse(article.tags).map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </article>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-4">บทความที่เกี่ยวข้อง</h2>
              <p className="text-gray-600 text-lg">บทความอื่นๆ ที่คุณอาจสนใจ</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedArticles.map((relatedArticle, index) => (
                <motion.div
                  key={relatedArticle.article_id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300 group"
                >
                  <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                    {relatedArticle.title}
                  </h3>
                  
                  {relatedArticle.excerpt && (
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {relatedArticle.excerpt}
                    </p>
                  )}
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                      <FaCalendarAlt className="text-xs" />
                      <span>{formatDate(relatedArticle.published_at)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <FaEye className="text-xs" />
                      <span>{relatedArticle.view_count || 0}</span>
                    </div>
                  </div>

                  <Link
                    to={`/articles/${relatedArticle.slug}`}
                    className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium group"
                  >
                    อ่านบทความ
                    <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
    </motion.div>
    </>
  );
};

export default ArticleDetail;
