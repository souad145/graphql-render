import fetch from 'node-fetch';

const GATEWAY_API = 'http://localhost:8085';

// ---------------------------
// Student Service
// ---------------------------

/**
 * Récupère tous les étudiants
 */
export async function fetchStudents() {
  const res = await fetch(`${GATEWAY_API}/api/students`);
  if (!res.ok) throw new Error(`Error fetching students: ${res.status}`);
  return res.json();
}

/**
 * Récupère un étudiant par son ID
 */
export async function fetchStudentById(id) {
  const res = await fetch(`${GATEWAY_API}/api/students/${id}`);
  if (!res.ok) throw new Error(`Error fetching student ${id}: ${res.status}`);
  return res.json();
}

// ---------------------------
// Course Service
// ---------------------------

/**
 * Récupère tous les cours
 */
export async function fetchCourses() {
  const res = await fetch(`${GATEWAY_API}/api/courses`);
  if (!res.ok) throw new Error(`Error fetching courses: ${res.status}`);
  return res.json();
}

/**
 * Récupère les cours auxquels un étudiant est inscrit
 */
export async function fetchCoursesByStudent(id) {
  const res = await fetch(`${GATEWAY_API}/api/courses/enrollments?student_id=${id}`);
  if (!res.ok) throw new Error(`Error fetching courses for student ${id}: ${res.status}`);
  return res.json();
}

// ---------------------------
// GraphQL Service
// ---------------------------

/**
 * Envoie une query GraphQL via le Gateway
 */
export async function fetchGraphQL(query, variables = {}) {
  const res = await fetch(`${GATEWAY_API}/graphql`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!res.ok) throw new Error(`GraphQL request failed: ${res.status}`);
  return res.json();
}
