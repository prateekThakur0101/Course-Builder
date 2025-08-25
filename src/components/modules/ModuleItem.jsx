import { useState } from 'react';
import { IoLink, IoDocument, IoTrash, IoPencil, IoEllipsisVertical } from 'react-icons/io5';
import { useCourseContext } from '../../context/CourseContext';

const ModuleItem = ({ item, dragHandleProps = {} }) => {
  const { handleDeleteItem, handleEditItem } = useCourseContext();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const handleDelete = () => {
    if (confirm('Delete this resource?')) {
      handleDeleteItem(item.id);
    }
    setIsMenuOpen(false);
  };
  
  const handleEdit = () => {
    handleEditItem(item);
    setIsMenuOpen(false);
  };

  const Icon = item.type === 'link' ? IoLink : IoDocument;

  return (
    <div className="flex items-center p-3 bg-white rounded-lg border border-gray-200 hover:bg-gray-50 group min-w-0">
      {/* drag handle */}
      <div {...dragHandleProps} className="cursor-grab text-gray-400 hover:text-gray-600 mr-3 flex-shrink-0">
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path d="M3 4h14a1 1 0 010 2H3a1 1 0 010-2zM3 9h14a1 1 0 010 2H3a1 1 0 010-2zM3 14h14a1 1 0 010 2H3a1 1 0 010-2z"/>
        </svg>
      </div>
      
      {/* icon */}
      <Icon className="w-5 h-5 text-gray-400 flex-shrink-0 mr-3" />
      
      {/* content */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 mb-1" style={{ 
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap'
        }}>
          {item.title}
        </p>
        
        {/* url link */}
        {item.type === 'link' && item.url && (
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-blue-600 hover:underline block"
            onClick={(e) => e.stopPropagation()}
            title={item.url}
            style={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              maxWidth: '100%',
              display: 'block'
            }}
          >
            {item.url}
          </a>
        )}
        
        {/* file name */}
        {item.type === 'file' && item.fileName && (
          <p 
            className="text-xs text-gray-500" 
            title={item.fileName}
            style={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              maxWidth: '100%'
            }}
          >
            {item.fileName}
          </p>
        )}
      </div>
      
      {/* menu button */}
      <div className="relative ml-2 flex-shrink-0">
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsMenuOpen(!isMenuOpen);
          }}
          className="p-1 rounded hover:bg-gray-100 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <IoEllipsisVertical className="w-4 h-4 text-gray-500" />
        </button>
        
        {isMenuOpen && (
          <>
            {/* backdrop to close menu when clicking outside */}
            <div 
              className="fixed inset-0 z-10" 
              onClick={() => setIsMenuOpen(false)}
            />
            <div className="absolute right-0 top-full mt-1 w-32 bg-white rounded-lg shadow-lg border py-1 z-20">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  handleEdit();
                }} 
                className="w-full px-3 py-2 text-left flex items-center gap-2 hover:bg-gray-50 text-sm"
              >
                <IoPencil className="w-3 h-3" />
                Edit
              </button>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete();
                }} 
                className="w-full px-3 py-2 text-left flex items-center gap-2 hover:bg-gray-50 text-red-600 text-sm"
              >
                <IoTrash className="w-3 h-3" />
                Delete
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ModuleItem;
