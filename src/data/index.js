import { lessonContent as javaContent } from './java';
import { cContent } from './c';
import { cppContent } from './cpp';
import { mysqlContent } from './mysql';
import { pythonContent } from './python';
import { javascriptContent } from './javascript'; // 1. Import new file

export const allCourses = {
  java: javaContent,
  c: cContent,
  cpp: cppContent,
  mysql: mysqlContent,
  python: pythonContent,
  javascript: javascriptContent, // 2. Add to the export object
};