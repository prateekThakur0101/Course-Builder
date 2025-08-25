import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import ModuleItem from './ModuleItem';

const SortableModuleItem = ({ item }) => {
  const {attributes,listeners,setNodeRef,transform,transition,isDragging} = useSortable({ id: item.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1
  };
  
  return (
    <div ref={setNodeRef} style={style} {...attributes}>
      <ModuleItem item={item} dragHandleProps={listeners} />
    </div>
  );
};

export default SortableModuleItem;
