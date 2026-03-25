/* eslint-disable */
export default [
  /* Course */
  {
    name: "courseList",
    path: "/courses",
    component: () =>
      import("@/pages/Entity/Course/List.vue"),
    meta: {
      breadcrumbs: ["dashboard", "courseList"]
    }
  },
  {
    name: "courseEdit",
    path: "/courses/:id/edit",
    component: () =>
      import("@/pages/Entity/Course/Form.vue"),
    meta: {
      breadcrumbs: ["dashboard", "courseList", "courseEdit"]
    }
  },
  {
    name: "courseAdd",
    path: "/courses/add",
    component: () =>
      import("@/pages/Entity/Course/Form.vue"),
    meta: {
      breadcrumbs: ["dashboard", "courseList", "courseAdd"]
    }
  },
  /* Exam */
  {
    name: "examList",
    path: "/exams",
    component: () =>
      import("@/pages/Entity/Exam/List.vue"),
    meta: {
      breadcrumbs: ["dashboard", "examList"]
    }
  },
  {
    name: "examEdit",
    path: "/exams/:id/edit",
    component: () =>
      import("@/pages/Entity/Exam/Form.vue"),
    meta: {
      breadcrumbs: ["dashboard", "examList", "examEdit"]
    }
  },
  {
    name: "examAdd",
    path: "/exams/add",
    component: () =>
      import("@/pages/Entity/Exam/Form.vue"),
    meta: {
      breadcrumbs: ["dashboard", "examList", "examAdd"]
    }
  },
  /* Question */
  {
    name: "questionList",
    path: "/questions",
    component: () =>
      import("@/pages/Entity/Question/List.vue"),
    meta: {
      breadcrumbs: ["dashboard", "questionList"]
    }
  },
  {
    name: "questionEdit",
    path: "/questions/:id/edit",
    component: () =>
      import("@/pages/Entity/Question/Form.vue"),
    meta: {
      breadcrumbs: ["dashboard", "questionList", "questionEdit"]
    }
  },
  {
    name: "questionAdd",
    path: "/questions/add",
    component: () =>
      import("@/pages/Entity/Question/Form.vue"),
    meta: {
      breadcrumbs: ["dashboard", "questionList", "questionAdd"]
    }
  },
  /* Student */
  {
    name: "studentList",
    path: "/students",
    component: () =>
      import("@/pages/Entity/Student/List.vue"),
    meta: {
      breadcrumbs: ["dashboard", "studentList"]
    }
  },
  {
    name: "studentEdit",
    path: "/students/:id/edit",
    component: () =>
      import("@/pages/Entity/Student/Form.vue"),
    meta: {
      breadcrumbs: ["dashboard", "studentList", "studentEdit"]
    }
  },
  {
    name: "studentAdd",
    path: "/students/add",
    component: () =>
      import("@/pages/Entity/Student/Form.vue"),
    meta: {
      breadcrumbs: ["dashboard", "studentList", "studentAdd"]
    }
  },
  /* VfsFile */
  {
    name: "vfsFileList",
    path: "/vfs-files",
    component: () =>
      import("@/pages/Entity/VfsFile/List.vue"),
    meta: {
      breadcrumbs: ["dashboard", "vfsFileList"]
    }
  },
  {
    name: "vfsFileEdit",
    path: "/vfs-files/:id/edit",
    component: () =>
      import("@/pages/Entity/VfsFile/Form.vue"),
    meta: {
      breadcrumbs: ["dashboard", "vfsFileList", "vfsFileEdit"]
    }
  },
  {
    name: "vfsFileAdd",
    path: "/vfs-files/add",
    component: () =>
      import("@/pages/Entity/VfsFile/Form.vue"),
    meta: {
      breadcrumbs: ["dashboard", "vfsFileList", "vfsFileAdd"]
    }
  },
  /* VfsFolder */
  {
    name: "vfsFolderList",
    path: "/vfs-folders",
    component: () =>
      import("@/pages/Entity/VfsFolder/List.vue"),
    meta: {
      breadcrumbs: ["dashboard", "vfsFolderList"]
    }
  },
  {
    name: "vfsFolderEdit",
    path: "/vfs-folders/:id/edit",
    component: () =>
      import("@/pages/Entity/VfsFolder/Form.vue"),
    meta: {
      breadcrumbs: ["dashboard", "vfsFolderList", "vfsFolderEdit"]
    }
  },
  {
    name: "vfsFolderAdd",
    path: "/vfs-folders/add",
    component: () =>
      import("@/pages/Entity/VfsFolder/Form.vue"),
    meta: {
      breadcrumbs: ["dashboard", "vfsFolderList", "vfsFolderAdd"]
    }
  },
];
