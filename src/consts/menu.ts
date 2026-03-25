// import { IS_DEV } from '@/consts';

type MenuEntry = {
  title: string;
  name?: string;
  group?: string;
  list?: Array<MenuEntry>
}

const menu: Array<MenuEntry> = [
  {
    group: 'users',
    title: 'Пользователи',
    name: 'userList'
  },
  {
    group: 'courses',
    title: 'Курсы',
    name: 'courseList'
  },
  {
    group: 'exams',
    title: 'Экзамены',
    name: 'examList'
  },
  {
    group: 'questions',
    title: 'Вопросы',
    name: 'questionList'
  },
  {
    group: 'students',
    title: 'Студенты',
    name: 'studentList'
  },
  {
    group: 'files',
    title: 'Файлы',
    name: 'file-manager'
  },
  {
    group: 'vfsFiles',
    title: 'VFS Файлы',
    name: 'vfsFileList'
  },
  {
    group: 'vfsFolders',
    title: 'VFS Папки',
    name: 'vfsFolderList'
  }
];

/* if (IS_DEV) {
  menu.push({
    group: 'dev',
    title: 'Разработка',
    name: 'dev',
    list: [{ title: 'Форма', name: 'devForm' }]
  });
} */

export default menu;
