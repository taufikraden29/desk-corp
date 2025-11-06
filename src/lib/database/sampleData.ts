import { 
  CompanyService, 
  DivisionService, 
  ProjectService, 
  TaskService, 
  TaskCommentService,
  CompanyUserService,
  ProjectMemberService,
  ProjectResponsibilityService,
  TimeEntryService,
  EmployeePerformanceService
} from '@/services';
import { ProjectStatus, TaskStatus, TaskPriority, UserRole } from '@/types/database';

// Sample data for demonstration
export const sampleData = {
  companies: [
    {
      name: 'PT. Teknologi Maju',
      description: 'Perusahaan teknologi inovatif yang berfokus pada solusi digital',
      address: 'Jl. Teknologi No. 123, Jakarta',
      phone: '+622112345678',
      email: 'info@teknologimaju.com',
      settings: {
        taskPrefix: 'TKN',
        timeTracking: true,
        enableDelegation: true
      }
    },
    {
      name: 'CV. Kreatif Solusi',
      description: 'Perusahaan kreatif yang menyediakan layanan desain dan pengembangan',
      address: 'Jl. Kreatif No. 456, Bandung',
      phone: '+622287654321',
      email: 'contact@kreatifsolusi.com',
      settings: {
        taskPrefix: 'KRS',
        timeTracking: true,
        enableDelegation: false
      }
    }
  ],
  
  divisions: [
    {
      name: 'Departemen Teknologi',
      description: 'Divisi yang menangani pengembangan perangkat lunak dan teknologi',
      color: '#3498db'
    },
    {
      name: 'Departemen Pemasaran',
      description: 'Divisi yang menangani strategi pemasaran dan promosi',
      color: '#e74c3c'
    },
    {
      name: 'Departemen Keuangan',
      description: 'Divisi yang menangani keuangan dan akuntansi perusahaan',
      color: '#2ecc71'
    }
  ],
  
  projects: [
    {
      name: 'Pengembangan Aplikasi Mobile',
      description: 'Mengembangkan aplikasi mobile untuk kebutuhan internal perusahaan',
      type: 'mobile-app',
      status: 'active' as ProjectStatus,
      priority: 'high' as TaskPriority,
      budget: 50000000,
      progress: 45
    },
    {
      name: 'Redesain Website',
      description: 'Merancang ulang tampilan website perusahaan untuk meningkatkan UX',
      type: 'web-project',
      status: 'planning' as ProjectStatus,
      priority: 'medium' as TaskPriority,
      budget: 25000000,
      progress: 10
    },
    {
      name: 'Kampanye Pemasaran Digital',
      description: 'Mengembangkan strategi pemasaran digital untuk produk baru',
      type: 'marketing-campaign',
      status: 'active' as ProjectStatus,
      priority: 'medium' as TaskPriority,
      budget: 30000000,
      progress: 75
    }
  ],
  
  tasks: [
    {
      title: 'Analisis kebutuhan pengguna',
      description: 'Melakukan riset dan wawancara dengan pengguna untuk memahami kebutuhan aplikasi',
      status: 'done' as TaskStatus,
      priority: 'high' as TaskPriority,
      estimated_hours: 16.00,
      position: 0,
      labels: ['research', 'analysis'],
      attachments: [],
      depends_on: [],
      is_blocked: false,
      actual_hours: 0,
      assignee_id: 'sample-user-id-1',
      creator_id: 'sample-user-id-1',
      delegation_notes: undefined,
      delegation_chain: [],
      delegated_at: undefined,
      original_assignee_id: undefined,
      delegated_by: undefined,
      project_id: 'placeholder',
      is_delegated: false,
      completed_at: undefined,
      due_date: undefined
    },
    {
      title: 'Desain antarmuka pengguna',
      description: 'Membuat wireframe dan mockup untuk tampilan aplikasi mobile',
      status: 'in_progress' as TaskStatus,
      priority: 'high' as TaskPriority,
      estimated_hours: 24.00,
      position: 0,
      labels: ['design', 'ui/ux'],
      attachments: [],
      depends_on: [],
      is_blocked: false,
      actual_hours: 0,
      assignee_id: 'sample-user-id-1',
      creator_id: 'sample-user-id-1',
      delegation_notes: undefined,
      delegation_chain: [],
      delegated_at: undefined,
      original_assignee_id: undefined,
      delegated_by: undefined,
      project_id: 'placeholder',
      is_delegated: false,
      completed_at: undefined,
      due_date: undefined
    },
    {
      title: 'Pengembangan backend',
      description: 'Membangun API dan sistem backend untuk aplikasi mobile',
      status: 'todo' as TaskStatus,
      priority: 'high' as TaskPriority,
      estimated_hours: 40.00,
      position: 0,
      labels: ['development', 'backend'],
      attachments: [],
      depends_on: [],
      is_blocked: false,
      actual_hours: 0,
      assignee_id: 'sample-user-id-1',
      creator_id: 'sample-user-id-1',
      delegation_notes: undefined,
      delegation_chain: [],
      delegated_at: undefined,
      original_assignee_id: undefined,
      delegated_by: undefined,
      project_id: 'placeholder',
      is_delegated: false,
      completed_at: undefined,
      due_date: undefined
    },
    {
      title: 'Testing dan QA',
      description: 'Melakukan pengujian fungsionalitas dan kualitas aplikasi',
      status: 'todo' as TaskStatus,
      priority: 'medium' as TaskPriority,
      estimated_hours: 32.00,
      position: 0,
      labels: ['testing', 'qa'],
      attachments: [],
      depends_on: [],
      is_blocked: false,
      actual_hours: 0,
      assignee_id: 'sample-user-id-1',
      creator_id: 'sample-user-id-1',
      delegation_notes: undefined,
      delegation_chain: [],
      delegated_at: undefined,
      original_assignee_id: undefined,
      delegated_by: undefined,
      project_id: 'placeholder',
      is_delegated: false,
      completed_at: undefined,
      due_date: undefined
    },
    {
      title: 'Penulisan dokumentasi',
      description: 'Membuat dokumentasi teknis dan penggunaan aplikasi',
      status: 'todo' as TaskStatus,
      priority: 'low' as TaskPriority,
      estimated_hours: 8.00,
      position: 0,
      labels: ['documentation'],
      attachments: [],
      depends_on: [],
      is_blocked: false,
      actual_hours: 0,
      assignee_id: 'sample-user-id-1',
      creator_id: 'sample-user-id-1',
      delegation_notes: undefined,
      delegation_chain: [],
      delegated_at: undefined,
      original_assignee_id: undefined,
      delegated_by: undefined,
      project_id: 'placeholder',
      is_delegated: false,
      completed_at: undefined,
      due_date: undefined
    }
  ],
  
  comments: [
    {
      content: 'Bagian ini memerlukan perhatian khusus terhadap detail UI/UX',
      type: 'comment',
      attachments: []
    },
    {
      content: 'Perlu peninjauan ulang pada arsitektur database',
      type: 'review',
      attachments: []
    },
    {
      content: 'Issue ini sudah selesai, menunggu approval dari stakeholder',
      type: 'update',
      attachments: []
    }
  ]
};

