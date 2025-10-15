import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../core/components/admin/Sidebar'
import AdminNavbar from '../core/components/admin/AdminNavbar';

const AdminLayout = () => {
    const [activePage, setActivePage] = useState('dashboard');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
      };
  return (
    <div className="min-h-screen bg-gray-50">
    {/* Sidebar */}
    <div className={`md:block`}>
      <Sidebar activePage={activePage} setActivePage={setActivePage} isSidebarOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
    </div>
    
    {/* Mobile sidebar overlay is now handled in Sidebar */}
    
    {/* Main content */}
    <div className="md:ml-64">
      <AdminNavbar toggleSidebar={toggleSidebar} isSidebarOpen={isSidebarOpen} />
      
      <main className="p-6 pt-24">
        {/* {(isCreatingBlog || isEditingBlog) && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
            <div className="max-w-4xl w-full animate-fade-in">
              <BlogForm 
                blog={isEditingBlog && selectedBlog ? selectedBlog : undefined}
                onSubmit={handleSubmitBlog}
                onCancel={handleCancelBlogForm}
              />
            </div>
          </div>
        )}
        
        {isConfirmingDelete && selectedBlog && (
          <DeleteConfirmation 
            title={selectedBlog.title}
            onConfirm={handleDeleteBlog}
            onCancel={handleCancelDelete}
          />
        )}
        
        {isViewingBlog && selectedBlog ? (
          <BlogDetail blog={selectedBlog} onBack={handleBackToBlogs} />
        ) : (
          <>
            {activePage === 'dashboard' && (
              <Dashboard onCreateBlog={handleCreateBlog} />
            )}
            
            {activePage === 'blogs' && (
              <Blogs 
                blogs={blogs}
                onCreateBlog={handleCreateBlog}
                onEditBlog={handleEditBlog}
                onDeleteBlog={handleDeleteConfirmation}
                onViewBlog={handleViewBlog}
              />
            )}
            
            {activePage === 'users' && <Users />}
            
            {activePage === 'settings' && <Settings />}
          </>
        )} */}

        <Outlet />
      </main>
    </div>
  </div>
  )
}

export default AdminLayout
