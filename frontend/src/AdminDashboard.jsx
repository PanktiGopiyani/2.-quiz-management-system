
import {
  LayoutDashboard,
  BookOpen,
  FilePlus,
  Users,
  LogOut,
  GraduationCap,
  PlusCircle,
  ListChecks
} from "lucide-react";
import "./AdminDashboard.css";

function AdminDashboard({ user, onLogout, onManageQuizzes, onCreateQuiz, onManageQuestions }) {
  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <GraduationCap size={27} />
          Quiz<span>Master</span>
        </div>

        <p className="admin-menu-label">ADMIN MENU</p>

        <div className="admin-nav-item active">
          <LayoutDashboard size={19} />
          Dashboard
        </div>

        <button className="admin-nav-item" onClick={onManageQuizzes}>
          <BookOpen size={19} />
          Manage Quizzes
        </button>

        <button className="admin-nav-item" onClick={onManageQuestions}>
          <ListChecks size={19} />
          Manage Questions
        </button>

        <button className="admin-nav-item" onClick={onCreateQuiz}>
          <FilePlus size={19} />
          Create Quiz
        </button>

        <div className="admin-bottom">
          <div className="admin-profile">
            <div className="admin-avatar">
              {(user?.name || "A").charAt(0).toUpperCase()}
            </div>
            <div>
              <strong>{user?.name || "Administrator"}</strong>
              <span>Administrator</span>
            </div>
          </div>

          <button className="admin-logout" onClick={onLogout}>
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <div>
            <span>MANAGEMENT CENTER</span>
            <h1>Admin Dashboard</h1>
          </div>
          <div className="admin-header-badge">
            <Users size={18} /> Admin Account
          </div>
        </header>

        <section className="admin-welcome">
          <div>
            <span>WELCOME BACK, ADMINISTRATOR</span>
            <h2>Manage your QuizMaster platform.</h2>
            <p>Create quizzes, organize questions and manage learning content.</p>
          </div>
          <div className="admin-welcome-icon">⚙️</div>
        </section>

        <h2 className="admin-section-title">Quick Actions</h2>

        <section className="admin-action-grid">
          <button className="admin-action-card" onClick={onCreateQuiz}>
            <div className="admin-action-icon purple">
              <PlusCircle size={25} />
            </div>
            <h3>Create New Quiz</h3>
            <p>Add a new quiz to the platform.</p>
            <span>Get started →</span>
          </button>

          <button className="admin-action-card" onClick={onManageQuizzes}>
            <div className="admin-action-icon blue">
              <BookOpen size={25} />
            </div>
            <h3>Manage Quizzes</h3>
            <p>View, edit and delete existing quizzes.</p>
            <span>Manage now →</span>
          </button>

          <button className="admin-action-card" onClick={onManageQuestions}>
            <div className="admin-action-icon green">
              <ListChecks size={25} />
            </div>
            <h3>Manage Questions</h3>
            <p>Add and organize quiz questions.</p>
            <span>Manage now →</span>
          </button>
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;
