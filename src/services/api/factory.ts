/* Code generated from jsonrpc schema by rpcgen v2.5.x with typescript v1.0.0; DO NOT EDIT. */
/* eslint-disable */
export interface IAuthChangePasswordParams {
  password: string
}

export interface IAuthLoginParams {
  login: string,
  password: string,
  remember: boolean
}

export interface ICourse {
  id: number,
  title: string,
  description: string,
  availabilityType: string,
  availableFrom?: string,
  availableTo?: string,
  timeLimitMinutes?: number,
  createdAt: string,
  statusId: number,
  status?: IStatus
}

export interface ICourseAddParams {
  course: ICourse
}

export interface ICourseCountParams {
  search?: ICourseSearch
}

export interface ICourseDeleteParams {
  id: number
}

export interface ICourseGetByIDParams {
  id: number
}

export interface ICourseGetParams {
  search?: ICourseSearch,
  viewOps?: IViewOps
}

export interface ICourseSearch {
  id?: number,
  title?: string,
  description?: string,
  availabilityType?: string,
  availableFrom?: string,
  availableTo?: string,
  timeLimitMinutes?: number,
  createdAt?: string,
  statusId?: number,
  ids: Array<number>,
  availableToFrom?: string,
  availableFromTo?: string
}

export interface ICourseSummary {
  id: number,
  title: string,
  description: string,
  availabilityType: string,
  availableFrom?: string,
  availableTo?: string,
  timeLimitMinutes?: number,
  createdAt: string,
  status?: IStatus
}

export interface ICourseUpdateParams {
  course: ICourse
}

export interface ICourseValidateParams {
  course: ICourse
}

export interface IExam {
  id: number,
  courseId: number,
  studentId: number,
  answers: IExamAnswers,
  totalQuestions?: number,
  correctAnswers?: number,
  status: string,
  finalScore?: number,
  finishedAt?: string,
  createdAt: string,
  questionIds: Array<number>,
  course?: ICourseSummary,
  student?: IStudentSummary
}

export interface IExamAddParams {
  exam: IExam
}

export interface IExamCountParams {
  search?: IExamSearch
}

export interface IExamDeleteParams {
  id: number
}

export interface IExamGetByIDParams {
  id: number
}

export interface IExamGetParams {
  search?: IExamSearch,
  viewOps?: IViewOps
}

export interface IExamSearch {
  id?: number,
  courseId?: number,
  studentId?: number,
  totalQuestions?: number,
  correctAnswers?: number,
  status?: string,
  finalScore?: number,
  finishedAt?: string,
  createdAt?: string,
  ids: Array<number>,
  statusIn: Array<string>
}

export interface IExamSummary {
  id: number,
  courseId: number,
  studentId: number,
  totalQuestions?: number,
  correctAnswers?: number,
  status: string,
  finalScore?: number,
  finishedAt?: string,
  createdAt: string,
  course?: ICourseSummary,
  student?: IStudentSummary
}

export interface IExamUpdateParams {
  exam: IExam
}

export interface IExamValidateParams {
  exam: IExam
}

export interface IFieldError {
  field: string,
  error: string,
  constraint?: IFieldErrorConstraint // Help with generating an error message.
}

export interface IFieldErrorConstraint {
  max: number, // Max value for field.
  min: number // Min value for field.
}

export interface IQuestion {
  id: number,
  courseId: number,
  photoFileId?: number,
  questionText: string,
  options: IQuestionOptions,
  questionType: string,
  createdAt: string,
  course?: ICourseSummary,
  photoFile?: IVfsFileSummary
}

export interface IQuestionAddParams {
  question: IQuestion
}

export interface IQuestionCountParams {
  search?: IQuestionSearch
}

export interface IQuestionDeleteParams {
  id: number
}

export interface IQuestionGetByIDParams {
  id: number
}

export interface IQuestionGetParams {
  search?: IQuestionSearch,
  viewOps?: IViewOps
}

export interface IQuestionSearch {
  id?: number,
  courseId?: number,
  photoFileId?: number,
  questionText?: string,
  questionType?: string,
  createdAt?: string,
  ids: Array<number>
}

export interface IQuestionSummary {
  id: number,
  courseId: number,
  photoFileId?: number,
  questionText: string,
  questionType: string,
  createdAt: string,
  course?: ICourseSummary,
  photoFile?: IVfsFileSummary
}

export interface IQuestionUpdateParams {
  question: IQuestion
}

