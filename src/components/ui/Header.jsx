import { useState, useRef, useEffect } from 'react';
import { IoAdd, IoSearch, IoDocumentText, IoLink, IoCloudUpload } from 'react-icons/io5';
import { useCourseContext } from '../../context/CourseContext';
const Header = () => {
  const { searchQuery, setSearchQuery, handleAddClick } = useCourseContext();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  //closing the dropdown when clicking outside the box:-
  useEffect(() => {
    const handleClickOutside = event => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownRef]);

  const handleAddButtonClick = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleCreateModule = () => {
    handleAddClick('module');
    setIsDropdownOpen(false);
  };

  const handleAddLink = () => {
    handleAddClick('link');
    setIsDropdownOpen(false);
  };

  const handleUpload = () => {
    handleAddClick('upload');
    setIsDropdownOpen(false);
  };

  return (
    <div className="flex justify-between items-center py-4 border-b border-gray-200 mb-8">
      <h1 className="text-2xl font-semibold text-gray-900">Course builder</h1>
      <div className="flex items-center gap-4">
        <div className="relative">
          <IoSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input 
            type="text" 
            placeholder="Search..." 
            value={searchQuery || ''}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-60 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
          />
        </div>
        <div className="relative" ref={dropdownRef}>
          <button 
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm"
            onClick={handleAddButtonClick}
          >
            <IoAdd className="w-4 h-4" />
            Add
          </button>
          {isDropdownOpen && (
            <div className="absolute top-full right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
              <button className="flex items-center gap-3 px-4 py-3 w-full text-left hover:bg-gray-50 transition-colors" onClick={handleCreateModule}>
                <IoDocumentText className="w-5 h-5 text-gray-500" />
                <span className="text-sm text-gray-700">Create module</span>
              </button>
              <button className="flex items-center gap-3 px-4 py-3 w-full text-left hover:bg-gray-50 transition-colors" onClick={handleAddLink}>
                <IoLink className="w-5 h-5 text-gray-500" />
                <span className="text-sm text-gray-700">Add a link</span>
              </button>
              <button className="flex items-center gap-3 px-4 py-3 w-full text-left hover:bg-gray-50 transition-colors" onClick={handleUpload}>
                <IoCloudUpload className="w-5 h-5 text-gray-500" />
                <span className="text-sm text-gray-700">Upload</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Header;