// Function to populate sample data
export async function populateSampleData() {
  const companyService = new CompanyService();
  const divisionService = new DivisionService();
  const projectService = new ProjectService();
  const taskService = new TaskService();
  const commentService = new TaskCommentService();
  const companyUserService = new CompanyUserService();
  const projectMemberService = new ProjectMemberService();
  const projectResponsibilityService = new ProjectResponsibilityService();
  const timeEntryService = new TimeEntryService();
  const performanceService = new EmployeePerformanceService();
  
  try {
    console.log('Starting sample data population...');
    
    // Create companies
    console.log('Creating companies...');
    const company1 = await companyService.createCompany(sampleData.companies[0]);
    const company2 = await companyService.createCompany(sampleData.companies[1]);
    
    if (!company1 || !company2) {
      throw new Error('Failed to create companies');
    }
    
    // Create divisions for first company
    console.log('Creating divisions...');
    const division1 = await divisionService.createDivision({
      ...sampleData.divisions[0],
      company_id: company1.id
    });
    
    const division2 = await divisionService.createDivision({
      ...sampleData.divisions[1],
      company_id: company1.id
    });
    
    if (!division1 || !division2) {
      throw new Error('Failed to create divisions');
    }
    
    // Create projects
    console.log('Creating projects...');
    const project1 = await projectService.createProject({
      ...sampleData.projects[0],
      division_id: division1.id,
      owner_id: 'sample-user-id-1' // This would be an actual user ID in real implementation
    });
    
    const project2 = await projectService.createProject({
      ...sampleData.projects[1],
      division_id: division1.id,
      owner_id: 'sample-user-id-1'
    });
    
    if (!project1 || !project2) {
      throw new Error('Failed to create projects');
    }
    
    // Create tasks for the first project
    console.log('Creating tasks...');
    if (project1) {
      for (const taskData of sampleData.tasks) {
        const { 
          title, 
          description, 
          status, 
          priority, 
          estimated_hours,
          position,
          labels,
          attachments,
          depends_on,
          is_blocked,
          actual_hours,
          assignee_id,
          delegation_notes,
          delegation_chain,
          delegated_at,
          original_assignee_id,
          delegated_by,
          is_delegated,
          completed_at,
          due_date
        } = taskData;
        
        await taskService.createTask({
          title,
          description,
          status,
          priority,
          estimated_hours,
          position,
          labels,
          attachments,
          depends_on,
          is_blocked,
          actual_hours,
          assignee_id,
          delegation_notes,
          delegation_chain,
          delegated_at,
          original_assignee_id,
          delegated_by,
          project_id: project1.id,
          creator_id: 'sample-user-id-1',
          is_delegated,
          completed_at,
          due_date
        });
      }
    }
    
    // Add some comments to tasks
    console.log('Creating comments...');
    const allTasks = await taskService.getAllTasks();
    if (allTasks.data.length > 0) {
      for (let i = 0; i < Math.min(sampleData.comments.length, allTasks.data.length); i++) {
        await commentService.createComment({
          ...sampleData.comments[i],
          task_id: allTasks.data[i].id,
          user_id: 'sample-user-id-1'
        });
      }
    }
    
    console.log('Sample data population completed successfully!');
    return true;
  } catch (error) {
    console.error('Error populating sample data:', error);
    return false;
  }
}