export interface IQuestionValidateParams {
  question: IQuestion
}

export interface IStatus {
  id: number,
  alias: string,
  title: string
}

export interface IStudent {
  id: number,
  login: string,
  passwordHash: string,
  firstName: string,
  lastName: string,
  email: string,
  createdAt: string,
  statusId: number,
  status?: IStatus
}

export interface IStudentAddParams {
  student: IStudent
}

export interface IStudentCountParams {
  search?: IStudentSearch
}

export interface IStudentDeleteParams {
  id: number
}

export interface IStudentGetByIDParams {
  id: number
}

export interface IStudentGetParams {
  search?: IStudentSearch,
  viewOps?: IViewOps
}

export interface IStudentSearch {
  id?: number,
  login?: string,
  passwordHash?: string,
  firstName?: string,
  lastName?: string,
  email?: string,
  createdAt?: string,
  statusId?: number,
  ids: Array<number>
}

export interface IStudentSummary {
  id: number,
  login: string,
  passwordHash: string,
  firstName: string,
  lastName: string,
  email: string,
  createdAt: string,
  status?: IStatus
}

export interface IStudentUpdateParams {
  student: IStudent
}

export interface IStudentValidateParams {
  student: IStudent
}

export interface IUser {
  id: number,
  createdAt: string,
  login: string,
  password: string,
  lastActivityAt?: string,
  statusId: number,
  status?: IStatus
}

export interface IUserAddParams {
  user: IUser
}

export interface IUserCountParams {
  search?: IUserSearch
}

export interface IUserDeleteParams {
  id: number
}

export interface IUserGetByIDParams {
  id: number
}

export interface IUserGetParams {
  search?: IUserSearch,
  viewOps?: IViewOps
}

export interface IUserProfile {
  id: number,
  createdAt: string,
  login: string,
  lastActivityAt?: string,
  statusId: number
}

export interface IUserSearch {
  id?: number,
  login?: string,
  statusId?: number,
  lastActivityAtFrom?: string,
  lastActivityAtTo?: string,
  ids: Array<number>,
  notId?: number
}

export interface IUserSummary {
  id: number,
  createdAt: string,
  login: string,
  lastActivityAt?: string,
  status?: IStatus
}

export interface IUserUpdateParams {
  user: IUser
}

export interface IUserValidateParams {
  user: IUser
}

export interface IVfsFile {
  id: number,
  folderId: number,
  title: string,
  path: string,
  params?: string,
  isFavorite?: boolean,
  mimeType: string,
  fileSize?: number,
  fileExists: boolean,
  createdAt: string,
  statusId: number,
  folder?: IVfsFolderSummary,
  status?: IStatus
}

export interface IVfsFileSearch {
  id?: number,
  folderId?: number,
  title?: string,
  path?: string,
  params?: string,
  isFavorite?: boolean,
  mimeType?: string,
  fileSize?: number,
  fileExists?: boolean,
  createdAt?: string,
  statusId?: number,
  ids: Array<number>
}

export interface IVfsFileSummary {
  id: number,
  folderId: number,
  title: string,
  path: string,
  params?: string,
  isFavorite?: boolean,
  mimeType: string,
  fileSize?: number,
  fileExists: boolean,
  createdAt: string,
  folder?: IVfsFolderSummary,
  status?: IStatus
}

export interface IVfsFolder {
  id: number,
  parentFolderId?: number,
  title: string,
  isFavorite?: boolean,
  createdAt: string,
  statusId: number,
  parentFolder?: IVfsFolderSummary,
  status?: IStatus
}

export interface IVfsFolderSearch {
  id?: number,
  parentFolderId?: number,
  title?: string,
  isFavorite?: boolean,
  createdAt?: string,
  statusId?: number,
  ids: Array<number>
}

export interface IVfsFolderSummary {
  id: number,
  parentFolderId?: number,
  title: string,
  isFavorite?: boolean,
  createdAt: string,
  parentFolder?: IVfsFolderSummary,
  status?: IStatus
}

export interface IVfsfileAddParams {
  vfsFile: IVfsFile
}

export interface IVfsfileCountParams {
  search?: IVfsFileSearch
}

export interface IVfsfileDeleteParams {
  id: number
}

export interface IVfsfileGetByIDParams {
  id: number
}

export interface IVfsfileGetParams {
  search?: IVfsFileSearch,
  viewOps?: IViewOps
}

export interface IVfsfileUpdateParams {
  vfsFile: IVfsFile
}

