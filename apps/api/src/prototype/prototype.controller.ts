import { Body, Controller, Delete, Get, Headers, Param, Patch, Post, Query, Req } from '@nestjs/common';
import { PrototypeService } from './prototype.service';
@Controller('prototype')
export class PrototypeController {
  constructor(private readonly app: PrototypeService) {}
  @Get('health') health() { return this.app.health(); }
  @Post('login') login(@Body() body: any) { return this.app.login(body); }
  @Get('me') me(@Headers('authorization') auth: string) { return this.app.me(auth); }
  @Get('overview') overview(@Headers('authorization') auth: string) { return this.app.overview(auth); }
  @Post('subjects') createSubject(@Headers('authorization') auth: string, @Body() body: any) { return this.app.createSubject(auth, body); }
  @Patch('subjects/:id') updateSubject(@Headers('authorization') auth: string, @Param('id') id: string, @Body() body: any) { return this.app.updateSubject(auth, id, body); }
  @Delete('subjects/:id') deleteSubject(@Headers('authorization') auth: string, @Param('id') id: string) { return this.app.deleteSubject(auth, id); }
  @Get('subjects') subjects(@Headers('authorization') auth: string) { return this.app.subjects(auth); }
  @Get('questions') questions(@Headers('authorization') auth: string, @Query('subjectId') subjectId?: string) { return this.app.questions(auth, subjectId); }
  @Post('questions/batch') batchQuestions(@Headers('authorization') auth: string, @Body() body: any) { return this.app.batchQuestions(auth, body); }
  @Post('questions/import/preview') importPreview(@Headers('authorization') auth: string, @Body() body: any) { return this.app.importPreview(auth, body); }
  @Post('questions') createQuestion(@Headers('authorization') auth: string, @Body() body: any) { return this.app.createQuestion(auth, body); }
  @Patch('questions/:id/difficulty') updateQuestionDifficulty(@Headers('authorization') auth: string, @Param('id') id: string, @Body() body: any) { return this.app.updateQuestionDifficulty(auth, id, body?.difficulty); }
  @Patch('questions/:id') editQuestion(@Headers('authorization') auth: string, @Param('id') id: string, @Body() body: any) { return this.app.editQuestion(auth, id, body); }
  @Post('questions/import-docx/preview') previewDocx(@Headers('authorization') auth: string, @Body() body: { base64?: string }) { return this.app.previewDocx(auth, body); }
  @Post('questions/permanent-delete') permanentlyDeleteArchivedQuestions(@Headers('authorization') auth: string, @Body() body: any) { return this.app.permanentlyDeleteArchivedQuestions(auth, body); }
  @Delete('questions/:id') archiveQuestion(@Headers('authorization') auth: string, @Param('id') id: string) { return this.app.archiveQuestion(auth, id); }
  @Post('questions/:id/restore') restoreQuestion(@Headers('authorization') auth: string, @Param('id') id: string) { return this.app.restoreQuestion(auth, id); }
  @Get('students') students(@Headers('authorization') auth: string) { return this.app.students(auth); }
  @Get('proctors') proctors(@Headers('authorization') auth: string) { return this.app.proctors(auth); }
  @Get('campaigns/:id/paper') paper(@Headers('authorization') auth: string, @Param('id') id: string, @Query('campaignSubjectId') subjectId?: string) { return this.app.paperPreview(auth, id, subjectId); }
  @Post('questions/import') importQuestions(@Headers('authorization') auth: string, @Body() body: any) { return this.app.importQuestions(auth, body); }
  @Get('campaigns') campaigns(@Headers('authorization') auth: string) { return this.app.campaigns(auth); }
  @Post('campaigns') createCampaign(@Headers('authorization') auth: string, @Body() body: any) { return this.app.createCampaign(auth, body); }
  @Patch('campaigns/:id') updateCampaign(@Headers('authorization') auth: string, @Param('id') id: string, @Body() body: any) { return this.app.updateCampaign(auth, id, body); }
  @Delete('campaigns/:id') deleteCampaign(@Headers('authorization') auth: string, @Param('id') id: string) { return this.app.deleteCampaign(auth, id); }
  @Post('campaigns/:id/paper') buildPaper(@Headers('authorization') auth: string, @Param('id') id: string, @Body() body: any) { return this.app.buildPaper(auth, id, body); }
  @Post('campaigns/:id/papers/:paperId/lock') lockPaper(@Headers('authorization') auth: string, @Param('id') id: string, @Param('paperId') paperId: string) { return this.app.lockPaper(auth,id,paperId); }
  @Post('campaigns/:id/schedule') schedule(@Headers('authorization') auth: string, @Param('id') id: string, @Body() body: any) { return this.app.schedule(auth, id, body); }
  @Post('rooms/:id/students') assignStudents(@Headers('authorization') auth: string, @Param('id') id: string, @Body() body: any) { return this.app.assignStudents(auth, id, body); }
  @Get('exam-rooms') examRooms(@Headers('authorization') auth: string) { return this.app.examRooms(auth); }
  @Post('exam-rooms') createExamRoom(@Headers('authorization') auth: string, @Body() body: any) { return this.app.createExamRoom(auth, body); }
  @Patch('exam-rooms/:id') updateExamRoom(@Headers('authorization') auth: string, @Param('id') id: string, @Body() body: any) { return this.app.updateExamRoom(auth, id, body); }
  @Delete('exam-rooms/:id') deleteExamRoom(@Headers('authorization') auth: string, @Param('id') id: string) { return this.app.deleteExamRoom(auth, id); }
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
  @Get('results/:id/detail') resultDetail(@Headers('authorization') auth: string, @Param('id') id: string) { return this.app.resultDetail(auth,id); }

