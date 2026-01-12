import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SongsService } from './songs/songs.service';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [AppService, SongsService],
})
export class AppModule {}
