/* eslint-disable no-console */
import { readFile } from 'fs/promises'
import { resolve } from 'path'

import type { PostModel } from '@/models/post/postModel'
import type { PostRepositories } from '@/repositories/post/postRepositories'

const ROOT_DIR = process.cwd()

const JSON_POSTS_FILE_PATH = resolve(ROOT_DIR, 'db', 'seed', 'posts.json')

export class JsonPostRepository implements PostRepositories {
  private async readFromDisk(): Promise<PostModel[]> {
    const postsContent = await readFile(JSON_POSTS_FILE_PATH, 'utf-8')
    const parsedContent = JSON.parse(postsContent)
    const allPosts = parsedContent.posts
    return allPosts
  }

  async findByID(id: string): Promise<PostModel> {
    const allPost = await this.findAll()

    const post = allPost.find(post => post.id == id)

    if (!post) throw new Error('Post não encontrado')
    return post
  }
  async findAll(): Promise<PostModel[]> {
    return this.readFromDisk()
  }
}

export const AllPosts: PostRepositories = new JsonPostRepository()

console.log(ROOT_DIR)
