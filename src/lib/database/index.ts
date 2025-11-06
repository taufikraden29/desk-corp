// Export database schema, client, and utilities

// Export the database client
export { supabase, type SupabaseClient } from './client';

// Export database utilities
export {
  userExists,
  companyExists,
  divisionExists,
  projectExists,
  taskExists,
  accountExists,
  getUserCompanies,
  getUserProjects,
  getProjectTasksWithAssignees,
  calculateProjectProgress,
  updateProjectProgressInDB,
  getTaskDependencies,
  getTaskDependsOn,
  getAccountByUserId
} from './utils';

// Export sample data and population function
export { sampleData, populateSampleData } from './sampleData';

// Export schema (as a reference)
// The SQL schema is available in schema.sql file