  @Get('selection-rules') selectionRules(@Headers('authorization') auth: string, @Query('subjectId') subjectId?: string) { return this.app.selectionRules(auth, subjectId); }
  @Post('selection-rules') createSelectionRule(@Headers('authorization') auth: string, @Body() body: any) { return this.app.createSelectionRule(auth, body); }
  @Post('selection-rules/:id/publish') publishSelectionRule(@Headers('authorization') auth: string, @Param('id') id: string) { return this.app.publishSelectionRule(auth, id); }
  @Get('accounts') accounts(@Headers('authorization') auth: string) { return this.app.accounts(auth); }
  @Post('accounts/demo') createDemoAccount(@Headers('authorization') auth: string, @Body() body: any) { return this.app.createDemoAccount(auth, body); }
  @Patch('accounts/:id/roles') setAccountRoles(@Headers('authorization') auth: string, @Param('id') id: string, @Body() body: any) { return this.app.setAccountRoles(auth,id,body); }
  @Post('results/:id/finalize') finalizeResult(@Headers('authorization') auth: string, @Param('id') id: string) { return this.app.finalizeResult(auth,id); }
  @Get('results/export-xlsx') exportResultsXlsx(@Headers('authorization') auth: string) { return this.app.exportResultsXlsx(auth); }
  @Get('room-events') roomEvents(@Headers('authorization') auth: string, @Query('roomId') roomId?: string) { return this.app.roomEvents(auth, roomId); }
  @Post('rooms/:id/events') addRoomEvent(@Headers('authorization') auth: string, @Param('id') id: string, @Body() body: any) { return this.app.addRoomEvent(auth, id, body); }
  @Get('grading/candidates') gradingCandidates(@Headers('authorization') auth: string) { return this.app.gradingCandidates(auth); }
  @Post('grading/assign/:id') assignGrading(@Headers('authorization') auth: string, @Param('id') id: string, @Body() body: any) { return this.app.assignGrading(auth, id, body); }
  @Get('grading/mine') myGrading(@Headers('authorization') auth: string) { return this.app.myGrading(auth); }
  @Post('grading/:id/score') saveGrade(@Headers('authorization') auth: string, @Param('id') id: string, @Body() body: any) { return this.app.saveGrade(auth, id, body); }
  @Post('grading/:id/finish') finishGrading(@Headers('authorization') auth: string, @Param('id') id: string) { return this.app.finishGrading(auth, id); }
  @Post('students/import-xlsx/confirm') confirmStudentSheet(@Headers('authorization') auth: string, @Body() body: any) { return this.app.confirmStudentSheet(auth, body); }
  @Post('students/import-xlsx/preview') previewStudentSheet(@Headers('authorization') auth: string, @Body() body: any) { return this.app.previewStudentSheet(auth, body); }
  @Post('campaigns/:id/auto-schedule') autoSchedule(@Headers('authorization') auth: string, @Param('id') id: string, @Body() body: any) { return this.app.autoSchedule(auth, id, body); }
}
