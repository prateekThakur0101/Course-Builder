import { useState, useEffect } from 'react';
import { IoClose } from 'react-icons/io5';
import { useCourseContext } from '../../context/CourseContext';

const ModuleModal = () => {
  const { isModuleModalOpen, currentModule, handleCloseModuleModal, handleSaveModule } = useCourseContext();
  const [moduleName, setModuleName] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if(isModuleModalOpen) {
      setModuleName(currentModule ? currentModule.name : '');
      setError('');
    }
  },[isModuleModalOpen, currentModule]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = moduleName.trim();
    
    //validation:-
    if (!trimmedName){
      setError('Module name is required');
      return;
    }
    if(trimmedName.length < 2){
      setError('Module name must be at least 2 characters long');
      return;
    }
    if(trimmedName.length > 100){
      setError('Module name must be less than 100 characters');
      return;
    }
    handleSaveModule({
      id: currentModule ? currentModule.id : Date.now().toString(),
      name: trimmedName,
    });
    setModuleName('');
    setError('');
  };
  const handleClose = () => {
    setError('');
    handleCloseModuleModal();
  };
  if (!isModuleModalOpen) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-md">
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            {currentModule ? 'Edit module' : 'Create new module'}
          </h2>
          <button 
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={handleClose}
          >
            <IoClose className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="p-6">
            <div className="space-y-4">
              <div>
                <label htmlFor="module-name" className="block text-sm font-medium text-gray-700 mb-2">
                  Module name
                </label>
                <input
                  id="module-name"
                  type="text"
                  value={moduleName}
                  onChange={e => {
                    setModuleName(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Introduction to Trigonometry"
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    error ? 'border-red-500' : 'border-gray-300'
                  }`}
                  autoFocus
                />{error && (
                  <p className="mt-1 text-sm text-red-600">{error}</p>
                )}
              </div>
            </div>
          </div>     
          <div className="flex justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50 rounded-b-lg">
            <button 
              type="button" 
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              onClick={handleClose}
            >Cancel</button>
            <button 
              type="submit" 
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={!moduleName.trim()}
            >{currentModule ? 'Save changes' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ModuleModal;