export interface IVfsfileValidateParams {
  vfsFile: IVfsFile
}

export interface IVfsfolderAddParams {
  vfsFolder: IVfsFolder
}

export interface IVfsfolderCountParams {
  search?: IVfsFolderSearch
}

export interface IVfsfolderDeleteParams {
  id: number
}

export interface IVfsfolderGetByIDParams {
  id: number
}

export interface IVfsfolderGetParams {
  search?: IVfsFolderSearch,
  viewOps?: IViewOps
}

export interface IVfsfolderUpdateParams {
  vfsFolder: IVfsFolder
}

export interface IVfsfolderValidateParams {
  vfsFolder: IVfsFolder
}

export interface IViewOps {
  page: number, // page number, default - 1
  pageSize: number, // items count per page, max - 500
  sortColumn: string, // sort by column name
  sortDesc: boolean // descending sort
}

export class AuthChangePasswordParams implements IAuthChangePasswordParams {
  static entityName = "authchangepasswordparams";

  password: string = null;
}

export class AuthLoginParams implements IAuthLoginParams {
  static entityName = "authloginparams";

  login: string = null;
  password: string = null;
  remember: boolean = false;
}

export class Course implements ICourse {
  static entityName = "course";

  id: number = 0;
  title: string = null;
  description: string = null;
  availabilityType: string = null;
  availableFrom?: string = null;
  availableTo?: string = null;
  timeLimitMinutes?: number = 0;
  createdAt: string = null;
  statusId: number = 0;
  status?: IStatus = null;
}

export class CourseAddParams implements ICourseAddParams {
  static entityName = "courseaddparams";

  course: ICourse = null;
}

export class CourseCountParams implements ICourseCountParams {
  static entityName = "coursecountparams";

  search?: ICourseSearch = null;
}

export class CourseDeleteParams implements ICourseDeleteParams {
  static entityName = "coursedeleteparams";

  id: number = 0;
}

export class CourseGetByIDParams implements ICourseGetByIDParams {
  static entityName = "coursegetbyidparams";

  id: number = 0;
}

export class CourseGetParams implements ICourseGetParams {
  static entityName = "coursegetparams";

  search?: ICourseSearch = null;
  viewOps?: IViewOps = null;
}

export class CourseSearch implements ICourseSearch {
  static entityName = "coursesearch";

  id?: number = 0;
  title?: string = "";
  description?: string = "";
  availabilityType?: string = "";
  availableFrom?: string = "";
  availableTo?: string = "";
  timeLimitMinutes?: number = 0;
  createdAt?: string = "";
  statusId?: number = 0;
  ids: Array<number> = [0];
  availableToFrom?: string = "";
  availableFromTo?: string = "";
}

export class CourseSummary implements ICourseSummary {
  static entityName = "course";

  id: number = 0;
  title: string = null;
  description: string = null;
  availabilityType: string = null;
  availableFrom?: string = null;
  availableTo?: string = null;
  timeLimitMinutes?: number = 0;
  createdAt: string = null;
  status?: IStatus = null;
}

export class CourseUpdateParams implements ICourseUpdateParams {
  static entityName = "courseupdateparams";

  course: ICourse = null;
}

export class CourseValidateParams implements ICourseValidateParams {
  static entityName = "coursevalidateparams";

  course: ICourse = null;
}

export class Exam implements IExam {
  static entityName = "exam";

  id: number = 0;
  courseId: number = 0;
  studentId: number = 0;
  answers: IExamAnswers = null;
  totalQuestions?: number = 0;
  correctAnswers?: number = 0;
  status: string = null;
  finalScore?: number = 0;
  finishedAt?: string = null;
  createdAt: string = null;
  questionIds: Array<number> = null;
  course?: ICourseSummary = null;
  student?: IStudentSummary = null;
}

export class ExamAddParams implements IExamAddParams {
  static entityName = "examaddparams";

  exam: IExam = null;
}

export class ExamCountParams implements IExamCountParams {
  static entityName = "examcountparams";

  search?: IExamSearch = null;
}

export class ExamDeleteParams implements IExamDeleteParams {
  static entityName = "examdeleteparams";

  id: number = 0;
}

export class ExamGetByIDParams implements IExamGetByIDParams {
  static entityName = "examgetbyidparams";

  id: number = 0;
}

export class ExamGetParams implements IExamGetParams {
  static entityName = "examgetparams";

