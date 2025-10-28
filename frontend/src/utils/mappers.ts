import type { Article } from '../types/Article';
import type { StudyPost } from '../types/dto/StudyPost';
import type { DocumentationPost } from '../types/dto/DocumentationPost';
import type { ArticleGet } from '../types/dto/ArticleGet';
import { getImageURL } from './imageConfig';

export const mapStudyPostToArticle = (studyPost: StudyPost): Article => {
  let displayDate = studyPost.createdAt;
  if (studyPost.date) {
    const parsedDate = new Date(studyPost.date);
    if (!isNaN(parsedDate.getTime())) {
      displayDate = studyPost.date;
    }
  }

  return {
    id: studyPost.id,
    title: studyPost.title,
    date: new Date(displayDate).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }),
    type: studyPost.type,
    department: studyPost.Department?.name || 'Umum',
    departmentId: studyPost.Department?.id,
    imageUrl: getImageURL(studyPost.image),
    description: studyPost.description,
  };
};

export const mapDocumentationPostToArticle = (
  docPost: DocumentationPost,
): Article => {
  return {
    id: docPost.id,
    title: docPost.title,
    date: new Date(docPost.createdAt).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }),
    type: docPost.type,
    department: docPost.Department?.name || 'Umum',
    departmentId: docPost.Department?.id,
    imageUrl: getImageURL(docPost.image),
    description: docPost.description,
  };
};

export const mapArticleGetToArticle = (
  api: ArticleGet,
): Article => ({
  id: api.id,
  type: api.type,
  title: api.title,
  description: api.description,
  date: new Date(api.createdAt).toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }),
  department: api.Department?.name,
  departmentId: api.departmentId,
  imageUrl: Array.isArray(api.PostMedia) && api.PostMedia.length > 0
    ? getImageURL(api.PostMedia[0].path)
    : undefined,
});