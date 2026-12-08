import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/common/prisma.service';
import { StorageService } from 'src/common/storage/storage.service';
import { CreatePostDto, PostQueryDto } from './dto/post.dto';

@Injectable()
export class PostService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly storage: StorageService,
  ) {}

  async create(createPostDto: CreatePostDto) {
    return this.prisma.post.create({
      data: {
        type: createPostDto.type,
        title: createPostDto.title,
        description: createPostDto.description,
        date: createPostDto.date,
        PostMedia: {
          createMany: {
            data: createPostDto.images.map((image) => ({ path: image })),
          },
        },
      },
    });
  }

  async findAll(query: PostQueryDto) {
    return this.prisma.post.findMany({
      where: {
        type: query.type,
        department: query.department,
        title: {
          contains: query.search || '',
        },
      },
      skip: (query.page - 1) * query.limit,
      take: query.limit,
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string) {
    return this.prisma.post.findUnique({
      where: { id },
      include: {
        PostMedia: true,
      },
    });
  }

  async update(id: string, updatePostDto: CreatePostDto) {
    const post = await this.prisma.post.findUnique({
      where: { id },
      include: {
        PostMedia: true,
      },
    });

    if (!post) {
      return { status: 'error', message: 'Post not found' };
    }

    const deletedImages = post.PostMedia.filter(
      (image) => !updatePostDto.images.includes(image.path),
    );

    return this.prisma.post
      .update({
        where: { id },
        data: {
          type: updatePostDto.type,
          title: updatePostDto.title,
          description: updatePostDto.description,
          date: updatePostDto.date,
          PostMedia: {
            deleteMany: { id: { in: deletedImages.map((image) => image.id) } },
            createMany: {
              data: updatePostDto.images.map((image) => ({ path: image })),
            },
          },
        },
      })
      .then((post) => {
        try {
          deletedImages.forEach((image) => {
            this.storage.deleteFile(image.path);
          });
        } catch (error) {
          console.error('Error deleting files:', error);
        }
        return post;
      });
  }

  async remove(id: string) {
    const postMedia = await this.prisma.postMedia.findMany({
      where: { id },
    });

    return this.prisma.post
      .delete({
        where: { id },
      })
      .then(() => {
        try {
          postMedia.forEach((media) => {
            this.storage.deleteFile(media.path);
          });
        } catch (error) {
          console.error('Error deleting files:', error);
        }
        return { status: 'success' };
      });
  }
}
