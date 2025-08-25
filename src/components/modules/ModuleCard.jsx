import { useState } from 'react';
import { IoChevronDown, IoChevronForward, IoEllipsisVertical, IoPencil, IoTrash, IoReorderThree } from 'react-icons/io5';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useCourseContext } from '../../context/CourseContext';
import SortableModuleItem from './SortableModuleItem';

const ModuleCard = ({ module, dragHandleProps = {} }) => {
  const { items, handleEditModule, handleDeleteModule } = useCourseContext();
  const [isOptionsOpen, setIsOptionsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const moduleItems = items.filter(item => item.moduleId === module.id);

  const toggleOptions = e => {
    e.stopPropagation();
    setIsOptionsOpen(!isOptionsOpen);
  };
  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };
  const handleEdit = () => {
    handleEditModule(module);
    setIsOptionsOpen(false);
  };
  const handleDelete = () => {
    handleDeleteModule(module.id);
    setIsOptionsOpen(false);
  };
  
  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
      <div 
        className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50 transition-colors border-b border-gray-100"
        onClick={toggleExpanded}
      >
        <div className="flex items-center gap-3">
          {/* Drag handle feaature */}
          <div 
            className="text-gray-400 hover:text-gray-600 cursor-grab active:cursor-grabbing p-1 rounded"
            {...dragHandleProps}
          >
            <IoReorderThree className="w-5 h-5" />
          </div>
          <div className="text-gray-500">
            {isExpanded ? (
              <IoChevronDown className="w-5 h-5" />
            ) : (
              <IoChevronForward className="w-5 h-5" />
            )}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{module.name}</h3>
            <p className="text-sm text-gray-500">
              {moduleItems.length === 0
                ? 'Add items to this module'
                : `${moduleItems.length} item${moduleItems.length !== 1 ? 's' : ''}`}
            </p>
          </div>
        </div>
        
        <div className="relative">
          <button 
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={toggleOptions}
          >
            <IoEllipsisVertical className="w-5 h-5 text-gray-500" />
          </button>
          
          {isOptionsOpen && (
            <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50 ">
              <button 
                className="flex items-center gap-3 px-4 py-2 w-full text-left hover:bg-gray-50 transition-colors"
                onClick={handleEdit}
              >
                <IoPencil className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-700">Edit module name</span>
              </button>
              <button 
                className="flex items-center gap-3 px-4 py-2 w-full text-left hover:bg-red-50 transition-colors text-red-700"
                onClick={handleDelete}
              >
                <IoTrash className="w-4 h-4 text-red-500" />
                <span className="text-sm">Delete</span>
              </button>
            </div>
          )}
        </div>
      </div>
      
      {isExpanded && (
        <div className="p-6 bg-gray-50 border-t border-gray-100">
          {moduleItems.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 mb-4">
                No content added to this module yet.
              </p>
              <p className="text-sm text-gray-400">
                Use the "Add" button in the header to create resources, then drag them here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <SortableContext 
                items={moduleItems.map(item => item.id)}
                strategy={verticalListSortingStrategy}
              >
                <div className="space-y-3">
                  {moduleItems.map(item => (
                    <SortableModuleItem
                      key={item.id}
                      item={item}
                    />
                  ))}
                </div>
              </SortableContext>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ModuleCard;
