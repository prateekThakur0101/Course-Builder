import { useState, useEffect } from 'react';
import { IoClose, IoCloudUpload } from 'react-icons/io5';
import { useCourseContext } from '../../context/CourseContext';

const UploadModal = () => {
  const { isUploadModalOpen, currentModuleId, currentEditItem, handleCloseUploadModal, handleSaveUpload } = useCourseContext();
  const [fileTitle, setFileTitle] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [isDragOver, setIsDragOver] = useState(false);

  useEffect(() => {
    if (isUploadModalOpen) {
      if (currentEditItem) {
        setFileTitle(currentEditItem.title);
        //for edit mode,don't need to re-upload the file:-
        setSelectedFile({ name: currentEditItem.fileName, size: currentEditItem.fileSize });
      } else {
        setFileTitle('');
        setSelectedFile(null);
      }
      setErrors({});
    }
  }, [isUploadModalOpen, currentEditItem]);

  const validateForm = () => {
    const newErrors = {};
    
    const trimmedTitle = fileTitle.trim();
    
    if (!trimmedTitle) {
      newErrors.title = 'File title is required';
    } else if (trimmedTitle.length < 2) {
      newErrors.title = 'File title must be at least 2 characters long';
    } else if (trimmedTitle.length > 100) {
      newErrors.title = 'File title must be less than 100 characters';
    }
    
    if (!currentEditItem && !selectedFile) {
      newErrors.file = 'Please select a file to upload';
    }
    
    //checking the file size:-
    if (selectedFile && selectedFile.size > 10 * 1024 * 1024) {
      newErrors.file = 'File size must be less than 10MB';
    }
    
    return newErrors;
  };

  const handleFileChange = e => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      if (errors.file) {
        setErrors(prev => ({ ...prev, file: '' }));
      }
    }
  };

  const handleDrop = e => {
    e.preventDefault();
    setIsDragOver(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedFile(e.dataTransfer.files[0]);
      if (errors.file) {
        setErrors(prev => ({ ...prev, file: '' }));
      }
    }
  };

  const handleDragOver = e => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = e => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleSubmit = e => {
    e.preventDefault();
    
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const fileData = {
      id: currentEditItem ? currentEditItem.id : Date.now().toString(),
      moduleId: currentModuleId || (currentEditItem ? currentEditItem.moduleId : null),
      type: 'file',
      title: fileTitle.trim(),
      fileName: selectedFile.name,
      fileSize: selectedFile.size,
      fileType: selectedFile.type || 'application/octet-stream',
    };
    
    handleSaveUpload(fileData);
    setFileTitle('');
    setSelectedFile(null);
    setErrors({});
  };

  const handleClose = () => {
    setErrors({});
    handleCloseUploadModal();
  };

  const handleInputChange = (value) => {
    setFileTitle(value);
    
    //clearing error when user starts typing:-
    if (errors.title) {
      setErrors(prev => ({ ...prev, title: '' }));
    }
  };

  if (!isUploadModalOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-md">
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            {currentEditItem ? 'Edit file' : 'Upload file'}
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
                <label htmlFor="file-title" className="block text-sm font-medium text-gray-700 mb-2">
                  File title
                </label>
                <input
                  id="file-title"
                  type="text"
                  value={fileTitle}
                  onChange={e => handleInputChange(e.target.value)}
                  placeholder="File title"
                  className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.title ? 'border-red-500' : 'border-gray-300'
                  }`}
                  autoFocus
                />
                {errors.title && (
                  <p className="mt-1 text-sm text-red-600">{errors.title}</p>
                )}
              </div>
              
              {!currentEditItem && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select file
                  </label>
                  <div
                    className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
                      isDragOver 
                        ? 'border-blue-400 bg-blue-50' 
                        : errors.file 
                        ? 'border-red-300 bg-red-50' 
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                  >
                    <IoCloudUpload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-sm text-gray-600 mb-2">
                      Drag and drop a file here, or click to select
                    </p>
                    <input
                      id="file-upload"
                      type="file"
                      onChange={handleFileChange}
                      className="hidden"
                      accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png,.gif"
                    />
                    <button
                      type="button"
                      onClick={() => document.getElementById('file-upload').click()}
                      className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                    >
                      Choose file
                    </button>
                  </div>
                  {errors.file && (
                    <p className="mt-1 text-sm text-red-600">{errors.file}</p>
                  )}
                </div>
              )}
              
              {selectedFile && (
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {selectedFile.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {Math.round(selectedFile.size / 1024)} KB
                      </p>
                    </div>
                    {!currentEditItem && (
                      <button
                        type="button"
                        onClick={() => setSelectedFile(null)}
                        className="ml-2 text-red-600 hover:text-red-700 text-sm"
                      > Remove </button>
                    )}
                  </div>
                </div>
              )}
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
              disabled={!fileTitle.trim() || (!currentEditItem && !selectedFile)}
            >{currentEditItem ? 'Save changes' : 'Upload'}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UploadModal;
