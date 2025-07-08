export type College = {
  id: number;
  name: string;
  location: string;
  establishedYear: number;
  coursesOffered: string[];
};

export interface Student {
  id: number;
  name: string;
  age: number;
  enrolledCourses: string[];
}

export type Course = {
  id: number;
  title: string;
  description: string;
  credits: number;
};