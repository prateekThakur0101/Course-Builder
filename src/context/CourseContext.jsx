import { createContext, useContext, useState, useRef, useEffect } from 'react';
import { arrayMove } from '@dnd-kit/sortable';

const CourseContext = createContext();
export const useCourseContext = () => {
  const context = useContext(CourseContext);
  if (!context) {
    throw new Error('useCourseContext must be used within a CourseProvider');
  }
  return context;
};
export const CourseProvider = ({ children }) => {
  //main state;-
  const [modules, setModules] = useState([]);
  const [items, setItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModuleId, setActiveModuleId] = useState(null);
  const [activeId, setActiveId] = useState(null);
  const moduleRefs = useRef({});

  //modal states:-
  const [isModuleModalOpen, setIsModuleModalOpen] = useState(false);
  const [isLinkModalOpen, setIsLinkModalOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  //current items for editing:-
  const [currentModule, setCurrentModule] = useState(null);
  const [currentModuleId, setCurrentModuleId] = useState(null);
  const [currentEditItem, setCurrentEditItem] = useState(null);

  //search functionality:-
  const filteredModules = modules.filter(module => {
    if (!searchQuery) return true;
    
    const query = searchQuery.toLowerCase();
    const moduleMatches = module.name.toLowerCase().includes(query);
    //check if any items in this module match or not:-
    const moduleItems = items.filter(item => item.moduleId === module.id);
    const itemMatches = moduleItems.some(item => 
      item.title.toLowerCase().includes(query) ||
      (item.url && item.url.toLowerCase().includes(query))
    );
    
    return moduleMatches || itemMatches;
  });

  //scroll tracking for outline:-
  useEffect(() => {
    const handleScroll = () => {
      let currentModule = null;
      let minDistance = Infinity;
      
      Object.entries(moduleRefs.current).forEach(([moduleId, ref]) => {
        if(ref){
          const rect = ref.getBoundingClientRect();
          const distance = Math.abs(rect.top - 100); 
          if (distance < minDistance) {
            minDistance = distance;
            currentModule = moduleId;
          }
        }
      });
      
      if (currentModule && currentModule !== activeModuleId) {
        setActiveModuleId(currentModule);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeModuleId]);

  //handler functions:-
  const handleModuleClick = (moduleId) => {
    const moduleRef = moduleRefs.current[moduleId];
    if (moduleRef) {
      moduleRef.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAddClick = (type) => {
    switch (type) {
      case 'module':
        setCurrentModule(null);
        setCurrentModuleId(null);
        setCurrentEditItem(null);
        setIsModuleModalOpen(true);
        break;
      case 'link':
        // create unassigned link
        setCurrentModuleId(null);
        setCurrentEditItem(null);
        setIsLinkModalOpen(true);
        break;
      case 'upload':
        // create unassigned file
        setCurrentModuleId(null);
        setCurrentEditItem(null);
        setIsUploadModalOpen(true);
        break;
      default:
        break;
    }
  };

  //modal handlers:-
  const handleCloseModuleModal = () => {
    setIsModuleModalOpen(false);
    setCurrentModule(null);
  };

  const handleCloseLinkModal = () => {
    setIsLinkModalOpen(false);
    setCurrentModuleId(null);
    setCurrentEditItem(null);
  };

  const handleCloseUploadModal = () => {
    setIsUploadModalOpen(false);
    setCurrentModuleId(null);
    setCurrentEditItem(null);
  };

  // module operations:-
  const handleSaveModule = module => {
    if (currentModule) {
      // edit existing module:-
      setModules(modules.map(m => (m.id === module.id ? module : m)));
    } else {
      //add new module:-
      setModules([...modules, module]);
    }
    setIsModuleModalOpen(false);
    setCurrentModule(null);
  };

  const handleEditModule = module => {
    setCurrentModule(module);
    setIsModuleModalOpen(true);
  };

  const handleDeleteModule = moduleId => {
    setModules(modules.filter(module => module.id !== moduleId));
    setItems(items.filter(item => item.moduleId !== moduleId));
  };

  //item operations:-
  const handleSaveLink = linkItem => {
    if (currentEditItem) {
      //edit existing link:-
      setItems(items.map(item => (item.id === linkItem.id ? linkItem : item)));
    } else {
      //adding a  new link:-
      setItems([...items, linkItem]);
    }
    setIsLinkModalOpen(false);
    setCurrentModuleId(null);
    setCurrentEditItem(null);
  };

  const handleSaveUpload = fileItem => {
    if (currentEditItem) {
      //edit the existing file:-
      setItems(items.map(item => (item.id === fileItem.id ? fileItem : item)));
    } else {
      //addding a new file:-
      setItems([...items, fileItem]);
    }
    setIsUploadModalOpen(false);
    setCurrentModuleId(null);
    setCurrentEditItem(null);
  };

  const handleDeleteItem = itemId => {
    setItems(items.filter(item => item.id !== itemId));
  };
  
  const handleEditItem = (item) => {
    setCurrentEditItem(item);
    if (item.type === 'link') {
      setIsLinkModalOpen(true);
    } else if (item.type === 'file') {
      setIsUploadModalOpen(true);
    }
  };

  //dnd kit drag and drop handlers:-
  const handleDragStart = (event) => {
    setActiveId(event.active.id);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over || active.id === over.id) {
      return;
    }

    const activeIdValue = active.id;
    const overIdValue = over.id;

    //check if we're dragging a module:-
    const activeModule = modules.find(m => m.id === activeIdValue);
    const overModule = modules.find(m => m.id === overIdValue);

    if (activeModule && overModule) {
      //module reordering:-
      const oldIndex = modules.findIndex(m => m.id === activeIdValue);
      const newIndex = modules.findIndex(m => m.id === overIdValue);
      setModules(arrayMove(modules, oldIndex, newIndex));
      return;
    }

    //check if we're dragging an item:-
    const activeItem = items.find(i => i.id === activeIdValue);
    if (activeItem) {
      //get the target module ID from the over element:-
      let targetModuleId = overIdValue;
      
      //if dropped over another item, get its module ID:-
      const overItem = items.find(i => i.id === overIdValue);
      if (overItem) {
        targetModuleId = overItem.moduleId;
      }
      
      //if dropped over a module, use that module ID:-
      if (overModule) {
        targetModuleId = overModule.id;
      }

      //update item's module ID and position:-
      const updatedItems = [...items];
      const activeIndex = updatedItems.findIndex(i => i.id === activeIdValue);
      const activeItemCopy = { ...updatedItems[activeIndex], moduleId: targetModuleId };
      
      //remove the active item:-
      updatedItems.splice(activeIndex, 1);
      
      if (overItem && overItem.moduleId === targetModuleId) {
        //insert at the position of the over item:-
        const overIndex = updatedItems.findIndex(i => i.id === overIdValue);
        updatedItems.splice(overIndex, 0, activeItemCopy);
      } else {
        //add to end of target module's items:-
        const insertIndex = updatedItems.length;
        updatedItems.splice(insertIndex, 0, activeItemCopy);
      }
      
      setItems(updatedItems);
    }
  };

  const getActiveItem = () => {
    if (!activeId) return null;
    
    const activeModule = modules.find(m => m.id === activeId);
    if (activeModule) return { type: 'module', data: activeModule };
    
    const activeItem = items.find(i => i.id === activeId);
    if (activeItem) return { type: 'item', data: activeItem };
    
    return null;
  };

  const value = {
    modules,
    items,
    searchQuery,
    activeModuleId,
    activeId,
    filteredModules,
    moduleRefs,
    
    isModuleModalOpen,
    isLinkModalOpen,
    isUploadModalOpen,
    currentModule,
    currentModuleId,
    currentEditItem,
    
    setSearchQuery,
    setActiveId,
    
    handleModuleClick,
    handleAddClick,
    handleCloseModuleModal,
    handleCloseLinkModal,
    handleCloseUploadModal,
    handleSaveModule,
    handleEditModule,
    handleDeleteModule,
    handleSaveLink,
    handleSaveUpload,
    handleDeleteItem,
    handleEditItem,
    handleDragStart,
    handleDragEnd,
    getActiveItem,
  };

  return (
    <CourseContext.Provider value={value}>
      {children}
    </CourseContext.Provider>
  );
};
