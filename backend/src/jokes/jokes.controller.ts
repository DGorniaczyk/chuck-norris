import { Body, Controller, Delete, Get, Param, Post, Query, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { JokesService } from './jokes.service';

@Controller('jokes')
export class JokesController {
    constructor(private jokesService: JokesService) {}

    @UseGuards(AuthGuard('jwt'))
@Get()
getJoke(
  @Query('category') category?: string,
  @Query('impersonate') impersonate?: string,
) {
  return this.jokesService.getRandom(category, impersonate);
}

@UseGuards(AuthGuard('jwt'))
@Get('categories')
getCategories() {
  return this.jokesService.getCategories();
}

@UseGuards(AuthGuard('jwt'))
@Post()
save(@Req() req, @Body() body) {
  return this.jokesService.save(req.user.id, body.content);
}

@UseGuards(AuthGuard('jwt'))
@Get('my')
getMy(@Req() req) {
  return this.jokesService.findAll(req.user.id);
}

@UseGuards(AuthGuard('jwt'))
@Delete(':id')
delete(@Param('id') id: string) {
  return this.jokesService.delete(Number(id));
}
}
