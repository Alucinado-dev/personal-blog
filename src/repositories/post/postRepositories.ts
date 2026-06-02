import { type PostModel } from '@/models/post/postModel'

export interface PostRepositories {
  findAll(): Promise<PostModel[]>

  findByID(id: string): Promise<PostModel>
}
