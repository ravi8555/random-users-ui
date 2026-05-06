import React from 'react';
import { RefreshCw, Users as UsersIcon } from 'lucide-react';
import { UserCard, UserDetailModal, Pagination, LoadingSkeleton } from './components';
import { useUsers } from './hooks/useUsers';

function App() {
  const {
    users,
    loading,
    error,
    currentPage,
    totalPages,
    totalUsers,
    selectedUser,
    setSelectedUser,
    goToPage,
    refreshCurrentPage,
  } = useUsers();

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-8 text-center max-w-md shadow-xl">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Failed to Load Users</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button 
            onClick={refreshCurrentPage} 
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-xl transition"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center p-3 bg-indigo-100 rounded-2xl mb-4">
            <UsersIcon size={32} className="text-indigo-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">User Directory</h1>
          <p className="text-gray-600">Discover random users from around the world</p>
          {!loading && totalUsers > 0 && (
            <p className="text-sm text-indigo-600 mt-2">
              Showing {users.length} of {totalUsers} users • Page {currentPage} of {totalPages}
            </p>
          )}
        </div>

        {/* Users Grid */}
        {loading ? (
          <LoadingSkeleton count={12} />
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {users.map((user) => (
                <UserCard 
                  key={user.login?.uuid || user.id} 
                  user={user} 
                  onClick={setSelectedUser} 
                />
              ))}
            </div>
            
            {/* Pagination */}
            {users.length > 0 && (
              <Pagination 
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={goToPage}
              />
            )}
            
            {/* Refresh Button */}
            <div className="text-center text-sm text-gray-500 mt-6">
              <button
                onClick={refreshCurrentPage}
                className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 transition px-4 py-2 rounded-lg hover:bg-indigo-50"
              >
                <RefreshCw size={14} /> Refresh current page
              </button>
            </div>
          </>
        )}
      </div>

      {/* Modal */}
      {selectedUser && (
        <UserDetailModal 
          user={selectedUser} 
          onClose={() => setSelectedUser(null)} 
        />
      )}
    </div>
  );
}

export default App;