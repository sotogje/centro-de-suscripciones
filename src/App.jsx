import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { SubscriptionList } from './components/SubscriptionList';
import { SubscriptionForm } from './components/SubscriptionForm';
import { ConfirmationModal } from './components/ConfirmationModal';
import { storage } from './lib/storage';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [subscriptions, setSubscriptions] = useState([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingSub, setEditingSub] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  // Load data on mount
  useEffect(() => {
    const data = storage.getAll();
    if (data.length === 0) {
      setSubscriptions([]);
    } else {
      setSubscriptions(data);
    }
  }, []);

  const handleCreate = (data) => {
    const newSub = storage.add(data);
    setSubscriptions(prev => [...prev, newSub]);
  };

  const handleUpdate = (data) => {
    const updated = storage.update(editingSub.id, data);
    setSubscriptions(prev => prev.map(sub => sub.id === editingSub.id ? updated : sub));
    setEditingSub(null);
  };

  const confirmDelete = (id) => {
    setDeletingId(id);
  };

  const handleDelete = () => {
    if (deletingId) {
      storage.delete(deletingId);
      setSubscriptions(prev => prev.filter(sub => sub.id !== deletingId));
      setDeletingId(null);
    }
  };

  const openForm = (sub = null) => {
    setEditingSub(sub);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setEditingSub(null);
    setIsFormOpen(false);
  };

  return (
    <Layout
      currentView={currentView}
      onViewChange={setCurrentView}
      onAddClick={() => openForm(null)}
    >
      {currentView === 'dashboard' && (
        <Dashboard subscriptions={subscriptions} onAdd={() => openForm(null)} />
      )}

      {currentView === 'subscriptions' && (
        <SubscriptionList
          subscriptions={subscriptions}
          onEdit={openForm}
          onDelete={confirmDelete}
        />
      )}

      <SubscriptionForm
        isOpen={isFormOpen}
        onClose={closeForm}
        onSave={editingSub ? handleUpdate : handleCreate}
        initialData={editingSub}
      />

      <ConfirmationModal
        isOpen={!!deletingId}
        onClose={() => setDeletingId(null)}
        onConfirm={handleDelete}
        title="Delete Subscription?"
        message="This action cannot be undone."
      />
    </Layout>
  );
}

export default App;
