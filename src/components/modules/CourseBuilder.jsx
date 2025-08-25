import {DndContext, DragOverlay, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import {SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useCourseContext } from '../../context/CourseContext';
import EmptyState from '../ui/EmptyState';
import Header from '../ui/Header';
import Outline from '../ui/Outline';

import LinkModal from './LinkModal';
import ModuleModal from './ModuleModal';
import UploadModal from './UploadModal';
import SortableModuleCard from './SortableModuleCard';
import SortableModuleItem from './SortableModuleItem';

const CourseBuilder = () => {
  const {
    modules,
    items,
    filteredModules,
    activeId,
    moduleRefs,
    handleDragStart,
    handleDragEnd,
    getActiveItem,
  } = useCourseContext();

  // Drag sensors:-
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );


  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="px-6">
            <Header />
          </div>
          
          <div className="flex h-[calc(100vh-120px)]">
            {modules.length > 0 && (
              <Outline />
            )}
            
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {filteredModules.length === 0 && modules.length === 0 && items.filter(item => item.moduleId === null).length === 0 ? (
                <EmptyState />
              ) : filteredModules.length === 0 && items.filter(item => item.moduleId === null).length === 0 ? (
                <div className="text-center py-20">
                  <p className="text-gray-500">No modules or resources match your search.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* unassigned resources section:- */}
                  {items.filter(item => item.moduleId === null).length > 0 && (
                    <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg p-4">
                      <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center">
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                        </svg>
                        Unassigned Resources
                      </h3>
                      <p className="text-sm text-gray-600 mb-4">
                        Drag these resources into modules to organize them
                      </p>
                      <SortableContext
                        items={items.filter(item => item.moduleId === null).map(item => item.id)}
                        strategy={verticalListSortingStrategy}
                      >
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          {items.filter(item => item.moduleId === null).map(item => (
                            <SortableModuleItem
                              key={item.id}
                              item={item}
                            />
                          ))}
                        </div>
                      </SortableContext>
                    </div>
                  )}
                  
                  {/* modules section:- */}
                  {filteredModules.length > 0 && (
                    <SortableContext 
                      items={filteredModules.map(m => m.id)}
                      strategy={verticalListSortingStrategy}
                    >
                      <div className="space-y-6">
                        {filteredModules.map(module => (
                          <div key={module.id} ref={ref => moduleRefs.current[module.id] = ref}>
                            <SortableModuleCard
                              module={module}
                            />
                          </div>
                        ))}
                      </div>
                    </SortableContext>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
        
        <DragOverlay>
          {activeId ? (
            <div className="opacity-50">
              {getActiveItem()?.type === 'module' ? (
                <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
                  <h3 className="font-semibold">{getActiveItem()?.data.name}</h3>
                </div>
              ) : getActiveItem()?.type === 'item' ? (
                <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-3">
                  <p className="font-medium text-sm">{getActiveItem()?.data.title}</p>
                </div>
              ) : null}
            </div>
          ) : null}
        </DragOverlay>
      </div>

      {/* Modals */}
      <ModuleModal />
      <LinkModal />
      <UploadModal />
    </DndContext>
  );
};

export default CourseBuilder;
