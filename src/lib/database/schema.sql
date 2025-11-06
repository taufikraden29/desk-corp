-- ============================================================================
-- ENUM TYPES
-- ============================================================================
CREATE TYPE user_role AS ENUM ('superadmin', 'owner', 'manager', 'staff');
CREATE TYPE task_status AS ENUM ('todo', 'in_progress', 'review', 'done');
CREATE TYPE task_priority AS ENUM ('low', 'medium', 'high', 'urgent');
CREATE TYPE project_status AS ENUM ('planning', 'active', 'completed', 'cancelled');
CREATE TYPE performance_rating AS ENUM ('poor', 'needs_improvement', 'meets_expectations', 'exceeds', 'outstanding');
CREATE TYPE responsibility_type AS ENUM ('pic', 'coordinator', 'backup_pic', 'member');

-- ============================================================================
-- CORE TABLES
-- ============================================================================

-- ============================================================================
-- USER PROFILE TABLE (Accounts)
-- ============================================================================
CREATE TABLE accounts (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID, -- REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE, (auth.users will be added later)
    full_name VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    avatar_url TEXT,
    job_title VARCHAR(100),
    department VARCHAR(100),
    employee_id VARCHAR(50),
    hire_date DATE,
    date_of_birth DATE,
    address TEXT,
    emergency_contact JSONB DEFAULT '{}',
    preferences JSONB DEFAULT '{"notifications": true, "language": "id", "theme": "light"}',
    is_active BOOLEAN DEFAULT true,
    last_login TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Perusahaan
CREATE TABLE companies (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    address TEXT,
    phone VARCHAR(20),
    email VARCHAR(255),
    settings JSONB DEFAULT '{"taskPrefix": "TSK", "timeTracking": true}',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Divisi/Bagian
CREATE TABLE divisions (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    company_id UUID REFERENCES companies(id) ON DELETE CASCADE NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    manager_id UUID, -- REFERENCES auth.users(id) ON DELETE SET NULL, (auth.users will be added later)
    color VARCHAR(7),
    budget DECIMAL(15,2),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Proyek/Event/Kegiatan
CREATE TABLE projects (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    division_id UUID REFERENCES divisions(id) ON DELETE CASCADE NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    type VARCHAR(100) NOT NULL DEFAULT 'project',
    status project_status DEFAULT 'planning',
    priority task_priority DEFAULT 'medium',
    start_date TIMESTAMPTZ,
    end_date TIMESTAMPTZ,
    budget DECIMAL(15,2),
    actual_cost DECIMAL(15,2),
    progress INTEGER DEFAULT 0,
    owner_id UUID, -- REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL, (auth.users will be added later)
    pic_id UUID, -- REFERENCES auth.users(id) ON DELETE SET NULL, (auth.users will be added later)
    coordinator_id UUID, -- REFERENCES auth.users(id) ON DELETE SET NULL, (auth.users will be added later)
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT progress_range CHECK (progress >= 0 AND progress <= 100)
);

-- Tasks dengan fitur delegasi
CREATE TABLE tasks (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE NOT NULL,
    title VARCHAR(500) NOT NULL,
    description TEXT,
    status task_status DEFAULT 'todo',
    priority task_priority DEFAULT 'medium',
    due_date TIMESTAMPTZ,
    assignee_id UUID, -- REFERENCES auth.users(id) ON DELETE SET NULL, (auth.users will be added later)
    creator_id UUID, -- REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL, (auth.users will be added later)

    -- Delegation fields
    delegated_by UUID, -- REFERENCES auth.users(id) ON DELETE SET NULL, (auth.users will be added later)
    delegated_at TIMESTAMPTZ,
    is_delegated BOOLEAN DEFAULT false,
    original_assignee_id UUID, -- REFERENCES auth.users(id) ON DELETE SET NULL, (auth.users will be added later)
    delegation_notes TEXT,
    delegation_chain JSONB DEFAULT '[]',

    -- Task details
    estimated_hours DECIMAL(5,2),
    actual_hours DECIMAL(5,2) DEFAULT 0,
    position INTEGER DEFAULT 0,
    labels TEXT[] DEFAULT '{}',
    attachments TEXT[] DEFAULT '{}',
    depends_on UUID[] DEFAULT '{}',
    is_blocked BOOLEAN DEFAULT false,
    completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Karyawan & Performance Tracking
CREATE TABLE employee_performance (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID, -- REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL, (auth.users will be added later)
    division_id UUID REFERENCES divisions(id) ON DELETE CASCADE,
    review_period DATE NOT NULL,
    tasks_completed INTEGER DEFAULT 0,
    tasks_assigned INTEGER DEFAULT 0,
    on_time_completion_rate DECIMAL(5,2) DEFAULT 0,
    quality_rating performance_rating,
    productivity_rating performance_rating,
    teamwork_rating performance_rating,
    overall_rating performance_rating,
    notes TEXT,
    reviewer_id UUID, -- REFERENCES auth.users(id) ON DELETE SET NULL, (auth.users will be added later)
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Time Tracking
CREATE TABLE time_entries (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID, -- REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL, (auth.users will be added later)
    task_id UUID REFERENCES tasks(id) ON DELETE CASCADE,
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    start_time TIMESTAMPTZ NOT NULL,
    end_time TIMESTAMPTZ,
    duration_minutes INTEGER,
    description TEXT,
    billable BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Comments & Updates
CREATE TABLE task_comments (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    task_id UUID REFERENCES tasks(id) ON DELETE CASCADE NOT NULL,
    user_id UUID, -- REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL, (auth.users will be added later)
    content TEXT NOT NULL,
    type VARCHAR(50) DEFAULT 'comment',
    attachments TEXT[] DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================================
-- DELEGATION & RESPONSIBILITY TABLES
-- ============================================================================

-- PIC dan tanggung jawab project
CREATE TABLE project_responsibilities (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE NOT NULL,
    user_id UUID, -- REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL, (auth.users will be added later)
    responsibility_type responsibility_type NOT NULL,
    assigned_by UUID, -- REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL, (auth.users will be added later)
    assigned_at TIMESTAMPTZ DEFAULT NOW(),
    notes TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Delegation history (audit trail)
CREATE TABLE delegation_history (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    task_id UUID REFERENCES tasks(id) ON DELETE CASCADE NOT NULL,
    from_user_id UUID, -- REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL, (auth.users will be added later)
    to_user_id UUID, -- REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL, (auth.users will be added later)
    delegated_by UUID, -- REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL, (auth.users will be added later)
    reason TEXT,
    notes TEXT,
    delegated_at TIMESTAMPTZ DEFAULT NOW(),
    status task_status DEFAULT 'todo',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================================
-- RELATIONSHIP TABLES
-- ============================================================================

-- User-Company Relationship (Many-to-Many)
CREATE TABLE company_users (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    company_id UUID REFERENCES companies(id) ON DELETE CASCADE NOT NULL,
    user_id UUID, -- REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL, (auth.users will be added later)
    role user_role NOT NULL,
    division_id UUID REFERENCES divisions(id) ON DELETE SET NULL,
    position VARCHAR(100),
    join_date DATE DEFAULT NOW(),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(company_id, user_id)
);

-- Project Members
CREATE TABLE project_members (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE NOT NULL,
    user_id UUID, -- REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL, (auth.users will be added later)
    role user_role DEFAULT 'staff',
    assigned_date TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(project_id, user_id)
);

-- ============================================================================
-- INDEXES FOR PERFORMANCE
-- ============================================================================
CREATE INDEX idx_tasks_project_id ON tasks(project_id);
CREATE INDEX idx_tasks_assignee_id ON tasks(assignee_id);
CREATE INDEX idx_tasks_status ON tasks(status);
CREATE INDEX idx_tasks_delegated ON tasks(is_delegated);
CREATE INDEX idx_projects_division_id ON projects(division_id);
CREATE INDEX idx_projects_status ON projects(status);
CREATE INDEX idx_employee_performance_user_id ON employee_performance(user_id);
CREATE INDEX idx_employee_performance_period ON employee_performance(review_period);
CREATE INDEX idx_time_entries_user_id ON time_entries(user_id);
CREATE INDEX idx_time_entries_task_id ON time_entries(task_id);
CREATE INDEX idx_company_users_company_id ON company_users(company_id);
CREATE INDEX idx_company_users_user_id ON company_users(user_id);
CREATE INDEX idx_project_responsibilities_project ON project_responsibilities(project_id);
CREATE INDEX idx_delegation_history_task ON delegation_history(task_id);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) - Enable if needed
-- ============================================================================
-- Note: Enable these after tables are created and policies are defined

-- ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE divisions ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE company_users ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE project_members ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE employee_performance ENABLE ROW LEVEL SECURITY;

-- ============================================================================
-- SAMPLE DATA (Optional)
-- ============================================================================
-- Uncomment and modify these if you want sample data

/*
-- Sample company
INSERT INTO companies (name, description) VALUES
('PT. Contoh Maju', 'Perusahaan teknologi inovatif');

-- Sample division
INSERT INTO divisions (company_id, name, description) VALUES
((SELECT id FROM companies LIMIT 1), 'IT Department', 'Divisi Teknologi Informasi');

-- Sample project
INSERT INTO projects (division_id, name, type, owner_id) VALUES
((SELECT id FROM divisions LIMIT 1), 'Website Redesign', 'project', 'your-user-id-here');
*/