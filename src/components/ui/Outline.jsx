import { useEffect, useState } from 'react';
import { IoChevronDown, IoChevronForward } from 'react-icons/io5';
import { useCourseContext } from '../../context/CourseContext';
const Outline = () => {
  const { modules, items, activeModuleId, handleModuleClick } = useCourseContext();
  const [expandedModules, setExpandedModules] = useState(new Set());

  useEffect(() => {
    const modulesWithItems = new Set();
    modules.forEach(module => {
      const moduleItems = items.filter(item => item.moduleId === module.id);
      if (moduleItems.length > 0) {
        modulesWithItems.add(module.id);
      }
    });
    setExpandedModules(modulesWithItems);
  }, [modules, items]);

  const toggleModuleExpansion = (moduleId, e) => {
    e.stopPropagation();
    const newExpanded = new Set(expandedModules);
    if (newExpanded.has(moduleId)) {
      newExpanded.delete(moduleId);
    } else {
      newExpanded.add(moduleId);
    }
    setExpandedModules(newExpanded);
  };

  const handleModuleClickLocal = (moduleId) => {
    handleModuleClick(moduleId);
  };

  if (modules.length === 0) {
    return (
      <div className="w-64 p-4 bg-white border-r border-gray-200 h-full">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Course Outline</h3>
        <p className="text-sm text-gray-500">No modules created yet</p>
      </div>
    );
  }

  return (
    <div className="w-64 p-4 bg-white border-r border-gray-200 h-full overflow-y-auto">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Course Outline</h3>
      <div className="space-y-2">
        {modules.map((module) => {
          const moduleItems = items.filter(item => item.moduleId === module.id);
          const isExpanded = expandedModules.has(module.id);
          const isActive = activeModuleId === module.id;
          
          return (
            <div key={module.id} className="outline-module">
              <div 
                className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors ${ 
                  isActive 
                    ? 'bg-blue-100 text-blue-800' 
                    : 'hover:bg-gray-100 text-gray-700'
                }`}
                onClick={() => handleModuleClickLocal(module.id)}
              >
                {moduleItems.length > 0 && (
                  <button
                    onClick={(e) => toggleModuleExpansion(module.id, e)}
                    className="p-1 hover:bg-gray-200 rounded transition-colors"
                  >
                    {isExpanded ? (
                      <IoChevronDown className="w-3 h-3" />
                    ) : (
                      <IoChevronForward className="w-3 h-3" />
                    )}
                  </button>
                )}
                <span className="text-sm font-medium truncate flex-1">
                  {module.name}
                </span>
                <span className="text-xs text-gray-500">
                  {moduleItems.length}
                </span>
              </div>
              
              {isExpanded && moduleItems.length > 0 && (
                <div className="ml-6 mt-1 space-y-1">
                  {moduleItems.map((item) => (
                    <div 
                      key={item.id}
                      className="flex items-center gap-2 p-1 rounded text-xs text-gray-600 hover:bg-gray-50"
                    >
                      <span className="w-2 h-2 bg-gray-300 rounded-full flex-shrink-0"></span>
                      <span className="truncate">{item.title}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Outline;