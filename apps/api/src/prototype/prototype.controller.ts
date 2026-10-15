import { Body, Controller, Get, Headers, Param, Patch, Post, Query, Req } from '@nestjs/common';
import { PrototypeService } from './prototype.service';
@Controller('prototype')
export class PrototypeController {
  constructor(private readonly app: PrototypeService) {}
  @Get('health') health() { return this.app.health(); }
  @Post('login') login(@Body() body: any) { return this.app.login(body); }
  @Get('me') me(@Headers('authorization') auth: string) { return this.app.me(auth); }
  @Get('overview') overview(@Headers('authorization') auth: string) { return this.app.overview(auth); }
  @Get('subjects') subjects(@Headers('authorization') auth: string) { return this.app.subjects(auth); }
  @Get('questions') questions(@Headers('authorization') auth: string, @Query('subjectId') subjectId?: string) { return this.app.questions(auth, subjectId); }
  @Post('questions') createQuestion(@Headers('authorization') auth: string, @Body() body: any) { return this.app.createQuestion(auth, body); }
  @Post('questions/import') importQuestions(@Headers('authorization') auth: string, @Body() body: any) { return this.app.importQuestions(auth, body); }
  @Get('campaigns') campaigns(@Headers('authorization') auth: string) { return this.app.campaigns(auth); }
  @Post('campaigns') createCampaign(@Headers('authorization') auth: string, @Body() body: any) { return this.app.createCampaign(auth, body); }
  @Post('campaigns/:id/paper') buildPaper(@Headers('authorization') auth: string, @Param('id') id: string, @Body() body: any) { return this.app.buildPaper(auth, id, body); }
  @Post('campaigns/:id/schedule') schedule(@Headers('authorization') auth: string, @Param('id') id: string, @Body() body: any) { return this.app.schedule(auth, id, body); }
  @Get('rooms') rooms(@Headers('authorization') auth: string) { return this.app.rooms(auth); }
  @Post('rooms/:id/open') open(@Headers('authorization') auth: string, @Param('id') id: string) { return this.app.openRoom(auth, id); }
  @Post('rooms/:id/release') release(@Headers('authorization') auth: string, @Param('id') id: string) { return this.app.releaseRoom(auth, id); }
  @Get('rooms/:id/monitor') monitor(@Headers('authorization') auth: string, @Param('id') id: string) { return this.app.monitor(auth, id); }
  @Get('student/exams') studentExams(@Headers('authorization') auth: string) { return this.app.studentExams(auth); }
  @Post('student/enter/:registrationId') enter(@Headers('authorization') auth: string, @Param('registrationId') id: string) { return this.app.enter(auth, id); }
  @Get('student/attempt/:attemptId') attempt(@Headers('authorization') auth: string, @Param('attemptId') id: string) { return this.app.attempt(auth, id); }
  @Patch('student/attempt/:attemptId/answers/:questionId') save(@Headers('authorization') auth: string, @Param('attemptId') attemptId: string, @Param('questionId') questionId: string, @Body() body: any) { return this.app.save(auth, attemptId, questionId, body); }
  @Post('student/attempt/:attemptId/submit') submit(@Headers('authorization') auth: string, @Param('attemptId') id: string) { return this.app.submit(auth, id); }
  @Get('results') results(@Headers('authorization') auth: string) { return this.app.results(auth); }
}
