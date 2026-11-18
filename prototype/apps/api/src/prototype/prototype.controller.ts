import { Body, Controller, Delete, Get, Headers, Param, Patch, Post, Query } from '@nestjs/common';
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
  @Patch('campaigns/:id/papers/:paperId') updateDraftPaper(@Headers('authorization') auth: string, @Param('id') id: string, @Param('paperId') paperId: string, @Body() body: any) { return this.app.buildPaper(auth, id, { ...body, draftPaperId: paperId, confirmLock: false }); }
  @Delete('campaigns/:id/papers/:paperId') deleteUnconfirmedPaper(@Headers('authorization') auth: string, @Param('id') id: string, @Param('paperId') paperId: string) { return this.app.deleteUnconfirmedPaper(auth,id,paperId); }
  @Post('campaigns/:id/papers/:paperId/lock') lockPaper(@Headers('authorization') auth: string, @Param('id') id: string, @Param('paperId') paperId: string) { return this.app.lockPaper(auth,id,paperId); }
  @Post('campaigns/:id/schedule') schedule(@Headers('authorization') auth: string, @Param('id') id: string, @Body() body: any) { return this.app.schedule(auth, id, body); }
  @Post('rooms/:id/students') assignStudents(@Headers('authorization') auth: string, @Param('id') id: string, @Body() body: any) { return this.app.assignStudents(auth, id, body); }
  @Get('exam-rooms') examRooms(@Headers('authorization') auth: string) { return this.app.examRooms(auth); }
  @Post('exam-rooms') createExamRoom(@Headers('authorization') auth: string, @Body() body: any) { return this.app.createExamRoom(auth, body); }
  @Patch('exam-rooms/:id') updateExamRoom(@Headers('authorization') auth: string, @Param('id') id: string, @Body() body: any) { return this.app.updateExamRoom(auth, id, body); }
  @Delete('exam-rooms/:id') deleteExamRoom(@Headers('authorization') auth: string, @Param('id') id: string) { return this.app.deleteExamRoom(auth, id); }
  @Get('rooms') rooms(@Headers('authorization') auth: string) { return this.app.rooms(auth); }
  @Delete('rooms/:id') deleteScheduledRoom(@Headers('authorization') auth: string, @Param('id') id: string) { return this.app.deleteScheduledRoom(auth, id); }
  @Post('rooms/:id/assign-proctor') assignProctor(@Headers('authorization') auth: string, @Param('id') id: string, @Body() body: any) { return this.app.assignProctorToRoom(auth, id, body); }
  @Post('rooms/:id/open') open(@Headers('authorization') auth: string, @Param('id') id: string) { return this.app.openRoom(auth, id); }
  @Post('rooms/:id/release') release(@Headers('authorization') auth: string, @Param('id') id: string) { return this.app.releaseRoom(auth, id); }
  @Get('rooms/:id/monitor') monitor(@Headers('authorization') auth: string, @Param('id') id: string) { return this.app.monitor(auth, id); }
  @Get('proctor/incidents') proctorIncidents(@Headers('authorization') auth: string) { return this.app.proctorIncidents(auth); }
  @Get('student/exams') studentExams(@Headers('authorization') auth: string) { return this.app.studentExams(auth); }
  @Post('student/enter/:registrationId') enter(@Headers('authorization') auth: string, @Param('registrationId') id: string) { return this.app.enter(auth, id); }
  @Get('student/attempt/:attemptId') attempt(@Headers('authorization') auth: string, @Param('attemptId') id: string) { return this.app.attempt(auth, id); }
  @Patch('student/attempt/:attemptId/answers/:questionId') save(@Headers('authorization') auth: string, @Param('attemptId') attemptId: string, @Param('questionId') questionId: string, @Body() body: any) { return this.app.save(auth, attemptId, questionId, body); }
  @Post('student/attempt/:attemptId/submit') submit(@Headers('authorization') auth: string, @Param('attemptId') id: string) { return this.app.submit(auth, id); }
  @Get('results') results(@Headers('authorization') auth: string) { return this.app.results(auth); }
  @Get('results/:id/detail') resultDetail(@Headers('authorization') auth: string, @Param('id') id: string) { return this.app.resultDetail(auth,id); }

  @Get('barems') barems(@Headers('authorization') auth: string) { return this.app.barems(auth); }
  @Post('barems') createBarem(@Headers('authorization') auth: string, @Body() body: any) { return this.app.createBarem(auth, body); }
  @Patch('barems/:id') updateBarem(@Headers('authorization') auth: string, @Param('id') id: string, @Body() body: any) { return this.app.updateBarem(auth, id, body); }
  @Post('barems/:id/publish') publishBarem(@Headers('authorization') auth: string, @Param('id') id: string) { return this.app.publishBarem(auth, id); }
  @Delete('barems/:id') deleteBarem(@Headers('authorization') auth: string, @Param('id') id: string) { return this.app.deleteBarem(auth, id); }

  @Get('selection-rules') selectionRules(@Headers('authorization') auth: string, @Query('subjectId') subjectId?: string) { return this.app.selectionRules(auth, subjectId); }
  @Post('selection-rules') createSelectionRule(@Headers('authorization') auth: string, @Body() body: any) { return this.app.createSelectionRule(auth, body); }
  @Patch('selection-rules/:id') updateSelectionRule(@Headers('authorization') auth: string, @Param('id') id: string, @Body() body: any) { return this.app.updateSelectionRule(auth, id, body); }
  @Delete('selection-rules/:id') deleteSelectionRule(@Headers('authorization') auth: string, @Param('id') id: string) { return this.app.deleteSelectionRule(auth, id); }
  @Post('selection-rules/:id/apply-remaining') applyRuleRemaining(@Headers('authorization') auth: string, @Param('id') id: string) { return this.app.applySelectionRuleToRemaining(auth,id); }
  @Post('selection-rules/:id/publish') publishSelectionRule(@Headers('authorization') auth: string, @Param('id') id: string) { return this.app.publishSelectionRule(auth, id); }
  @Get('incident-categories') incidentCategories(@Headers('authorization') auth: string) { return this.app.incidentCategories(auth); }
  @Post('incident-categories') createIncidentCategory(@Headers('authorization') auth: string, @Body() body: any) { return this.app.createIncidentCategory(auth, body); }
  @Patch('incident-categories/:id') updateIncidentCategory(@Headers('authorization') auth: string, @Param('id') id: string, @Body() body: any) { return this.app.updateIncidentCategory(auth, id, body); }
  @Get('regrading/cases') regradingCases(@Headers('authorization') auth: string) { return this.app.regradingCases(auth); }
  @Post('regrading/cases') createRegradingCase(@Headers('authorization') auth: string, @Body() body: any) { return this.app.createRegradingCase(auth, body); }
  @Patch('regrading/cases/:id/resolve') resolveRegradingCase(@Headers('authorization') auth: string, @Param('id') id: string, @Body() body: any) { return this.app.resolveRegradingCase(auth, id, body); }
  @Get('accounts') accounts(@Headers('authorization') auth: string) { return this.app.accounts(auth); }
  @Post('accounts/demo') createDemoAccount(@Headers('authorization') auth: string, @Body() body: any) { return this.app.createDemoAccount(auth, body); }
  @Patch('accounts/:id') updateAccount(@Headers('authorization') auth: string, @Param('id') id: string, @Body() body: any) { return this.app.updateAccount(auth,id,body); }
  @Delete('accounts/:id') disableAccount(@Headers('authorization') auth: string, @Param('id') id: string) { return this.app.disableAccount(auth,id); }
  @Post('accounts/:id/enable') enableAccount(@Headers('authorization') auth: string, @Param('id') id: string) { return this.app.enableAccount(auth,id); }
  @Patch('accounts/:id/roles') setAccountRoles(@Headers('authorization') auth: string, @Param('id') id: string, @Body() body: any) { return this.app.setAccountRoles(auth,id,body); }
  @Post('results/:id/finalize') finalizeResult(@Headers('authorization') auth: string, @Param('id') id: string) { return this.app.finalizeResult(auth,id); }
  @Get('results/export-xlsx') exportResultsXlsx(@Headers('authorization') auth: string) { return this.app.exportResultsXlsx(auth); }
  @Patch('room-events/:id/review') reviewRoomEvent(@Headers('authorization') auth: string, @Param('id') id: string, @Body() body: any) { return this.app.reviewRoomEvent(auth, id, body); }
  @Get('room-events') roomEvents(@Headers('authorization') auth: string, @Query('roomId') roomId?: string) { return this.app.roomEvents(auth, roomId); }
  @Post('rooms/:id/events') addRoomEvent(@Headers('authorization') auth: string, @Param('id') id: string, @Body() body: any) { return this.app.addRoomEvent(auth, id, body); }
  @Post('grading/auto-assign') autoAssignGrading(@Headers('authorization') auth: string, @Body() body: any) { return this.app.autoAssignGrading(auth, body); }
  @Get('grading/attempts/:id/detail') gradingAttemptDetail(@Headers('authorization') auth: string, @Param('id') id: string) { return this.app.gradingAttemptDetail(auth, id); }
  @Get('grading/candidates') gradingCandidates(@Headers('authorization') auth: string, @Query('campaignId') campaignId?: string) { return this.app.gradingCandidates(auth, campaignId); }
  @Post('grading/assign/:id') assignGrading(@Headers('authorization') auth: string, @Param('id') id: string, @Body() body: any) { return this.app.assignGrading(auth, id, body); }
  @Get('room-events/:id/attachment') proctorIncidentAttachment(@Headers('authorization') auth: string, @Param('id') id: string) { return this.app.proctorIncidentAttachment(auth, id); }
  @Get('grading/incidents/:id/attachment') gradingIncidentAttachment(@Headers('authorization') auth: string, @Param('id') id: string) { return this.app.gradingIncidentAttachment(auth, id); }
  @Get('grading/incidents') gradingIncidents(@Headers('authorization') auth: string) { return this.app.gradingIncidents(auth); }
  @Post('grading/:id/incidents') reportGradingIncident(@Headers('authorization') auth: string, @Param('id') id: string, @Body() body: any) { return this.app.reportGradingIncident(auth, id, body); }
  @Get('grading/mine') myGrading(@Headers('authorization') auth: string) { return this.app.myGrading(auth); }
  @Post('grading/:id/finish') finishGrading(@Headers('authorization') auth: string, @Param('id') id: string, @Body() body: any) { return this.app.finishGrading(auth, id, body); }
  @Post('students/import-xlsx/confirm') confirmStudentSheet(@Headers('authorization') auth: string, @Body() body: any) { return this.app.confirmStudentSheet(auth, body); }
  @Post('students/import-xlsx/preview') previewStudentSheet(@Headers('authorization') auth: string, @Body() body: any) { return this.app.previewStudentSheet(auth, body); }
  @Post('campaigns/:id/auto-schedule') autoSchedule(@Headers('authorization') auth: string, @Param('id') id: string, @Body() body: any) { return this.app.autoSchedule(auth, id, body); }
}