  search?: IExamSearch = null;
  viewOps?: IViewOps = null;
}

export class ExamSearch implements IExamSearch {
  static entityName = "examsearch";

  id?: number = 0;
  courseId?: number = 0;
  studentId?: number = 0;
  totalQuestions?: number = 0;
  correctAnswers?: number = 0;
  status?: string = "";
  finalScore?: number = 0;
  finishedAt?: string = "";
  createdAt?: string = "";
  ids: Array<number> = [0];
  statusIn: Array<string> = [""];
}

export class ExamSummary implements IExamSummary {
  static entityName = "exam";

  id: number = 0;
  courseId: number = 0;
  studentId: number = 0;
  totalQuestions?: number = 0;
  correctAnswers?: number = 0;
  status: string = null;
  finalScore?: number = 0;
  finishedAt?: string = null;
  createdAt: string = null;
  course?: ICourseSummary = null;
  student?: IStudentSummary = null;
}

export class ExamUpdateParams implements IExamUpdateParams {
  static entityName = "examupdateparams";

  exam: IExam = null;
}

export class ExamValidateParams implements IExamValidateParams {
  static entityName = "examvalidateparams";

  exam: IExam = null;
}

export class FieldError implements IFieldError {
  static entityName = "fielderror";

  field: string = null;
  error: string = null;
  constraint?: IFieldErrorConstraint = null;
}

export class FieldErrorConstraint implements IFieldErrorConstraint {
  static entityName = "fielderrorconstraint";

  max: number = 0;
  min: number = 0;
}

export class Question implements IQuestion {
  static entityName = "question";

  id: number = 0;
  courseId: number = 0;
  photoFileId?: number = 0;
  questionText: string = null;
  options: IQuestionOptions = null;
  questionType: string = null;
  createdAt: string = null;
  course?: ICourseSummary = null;
  photoFile?: IVfsFileSummary = null;
}

export class QuestionAddParams implements IQuestionAddParams {
  static entityName = "questionaddparams";

  question: IQuestion = null;
}

export class QuestionCountParams implements IQuestionCountParams {
  static entityName = "questioncountparams";

  search?: IQuestionSearch = null;
}

export class QuestionDeleteParams implements IQuestionDeleteParams {
  static entityName = "questiondeleteparams";

  id: number = 0;
}

export class QuestionGetByIDParams implements IQuestionGetByIDParams {
  static entityName = "questiongetbyidparams";

  id: number = 0;
}

export class QuestionGetParams implements IQuestionGetParams {
  static entityName = "questiongetparams";

  search?: IQuestionSearch = null;
  viewOps?: IViewOps = null;
}

export class QuestionSearch implements IQuestionSearch {
  static entityName = "questionsearch";

  id?: number = 0;
  courseId?: number = 0;
  photoFileId?: number = 0;
  questionText?: string = "";
  questionType?: string = "";
  createdAt?: string = "";
  ids: Array<number> = [0];
}

export class QuestionSummary implements IQuestionSummary {
  static entityName = "question";

  id: number = 0;
  courseId: number = 0;
  photoFileId?: number = 0;
  questionText: string = null;
  questionType: string = null;
  createdAt: string = null;
  course?: ICourseSummary = null;
  photoFile?: IVfsFileSummary = null;
}

export class QuestionUpdateParams implements IQuestionUpdateParams {
  static entityName = "questionupdateparams";

  question: IQuestion = null;
}

export class QuestionValidateParams implements IQuestionValidateParams {
  static entityName = "questionvalidateparams";

  question: IQuestion = null;
}

export class Status implements IStatus {
  static entityName = "status";

  id: number = 0;
  alias: string = null;
  title: string = null;
}

export class Student implements IStudent {
  static entityName = "student";

  id: number = 0;
  login: string = null;
  passwordHash: string = null;
  firstName: string = null;
  lastName: string = null;
  email: string = null;
  createdAt: string = null;
  statusId: number = 0;
  status?: IStatus = null;
}

export class StudentAddParams implements IStudentAddParams {
  static entityName = "studentaddparams";

  student: IStudent = null;
}

export class StudentCountParams implements IStudentCountParams {
  static entityName = "studentcountparams";

  search?: IStudentSearch = null;
}

export class StudentDeleteParams implements IStudentDeleteParams {
  static entityName = "studentdeleteparams";

  id: number = 0;
}

export class StudentGetByIDParams implements IStudentGetByIDParams {
  static entityName = "studentgetbyidparams";

