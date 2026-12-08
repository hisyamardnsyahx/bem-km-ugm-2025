import { useNavigate, useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import MainLayout from '../components/layouts/MainLayout';
import ArticleCard from '../components/article/ArticleCard';
import type { Article } from '../types/Article';
import type { ArticleGet } from '../types/dto/ArticleGet';
import { useApi } from '../api/useApi';
import { mapArticleGetToArticle, mapStudyPostToArticle, mapDocumentationPostToArticle } from '../utils/mappers';
import type { StudyPost, StudyPosts } from '../types/dto/StudyPost';
import type { DocumentationPost } from '../types/dto/DocumentationPost';
import ErrorPage from '../components/common/ErrorPage';
import { ArticleDetailSkeleton } from '../components/common/ArticleSkeleton';
import BounceClickWrapper from '../components/common/BounceClickWrapper';
import { sanitizeHtml } from '../utils/htmlUtils';

const ArticleDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [article, setArticle] = useState<Article | null>(null);
  const [relatedArticles, setRelatedArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const api = useApi();

  useEffect(() => {
    const fetchArticleDetail = async () => {
      if (!id) {
        setError('ID Artikel tidak ditemukan.');
        setLoading(false);
        return;
      }
      setLoading(true);
      setError(null);
      try {
        const articleResponse = await api.getPostById(id);
        const apiArticle: ArticleGet = articleResponse.data;
        const currentArticle: Article = mapArticleGetToArticle(apiArticle);
        setArticle(currentArticle);

        if (currentArticle.type === 'KAJIAN') {
          const relatedResponse = await api.getKajianPosts();
          let allApiPosts: StudyPost[] = [];
          if (Array.isArray(relatedResponse.data)) {
            const units = relatedResponse.data as StudyPosts[];
            units.forEach(unit => {
              if (unit.posts && Array.isArray(unit.posts)) {
                allApiPosts.push(...unit.posts);
              }
            });
          }

          const sortedPosts = allApiPosts
            .map(mapStudyPostToArticle)
            .filter(art => art.id !== currentArticle.id)

          const sameDept = sortedPosts.find(
            art => art.department === currentArticle.department
          );

          let mappedRelated;

          if (sameDept) {
            const latestTwo = sortedPosts
              .filter(art => art.id !== sameDept.id)
              .slice(0, 2);

            mappedRelated = [sameDept, ...latestTwo];
          } else {
            mappedRelated = sortedPosts.slice(0, 3);
          }
          setRelatedArticles(mappedRelated);
          
        } else if (currentArticle.type === 'KEGIATAN') {
          const relatedResponse = await api.getJejakAksiPosts({
            page: 1,
            limit: 4,
          });

          if (Array.isArray(relatedResponse.data)) {
            const allApiPosts: DocumentationPost[] = relatedResponse.data;

            const sortedPosts = allApiPosts
              .map(mapDocumentationPostToArticle)
              .filter(art => art.id !== currentArticle.id)

            const sameDept = sortedPosts.find(
              art => art.department === currentArticle.department
            );

            let mappedRelated;

            if (sameDept) {
              const latestTwo = sortedPosts
                .filter(art => art.id !== sameDept.id)
                .slice(0, 2);

              mappedRelated = [sameDept, ...latestTwo];
            } else {
              mappedRelated = sortedPosts.slice(0, 3);
            }
            setRelatedArticles(mappedRelated);
          }
        }

      } catch (err) {
        setError('Gagal memuat detail artikel.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchArticleDetail();
  }, [id]);

  const handleNavigate = () => {
    navigate(article?.type==="KAJIAN" ? "/ruang-baca" : "/jejak-aksi");
  }

  if (error) {
    return <ErrorPage code={500} message={error} />
  }

  if ((!article || !article.id)&& loading === false) {
    return <ErrorPage code={404} message='Data artikel tidak Ditemukan' />;
  }
  
  if (loading) {
    return <ArticleDetailSkeleton />
  }

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto px-6 py-12 flex flex-col items-center space-y-12">
        <div className="flex flex-col items-center space-y-4 w-full">
          <h1 className="text-4xl md:text-6xl font-bold text-[#D8B993] text-center font-cromlin-bold">
            {article?.title}
          </h1>
          <p className="text-sm md:text-base font-medium text-[#FDF8F3] text-center">
            {article?.department} | {article?.date}
          </p>
        </div>

        {article?.imageUrl && (
          <div className="w-full h-96 bg-gray-300 rounded overflow-hidden">
            <img 
              src={article.imageUrl} 
              alt={article.title} 
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Konten artikel */}
        <div className="w-full space-y-4 text-white font-poppins">
          {article?.description && (
            <div className="text-lg leading-relaxed article-content" dangerouslySetInnerHTML={{ __html: sanitizeHtml(article.description) }} />
          )}
        </div>

        {/* Artikel terkait */}
        <div className="w-full mt-2">
          <div className="flex justify-between items-center mt-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#D8B993]">
              {article?.type === 'KAJIAN' ? 'Kajian Terkait' : 'Kegiatan Terkait'}
            </h2>
            <BounceClickWrapper onClick={handleNavigate} className="bg-[#BC9A56] text-[#1B1B1B] font-bold px-4 sm:px-6 md:px-8 py-2 rounded-full text-xs sm:text-sm whitespace-nowrap">
              Lihat juga
            </BounceClickWrapper>
          </div>
          <div className="mt-6 sm:mt-8">
            {relatedArticles.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {relatedArticles.map((relatedArticle) => (
                  <ArticleCard key={relatedArticle.id} article={relatedArticle} />
                ))}
              </div>
            ) : (
              <div className="col-span-full text-center py-8 text-gray-400">
                <p>Tidak ada artikel terkait yang ditemukan.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default ArticleDetail;