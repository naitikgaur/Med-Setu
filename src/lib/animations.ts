import catalogue from '../data/animations/lessons.json';

export type AnimationLesson = (typeof catalogue)[number];
export const lessons = catalogue;
export const animationsPath = '/animations/';

export function subjectAnimationsPath(subject: string) {
  return `${animationsPath}${subject}/`;
}

export function lessonPath(lesson: AnimationLesson) {
  return `${subjectAnimationsPath(lesson.subject)}${lesson.slug}/`;
}

export function matchesLessonTopic(lesson: AnimationLesson, topic: string) {
  return topic.toLowerCase().includes(lesson.noteTopic.toLowerCase());
}