  id: number = 0;
}

export class StudentGetParams implements IStudentGetParams {
  static entityName = "studentgetparams";

  search?: IStudentSearch = null;
  viewOps?: IViewOps = null;
}

export class StudentSearch implements IStudentSearch {
  static entityName = "studentsearch";

  id?: number = 0;
  login?: string = "";
  passwordHash?: string = "";
  firstName?: string = "";
  lastName?: string = "";
  email?: string = "";
  createdAt?: string = "";
  statusId?: number = 0;
  ids: Array<number> = [0];
}

export class StudentSummary implements IStudentSummary {
  static entityName = "student";

  id: number = 0;
  login: string = null;
  passwordHash: string = null;
  firstName: string = null;
  lastName: string = null;
  email: string = null;
  createdAt: string = null;
  status?: IStatus = null;
}

export class StudentUpdateParams implements IStudentUpdateParams {
  static entityName = "studentupdateparams";

  student: IStudent = null;
}

export class StudentValidateParams implements IStudentValidateParams {
  static entityName = "studentvalidateparams";

  student: IStudent = null;
}

export class User implements IUser {
  static entityName = "user";

  id: number = 0;
  createdAt: string = null;
  login: string = null;
  password: string = null;
  lastActivityAt?: string = null;
  statusId: number = 0;
  status?: IStatus = null;
}

export class UserAddParams implements IUserAddParams {
  static entityName = "useraddparams";

  user: IUser = null;
}

export class UserCountParams implements IUserCountParams {
  static entityName = "usercountparams";

  search?: IUserSearch = null;
}

export class UserDeleteParams implements IUserDeleteParams {
  static entityName = "userdeleteparams";

  id: number = 0;
}

export class UserGetByIDParams implements IUserGetByIDParams {
  static entityName = "usergetbyidparams";

  id: number = 0;
}

export class UserGetParams implements IUserGetParams {
  static entityName = "usergetparams";

  search?: IUserSearch = null;
  viewOps?: IViewOps = null;
}

export class UserProfile implements IUserProfile {
  static entityName = "userprofile";

  id: number = 0;
  createdAt: string = null;
  login: string = null;
  lastActivityAt?: string = null;
  statusId: number = 0;
}

export class UserSearch implements IUserSearch {
  static entityName = "usersearch";

  id?: number = 0;
  login?: string = "";
  statusId?: number = 0;
  lastActivityAtFrom?: string = "";
  lastActivityAtTo?: string = "";
  ids: Array<number> = [0];
  notId?: number = 0;
}

export class UserSummary implements IUserSummary {
  static entityName = "user";

  id: number = 0;
  createdAt: string = null;
  login: string = null;
  lastActivityAt?: string = null;
  status?: IStatus = null;
}

export class UserUpdateParams implements IUserUpdateParams {
  static entityName = "userupdateparams";

  user: IUser = null;
}

export class UserValidateParams implements IUserValidateParams {
  static entityName = "uservalidateparams";

  user: IUser = null;
}

export class VfsFile implements IVfsFile {
  static entityName = "vfsfile";

  id: number = 0;
  folderId: number = 0;
  title: string = null;
  path: string = null;
  params?: string = null;
  isFavorite?: boolean = false;
  mimeType: string = null;
  fileSize?: number = 0;
  fileExists: boolean = false;
  createdAt: string = null;
  statusId: number = 0;
  folder?: IVfsFolderSummary = null;
  status?: IStatus = null;
}

export class VfsFileSearch implements IVfsFileSearch {
  static entityName = "vfsfilesearch";

  id?: number = 0;
  folderId?: number = 0;
  title?: string = "";
  path?: string = "";
  params?: string = "";
  isFavorite?: boolean = false;
  mimeType?: string = "";
  fileSize?: number = 0;
  fileExists?: boolean = false;
  createdAt?: string = "";
  statusId?: number = 0;
  ids: Array<number> = [0];
}

export class VfsFileSummary implements IVfsFileSummary {
  static entityName = "vfsfile";

  id: number = 0;
  folderId: number = 0;
  title: string = null;
  path: string = null;
  params?: string = null;
  isFavorite?: boolean = false;
  mimeType: string = null;
  fileSize?: number = 0;
  fileExists: boolean = false;
  createdAt: string = null;
  folder?: IVfsFolderSummary = null;
  status?: IStatus = null;
}

export class VfsFolder implements IVfsFolder {
  static entityName = "vfsfolder";

