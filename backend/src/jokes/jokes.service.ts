import { Injectable } from '@nestjs/common';
import axios from 'axios';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class JokesService {
  constructor(private prisma: PrismaService) {}

  async getRandom(category?: string, impersonate?: string) {
    const url = category
      ? `https://api.chucknorris.io/jokes/random?category=${category}`
      : `https://api.chucknorris.io/jokes/random`;

    const res = await axios.get(url);
    let joke = res.data.value;

    if (impersonate) {
      joke = joke.replaceAll('Chuck Norris', impersonate);
    }

    return { ...res.data, value: joke };
  }

  async getCategories() {
    const res = await axios.get('https://api.chucknorris.io/jokes/categories');
    return res.data;
  }

  save(userId: number, content: string) {
    return this.prisma.joke.create({
      data: { content, userId },
    });
  }

  findAll(userId: number) {
    return this.prisma.joke.findMany({ where: { userId } });
  }

  delete(id: number) {
    return this.prisma.joke.delete({ where: { id } });
  }
}