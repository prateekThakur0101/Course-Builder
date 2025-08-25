import { useState, useEffect } from 'react';
import { IoClose } from 'react-icons/io5';
import { useCourseContext } from '../../context/CourseContext';

const LinkModal = () => {
  const { isLinkModalOpen, currentModuleId, currentEditItem, handleCloseLinkModal, handleSaveLink } = useCourseContext();
  const [linkTitle, setLinkTitle] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if(isLinkModalOpen) {
      if(currentEditItem) {
        setLinkTitle(currentEditItem.title);
        setLinkUrl(currentEditItem.url);
      }else{
        setLinkTitle('');
        setLinkUrl('');
      }
      setErrors({});
    }
  },[isLinkModalOpen, currentEditItem]);

  const validateForm = () => {
    const newErrors = {};
    const trimmedTitle = linkTitle.trim();
    const trimmedUrl = linkUrl.trim();
    
    if(!trimmedTitle) {
      newErrors.title = 'Link title is required';
    }else if(trimmedTitle.length < 2) {
      newErrors.title = 'Link title must be at least 2 characters long';
    }else if(trimmedTitle.length > 100) {
      newErrors.title = 'Link title must be less than 100 characters';
    }
    
    if(!trimmedUrl) {
      newErrors.url = 'URL is required';
    }else{
      // validation simple :-
      try{
        new URL(trimmedUrl);
      } catch{
        newErrors.url = 'Please enter a valid URL (e.g., https://example.com)';
      }
    }
    return newErrors;
  };
  const handleSubmit = e => {
    e.preventDefault();

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const linkData = {
      id: currentEditItem ? currentEditItem.id : Date.now().toString(),
      moduleId: currentModuleId || (currentEditItem ? currentEditItem.moduleId : null),
      type: 'link',
      title: linkTitle.trim(),
      url: linkUrl.trim(),
    };
    
    handleSaveLink(linkData);
    setLinkTitle('');
    setLinkUrl('');
    setErrors({});
  };

  const handleClose = () => {
    setErrors({});
    handleCloseLinkModal();
  };

  const handleInputChange = (field, value) => {
    if (field === 'title') setLinkTitle(value);
    if (field === 'url') setLinkUrl(value);
    
    // Clearing the error when user starts typing:-
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  if (!isLinkModalOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-md">
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            {currentEditItem ? 'Edit link' : 'Add a link'}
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
                <label htmlFor="link-title" className="block text-sm font-medium text-gray-700 mb-2"> Link title</label>
                <input
                  id="link-title"
                  type="text"
                  value={linkTitle}
                  onChange={e => handleInputChange('title', e.target.value)}
                  placeholder="Link title"
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.title ? 'border-red-500' : 'border-gray-300'
                  }`}
                  autoFocus
                />{errors.title && (
                  <p className="mt-1 text-sm text-red-600">{errors.title}</p>
                )}
              </div>
              
              <div>
                <label htmlFor="link-url" className="block text-sm font-medium text-gray-700 mb-2"> URL</label>
                <input
                  id="link-url"
                  type="url"
                  value={linkUrl}
                  onChange={e => handleInputChange('url', e.target.value)}
                  placeholder="https://example.com"
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.url ? 'border-red-500' : 'border-gray-300'
                  }`}
                />{errors.url && (
                  <p className="mt-1 text-sm text-red-600">{errors.url}</p>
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
              disabled={!linkTitle.trim() || !linkUrl.trim()}
            >{currentEditItem ? 'Save changes' : 'Add link'}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LinkModal;