  id: number = 0;
  parentFolderId?: number = 0;
  title: string = null;
  isFavorite?: boolean = false;
  createdAt: string = null;
  statusId: number = 0;
  parentFolder?: IVfsFolderSummary = null;
  status?: IStatus = null;
}

export class VfsFolderSearch implements IVfsFolderSearch {
  static entityName = "vfsfoldersearch";

  id?: number = 0;
  parentFolderId?: number = 0;
  title?: string = "";
  isFavorite?: boolean = false;
  createdAt?: string = "";
  statusId?: number = 0;
  ids: Array<number> = [0];
}

export class VfsFolderSummary implements IVfsFolderSummary {
  static entityName = "vfsfolder";

  id: number = 0;
  parentFolderId?: number = 0;
  title: string = null;
  isFavorite?: boolean = false;
  createdAt: string = null;
  parentFolder?: IVfsFolderSummary = null;
  status?: IStatus = null;
}

export class VfsfileAddParams implements IVfsfileAddParams {
  static entityName = "vfsfileaddparams";

  vfsFile: IVfsFile = null;
}

export class VfsfileCountParams implements IVfsfileCountParams {
  static entityName = "vfsfilecountparams";

  search?: IVfsFileSearch = null;
}

export class VfsfileDeleteParams implements IVfsfileDeleteParams {
  static entityName = "vfsfiledeleteparams";

  id: number = 0;
}

export class VfsfileGetByIDParams implements IVfsfileGetByIDParams {
  static entityName = "vfsfilegetbyidparams";

  id: number = 0;
}

export class VfsfileGetParams implements IVfsfileGetParams {
  static entityName = "vfsfilegetparams";

  search?: IVfsFileSearch = null;
  viewOps?: IViewOps = null;
}

export class VfsfileUpdateParams implements IVfsfileUpdateParams {
  static entityName = "vfsfileupdateparams";

  vfsFile: IVfsFile = null;
}

export class VfsfileValidateParams implements IVfsfileValidateParams {
  static entityName = "vfsfilevalidateparams";

  vfsFile: IVfsFile = null;
}

export class VfsfolderAddParams implements IVfsfolderAddParams {
  static entityName = "vfsfolderaddparams";

  vfsFolder: IVfsFolder = null;
}

export class VfsfolderCountParams implements IVfsfolderCountParams {
  static entityName = "vfsfoldercountparams";

  search?: IVfsFolderSearch = null;
}

export class VfsfolderDeleteParams implements IVfsfolderDeleteParams {
  static entityName = "vfsfolderdeleteparams";

  id: number = 0;
}

export class VfsfolderGetByIDParams implements IVfsfolderGetByIDParams {
  static entityName = "vfsfoldergetbyidparams";

  id: number = 0;
}

export class VfsfolderGetParams implements IVfsfolderGetParams {
  static entityName = "vfsfoldergetparams";

  search?: IVfsFolderSearch = null;
  viewOps?: IViewOps = null;
}

export class VfsfolderUpdateParams implements IVfsfolderUpdateParams {
  static entityName = "vfsfolderupdateparams";

  vfsFolder: IVfsFolder = null;
}

export class VfsfolderValidateParams implements IVfsfolderValidateParams {
  static entityName = "vfsfoldervalidateparams";

  vfsFolder: IVfsFolder = null;
}

export class ViewOps implements IViewOps {
  static entityName = "viewops";

  page: number = 1;
  pageSize: number = 25;
  sortColumn: string = "";
  sortDesc: boolean = false;
}

export const factory = (send: any) => ({
  auth: {
    /**
     * ChangePassword changes current user password.
     */
    changePassword(params: IAuthChangePasswordParams): Promise<string> {
      return send('auth.ChangePassword', params)
    },
    /**
     * Login authenticates user.
     */
    login(params: IAuthLoginParams): Promise<string> {
      return send('auth.Login', params)
    },
    /**
     * Logout current user from every session
     */
    logout(): Promise<boolean> {
      return send('auth.Logout')
    },
    /**
     * Profile is a function that returns current user profile
     */
    profile(): Promise<IUserProfile> {
      return send('auth.Profile')
    },
    /**
     * VfsAuthToken get auth token for VFS requests
     */
    vfsAuthToken(): Promise<string> {
      return send('auth.VfsAuthToken')
    }
  },
  course: {
    /**
     * Add adds a Course from the query.
     */
    add(params: ICourseAddParams): Promise<ICourse> {
      return send('course.Add', params)
    },
    /**
     * Count returns count Courses according to conditions in search params.
     */
    count(params: ICourseCountParams): Promise<number> {
      return send('course.Count', params)
    },
    /**
     * Delete deletes the Course by its ID.
     */
    delete(params: ICourseDeleteParams): Promise<boolean> {
      return send('course.Delete', params)
    },
    /**
     * Get returns а list of Courses according to conditions in search params.
     */
    get(params: ICourseGetParams): Promise<Array<ICourseSummary>> {
      return send('course.Get', params)
    },
    /**
     * GetByID returns a Course by its ID.
     */
    getByID(params: ICourseGetByIDParams): Promise<ICourse> {
      return send('course.GetByID', params)
    },
    /**
     * Update updates the Course data identified by id from the query.
     */
    update(params: ICourseUpdateParams): Promise<boolean> {
      return send('course.Update', params)
    },
    /**
     * Validate verifies that Course data is valid.
     */
    validate(params: ICourseValidateParams): Promise<Array<IFieldError>> {
      return send('course.Validate', params)
    }
  },
  exam: {
    /**
     * Add adds a Exam from the query.
     */
    add(params: IExamAddParams): Promise<IExam> {
      return send('exam.Add', params)
    },
    /**
     * Count returns count Exams according to conditions in search params.
     */
    count(params: IExamCountParams): Promise<number> {
      return send('exam.Count', params)
    },
    /**
     * Delete deletes the Exam by its ID.
     */
    delete(params: IExamDeleteParams): Promise<boolean> {
      return send('exam.Delete', params)
    },
    /**
     * Get returns а list of Exams according to conditions in search params.
     */
    get(params: IExamGetParams): Promise<Array<IExamSummary>> {
      return send('exam.Get', params)
    },
    /**
     * GetByID returns a Exam by its ID.
     */
    getByID(params: IExamGetByIDParams): Promise<IExam> {
      return send('exam.GetByID', params)
    },
    /**
     * Update updates the Exam data identified by id from the query.
     */
    update(params: IExamUpdateParams): Promise<boolean> {
      return send('exam.Update', params)
    },
    /**
     * Validate verifies that Exam data is valid.
     */
    validate(params: IExamValidateParams): Promise<Array<IFieldError>> {
      return send('exam.Validate', params)
    }
  },
  question: {
    /**
     * Add adds a Question from the query.
     */
    add(params: IQuestionAddParams): Promise<IQuestion> {
      return send('question.Add', params)
    },
    /**
     * Count returns count Questions according to conditions in search params.
     */
    count(params: IQuestionCountParams): Promise<number> {
      return send('question.Count', params)
    },
    /**
     * Delete deletes the Question by its ID.
     */
    delete(params: IQuestionDeleteParams): Promise<boolean> {
      return send('question.Delete', params)
    },
    /**
     * Get returns а list of Questions according to conditions in search params.
     */
    get(params: IQuestionGetParams): Promise<Array<IQuestionSummary>> {
      return send('question.Get', params)
    },
    /**
     * GetByID returns a Question by its ID.
     */
    getByID(params: IQuestionGetByIDParams): Promise<IQuestion> {
      return send('question.GetByID', params)
    },
    /**
     * Update updates the Question data identified by id from the query.
     */
    update(params: IQuestionUpdateParams): Promise<boolean> {
      return send('question.Update', params)
    },
    /**
     * Validate verifies that Question data is valid.
     */
    validate(params: IQuestionValidateParams): Promise<Array<IFieldError>> {
      return send('question.Validate', params)
    }
  },
  student: {
    /**
     * Add adds a Student from the query.
     */
    add(params: IStudentAddParams): Promise<IStudent> {
      return send('student.Add', params)
    },
    /**
     * Count returns count Students according to conditions in search params.
     */
    count(params: IStudentCountParams): Promise<number> {
      return send('student.Count', params)
    },
    /**
     * Delete deletes the Student by its ID.
     */
    delete(params: IStudentDeleteParams): Promise<boolean> {
      return send('student.Delete', params)
    },
    /**
     * Get returns а list of Students according to conditions in search params.
     */
    get(params: IStudentGetParams): Promise<Array<IStudentSummary>> {
      return send('student.Get', params)
    },
    /**
     * GetByID returns a Student by its ID.
     */
    getByID(params: IStudentGetByIDParams): Promise<IStudent> {
      return send('student.GetByID', params)
    },
    /**
     * Update updates the Student data identified by id from the query.
     */
    update(params: IStudentUpdateParams): Promise<boolean> {
      return send('student.Update', params)
    },
    /**
     * Validate verifies that Student data is valid.
     */
    validate(params: IStudentValidateParams): Promise<Array<IFieldError>> {
      return send('student.Validate', params)
    }
  },
  user: {
    /**
     * Add a User from the query
     */
    add(params: IUserAddParams): Promise<IUser> {
      return send('user.Add', params)
    },
    /**
     * Count Users according to conditions in search params
     */
    count(params: IUserCountParams): Promise<number> {
      return send('user.Count', params)
    },
    /**
     * Delete deletes the User by its ID.
     */
    delete(params: IUserDeleteParams): Promise<boolean> {
      return send('user.Delete', params)
    },
    /**
     * Get а list of Users according to conditions in search params
     */
    get(params: IUserGetParams): Promise<Array<IUserSummary>> {
      return send('user.Get', params)
    },
    /**
     * GetByID returns a User by its ID.
     */
    getByID(params: IUserGetByIDParams): Promise<IUser> {
      return send('user.GetByID', params)
    },
    /**
     * Update updates the User data identified by id from the query
     */
    update(params: IUserUpdateParams): Promise<boolean> {
      return send('user.Update', params)
    },
    /**
     * Validate Verifies that User data is valid.
     */
    validate(params: IUserValidateParams): Promise<Array<IFieldError>> {
      return send('user.Validate', params)
    }
  },
  vfsfile: {
    /**
     * Add adds a VfsFile from the query.
     */
    add(params: IVfsfileAddParams): Promise<IVfsFile> {
      return send('vfsfile.Add', params)
    },
    /**
     * Count returns count VfsFiles according to conditions in search params.
     */
    count(params: IVfsfileCountParams): Promise<number> {
      return send('vfsfile.Count', params)
    },
    /**
     * Delete deletes the VfsFile by its ID.
     */
    delete(params: IVfsfileDeleteParams): Promise<boolean> {
      return send('vfsfile.Delete', params)
    },
    /**
     * Get returns а list of VfsFiles according to conditions in search params.
     */
    get(params: IVfsfileGetParams): Promise<Array<IVfsFileSummary>> {
      return send('vfsfile.Get', params)
    },
    /**
     * GetByID returns a VfsFile by its ID.
     */
    getByID(params: IVfsfileGetByIDParams): Promise<IVfsFile> {
      return send('vfsfile.GetByID', params)
    },
    /**
     * Update updates the VfsFile data identified by id from the query.
     */
    update(params: IVfsfileUpdateParams): Promise<boolean> {
      return send('vfsfile.Update', params)
    },
    /**
     * Validate verifies that VfsFile data is valid.
     */
    validate(params: IVfsfileValidateParams): Promise<Array<IFieldError>> {
      return send('vfsfile.Validate', params)
    }
  },
  vfsfolder: {
    /**
     * Add adds a VfsFolder from the query.
     */
    add(params: IVfsfolderAddParams): Promise<IVfsFolder> {
      return send('vfsfolder.Add', params)
    },
    /**
     * Count returns count VfsFolders according to conditions in search params.
     */
    count(params: IVfsfolderCountParams): Promise<number> {
      return send('vfsfolder.Count', params)
    },
    /**
     * Delete deletes the VfsFolder by its ID.
     */
    delete(params: IVfsfolderDeleteParams): Promise<boolean> {
      return send('vfsfolder.Delete', params)
    },
    /**
     * Get returns а list of VfsFolders according to conditions in search params.
     */
    get(params: IVfsfolderGetParams): Promise<Array<IVfsFolderSummary>> {
      return send('vfsfolder.Get', params)
    },
    /**
     * GetByID returns a VfsFolder by its ID.
     */
    getByID(params: IVfsfolderGetByIDParams): Promise<IVfsFolder> {
      return send('vfsfolder.GetByID', params)
    },
    /**
     * Update updates the VfsFolder data identified by id from the query.
     */
    update(params: IVfsfolderUpdateParams): Promise<boolean> {
      return send('vfsfolder.Update', params)
    },
    /**
     * Validate verifies that VfsFolder data is valid.
     */
    validate(params: IVfsfolderValidateParams): Promise<Array<IFieldError>> {
      return send('vfsfolder.Validate', params)
    }
  }
})
